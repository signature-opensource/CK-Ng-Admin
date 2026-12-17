import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { AuthLevel, BasicLoginCommand, EnlistPage, HttpCrisEndpoint, NgAuthService, PartyApprovalStatus } from '@local/ck-gen';
import { appConfig } from './app.config';

if( process.env["VSCODE_INSPECTOR_OPTIONS"] ) jest.setTimeout( 30 * 60 * 1000 ); // 30 minutes

// The FakeApprovalHandler of the test project: "Test/$D" waits on "Test/$Holder", whose code is "1234-5678".
const goodCode = '1234-5678';

describe( 'EnlistPage', () => {
    let auth: NgAuthService;
    let cris: HttpCrisEndpoint;

    // The page reads "?party=" from its route.
    async function createAsync( party: string | null ): Promise<ComponentFixture<EnlistPage>> {
        await TestBed.configureTestingModule( {
            providers: [
                ...appConfig.providers,
                { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap( party !== null ? { party } : {} ) } } }
            ],
            imports: [EnlistPage]
        } ).compileComponents();
        auth = TestBed.inject( NgAuthService );
        cris = TestBed.inject( HttpCrisEndpoint );
        await auth.authService.isInitialized;
        await cris.updateAmbientValuesAsync();
        const fixture = TestBed.createComponent( EnlistPage );
        fixture.detectChanges();
        return fixture;
    }

    async function signInAsync(): Promise<void> {
        const login = new BasicLoginCommand();
        login.userName = 'TestUser';
        login.password = 'success';
        await cris.sendOrThrowAsync( login );
        expect( auth.level() ).toBe( AuthLevel.Critical );
    }

    function query( fixture: ComponentFixture<EnlistPage>, selector: string ): NodeListOf<Element> {
        fixture.detectChanges();
        return ( fixture.nativeElement as HTMLElement ).querySelectorAll( selector );
    }

    afterEach( async () => {
        await auth.authService.logout();
        auth.authService.close();
    } );

    it( 'has nothing to approve without a party', async () => {
        const fixture = await createAsync( null );
        expect( fixture.componentInstance.party ).toBeNull();
        expect( query( fixture, '.ck-enlist-approve' ).length ).toBe( 0 );
    } );

    it( 'asks to sign in until the operator is at the Critical level', async () => {
        const fixture = await createAsync( 'Test/$D' );
        const page = fixture.componentInstance;
        expect( page.party ).toBe( 'Test/$D' );
        expect( page.isCritical() ).toBe( false );
        expect( query( fixture, '.ck-enlist-sign-in' ).length ).toBe( 1 );
        await signInAsync();
        expect( page.isCritical() ).toBe( true );
        expect( page.secondsLeft() ).toBeGreaterThan( 0 );
        expect( query( fixture, '.ck-enlist-sign-in' ).length ).toBe( 0 );
        expect( query( fixture, '.ck-enlist-time-left' ).length ).toBe( 1 );
    } );

    it( 'shows the outcome per holder: a wrong code, then the right one among others', async () => {
        const fixture = await createAsync( 'Test/$D' );
        const page = fixture.componentInstance;
        await signInAsync();
        expect( page.canApprove() ).toBe( false );

        page.setCode( 0, '0000-0000' );
        await page.approveAsync();
        expect( page.error() ).toBeUndefined();
        expect( page.outcomes()!.map( o => [o.holderFullName, o.status] ) ).toEqual( [['Test/$Holder', PartyApprovalStatus.CodeMismatch]] );
        expect( query( fixture, '.ck-enlist-outcome' ).length ).toBe( 1 );

        // A party that waits on several holders shows several codes: they are all sent.
        page.addCode();
        page.setCode( 1, goodCode );
        expect( page.codes() ).toEqual( ['0000-0000', goodCode] );
        await page.approveAsync();
        expect( page.outcomes()!.map( o => [o.holderFullName, o.status] ) ).toEqual( [['Test/$Holder', PartyApprovalStatus.Approved]] );

        page.removeCode( 0 );
        expect( page.codes() ).toEqual( [goodCode] );
    } );

    it( 'says when no party waits for the approval of the party', async () => {
        const fixture = await createAsync( 'Test/$Nobody' );
        const page = fixture.componentInstance;
        await signInAsync();
        page.setCode( 0, goodCode );
        await page.approveAsync();
        expect( page.outcomes()!.length ).toBe( 0 );
        expect( query( fixture, '.ck-enlist-outcome' ).length ).toBe( 1 );
    } );

    // The list is read once the operator is at the Critical level (an effect of the page). The pending approvals are set
    // first, then the instances and the tickets are read: the read is over when the page is no more loading.
    async function waitForListAsync( fixture: ComponentFixture<EnlistPage> ): Promise<void> {
        const page = fixture.componentInstance;
        for( let i = 0; i < 50 && ( page.pending() === undefined || page.loading() ); ++i ) {
            fixture.detectChanges();
            await fixture.whenStable();
            await new Promise( r => setTimeout( r, 100 ) );
        }
        fixture.detectChanges();
    }

    it( 'lists the parties that wait for an approval, at the Critical level', async () => {
        const fixture = await createAsync( null );
        const page = fixture.componentInstance;
        expect( query( fixture, '.ck-enlist-party-link' ).length ).toBe( 0 );
        await signInAsync();
        await waitForListAsync( fixture );
        // The oldest first; a party that waits on two holders is one waiting party.
        expect( page.waitingParties().map( w => [w.party, w.holders] ) )
            .toEqual( [['Test/$D', ['Test/$Holder']], ['Test/$Multi', ['Test/$Holder', 'Test/$Holder2']], ['Test/$Worker-3', ['Test/$Holder']]] );
        const links = query( fixture, '.ck-enlist-party-link' );
        expect( links.length ).toBe( 3 );
        expect( links[0].getAttribute( 'href' ) ).toBe( '?party=Test%2F%24D' );
        // A candidate of an Opened template says it.
        expect( page.waitingParties()[2].template ).toBe( '$Worker-{Name}' );
        expect( query( fixture, '.ck-enlist-new-instance' ).length ).toBe( 1 );
        // The approved instances can be removed.
        expect( page.instanceParties() ).toEqual( [{ party: 'Test/$Worker-4', template: '$Worker-{Name}', holders: ['Test/$Holder'] }] );
        expect( query( fixture, '.ck-enlist-remove-instance' ).length ).toBe( 1 );
    } );

    it( 'approves a party with its code', async () => {
        const fixture = await createAsync( 'Test/$D' );
        const page = fixture.componentInstance;
        await signInAsync();
        await waitForListAsync( fixture );
        page.setCode( 0, goodCode );
        await page.approveAsync();
        expect( page.outcomes()!.map( o => [o.holderFullName, o.status] ) ).toEqual( [['Test/$Holder', PartyApprovalStatus.Approved]] );
    } );

    it( 'gives one code field per holder of the party', async () => {
        const fixture = await createAsync( 'Test/$Multi' );
        const page = fixture.componentInstance;
        await signInAsync();
        await waitForListAsync( fixture );
        expect( page.holders().map( h => h.holderFullName ) ).toEqual( ['Test/$Holder', 'Test/$Holder2'] );
        expect( page.codes() ).toEqual( ['', ''] );
        expect( page.codeHolder( 1 ) ).toBe( 'Test/$Holder2' );
        expect( query( fixture, '.ck-enlist-code-input' ).length ).toBe( 2 );

        page.setCode( 0, goodCode );
        page.setCode( 1, '2222-3333' );
        await page.approveAsync();
        expect( page.outcomes()!.map( o => [o.holderFullName, o.status] ) )
            .toEqual( [['Test/$Holder', PartyApprovalStatus.Approved], ['Test/$Holder2', PartyApprovalStatus.Approved]] );
    } );

    it( 'shows the template of a new instance of an Opened template', async () => {
        const fixture = await createAsync( 'Test/$Worker-3' );
        const page = fixture.componentInstance;
        await signInAsync();
        await waitForListAsync( fixture );
        expect( page.template() ).toBe( '$Worker-{Name}' );
        expect( query( fixture, '.ck-enlist-new-instance' ).length ).toBe( 1 );
    } );

    it( 'warns when keys compete for the approval of a party', async () => {
        // 3 keys compete for "Test/$Worker-3", one for "Test/$D".
        const fixture = await createAsync( 'Test/$Worker-3' );
        const page = fixture.componentInstance;
        await signInAsync();
        await waitForListAsync( fixture );
        expect( page.competing() ).toBe( 3 );
        expect( query( fixture, '.ck-enlist-competing' ).length ).toBe( 1 );
    } );

    it( 'shows the competing keys in the list of the waiting parties', async () => {
        const fixture = await createAsync( null );
        await signInAsync();
        await waitForListAsync( fixture );
        expect( fixture.componentInstance.waitingParties().map( w => [w.party, w.competing] ) )
            .toEqual( [['Test/$D', 1], ['Test/$Multi', 1], ['Test/$Worker-3', 3]] );
        expect( query( fixture, '.ck-enlist-competing' ).length ).toBe( 1 );
    } );

    it( 'opens a ticket for an expected party, shows it once, lists it and revokes it', async () => {
        const fixture = await createAsync( null );
        const page = fixture.componentInstance;
        await signInAsync();
        await waitForListAsync( fixture );
        expect( page.tickets()!.length ).toBe( 0 );
        page.expected.set( 'Test/$Worker-9' );
        await page.openTicketAsync();
        expect( page.error() ).toBeUndefined();
        const opened = page.openedTicket()!;
        expect( opened.ticket ).toMatch( /^ckt1\./ );
        expect( page.tickets()!.map( t => t.partyFullName ) ).toEqual( ['Test/$Worker-9'] );
        fixture.detectChanges();
        expect( query( fixture, '.ck-enlist-ticket-text' ).length ).toBe( 1 );
        expect( query( fixture, '.ck-enlist-ticket-row' ).length ).toBe( 1 );
        await page.revokeTicketAsync( opened.id );
        expect( page.error() ).toBeUndefined();
        expect( page.tickets()!.length ).toBe( 0 );
    } );

    // Last: the removal changes the instances of the fake handler.
    it( 'removes an approved instance', async () => {
        const fixture = await createAsync( null );
        const page = fixture.componentInstance;
        await signInAsync();
        await waitForListAsync( fixture );
        expect( page.instanceParties().map( i => i.party ) ).toEqual( ['Test/$Worker-4'] );
        await page.removeInstanceAsync( 'Test/$Worker-4' );
        expect( page.error() ).toBeUndefined();
        expect( page.removing() ).toBeUndefined();
        expect( page.instanceParties() ).toEqual( [] );
        expect( query( fixture, '.ck-enlist-instance' ).length ).toBe( 0 );
    } );
} );
