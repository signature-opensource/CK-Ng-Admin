using CK.AppIdentity;
using CK.Core;
using CK.IO.AppIdentity.Enlistment;
using CK.Ng.Cris.AspNet.Authentication;
using CK.TypeScript;
using CK.TS.Angular;

namespace CK.Ng.AppIdentity.Enlistment;

/// <summary>
/// The approval page of the System (see <see cref="EnlistPageComponent"/>): a client application built with this package
/// has the "Enlistment" fact, so its party is the approval page of the System (the Authentication Center states its URL)
/// and the page asks the pending approvals of the System through the center.
/// </summary>
[NgPackage]
[Requires<NgCrisAuthenticationPackage>]
[PartyClientFact( "Enlistment", "app-identity/enlist" )]
[RegisterTypeScriptType<IApprovePartyCommand>]
[RegisterTypeScriptType<IGetPendingApprovalsQCommand>]
[RegisterTypeScriptType<IGetPartyInstancesQCommand>]
[RegisterTypeScriptType<IRemovePartyInstanceCommand>]
[RegisterTypeScriptType<IOpenEnlistmentTicketCommand>]
[RegisterTypeScriptType<IGetEnlistmentTicketsQCommand>]
[RegisterTypeScriptType<IRevokeEnlistmentTicketCommand>]
public class NgAppIdentityEnlistmentPackage : TypeScriptPackage
{
}
