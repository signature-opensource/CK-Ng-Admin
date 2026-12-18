<!-- Generated from CK.Ng.Admin.Sample.Builder/ckonf.json: do not edit. -->
# The App 'CK.Ng.Admin.$Sample'

Its run time configuration is `appsettings.json`; this document describes it from its content and its compile time choices.

## The projects

- The App: `../CK.Ng.Admin.Sample.App`
- The Builder: `../CK.Ng.Admin.Sample.Builder`

## The type set

The types of the Model packages that the App project references (its heads and what they bring).

## The configurable types by package

| Package | Configurable types |
|---|---|
| CK.AppIdentity | DevRunningStatus |
| CK.AppIdentity.Abstractions | AppIdentity |
| CK.AppIdentity.AuthCenter.Local | AuthCenter |
| CK.AppIdentity.AuthCenter.Password | Password |
| CK.AppIdentity.Cris | CrisChannel |
| CK.AppIdentity.HttpEndpoint | ForwardedHeaders, HttpEndpoint |
| CK.AppIdentity.KeyManagement | KeyManagement |
| CK.AppIdentity.PartyClient | PartyClient |
| CK.AppIdentity.TransportLayer | Transport |
| CK.Cris | Cris |
| CK.Cris.AspNet | Cris |
| CK.Cris.Executor | CrisExecutionHost |
| CK.Globalization.Abstractions | Globalization |
| CK.Mail.SharedLayout | MailBranding |
| CK.Mailer | MailSender |
| CK.Mailer.MailKit | MailKit |
| CK.SqlServer.Setup.Model | SqlServer |
| CK.TS.Angular | NgApp |
| CK.TS.AspNet.Clients | Hosting, StaticFiles |
| CK.TypeScript | TypeScript |
| CK.UserManagement.UserInvitation | UserInvitation |
| CK.UserProfile.UserPassword.Lost | PasswordLost |

## The real objects

### Real object `SqlServer`

Package: `CK.SqlServer.Setup.Model`, type: `CK.Setup.SqlServerConfiguration`

| Key | Value |
|---|---|
| DefaultDatabaseConnectionString | `$SECRET:SqlServer:DefaultDatabaseConnectionString` (with a development default) |
| Databases | *(contains secrets)* *(default)* |
| GlobalResolution | `false` *(default)* |
| IgnoreMissingDependencyIsError | `false` *(default)* |

## The singletons

### Singleton `AppIdentity`

Package: `CK.AppIdentity.Abstractions`, type: `CK.AppIdentity.AppIdentityConfiguration`

| Key | Value |
|---|---|
| FullName | `AdminSample/$Server` |
| DomainName | *(none)* *(default)* |
| PartyName | *(none)* *(default)* |
| EnvironmentName | *(none)* *(default)* |
| Local | `{"PublicUrl":null,"Features":["HttpEndpoint","AuthCenter","MailSender","PartyClient"]}` |
| Remotes | `{}` *(default)* |
| Tenants | `{}` *(default)* |
| StoreRootPath | *(none)* *(default)* |
| TrashBinRetention | `7.00:00:00` *(default)* |
| StrictConfigurationMode | *(none)* *(default)* |

### Singleton `Cris`

Package: `CK.Cris`, type: `CK.Cris.CrisConfiguration`

| Key | Value |
|---|---|
| Frontiers | *(none)* *(default)* |

### Singleton `CrisExecutionHost`

Package: `CK.Cris.Executor`, type: `CK.Cris.CrisExecutionHostConfiguration`

| Key | Value |
|---|---|
| ParallelRunnerCount | `1` *(default)* |

### Singleton `Globalization`

Package: `CK.Globalization.Abstractions`, type: `CK.Globalization.GlobalizationConfiguration`

| Key | Value |
|---|---|
| ActiveCultures | `fr` |

## The party '$Server'

- Full name: `AdminSample/$Server/#Dev`

### Feature `HttpEndpoint`

Package: `CK.AppIdentity.HttpEndpoint`

### Feature `AuthCenter`

Package: `CK.AppIdentity.AuthCenter.Local`

Options: `Password`, `UserInvitation`, `PasswordLost`

### Feature `MailSender`

Package: `CK.Mailer`

Options: `MailKit`

### Feature `PartyClient`

Package: `CK.AppIdentity.PartyClient`

## The client 'App' of '$Server'

### Client feature `TypeScript`

Package: `CK.TypeScript`

Build time:

| Key | Value |
|---|---|
| TargetProjectPath | *(none)* *(default)* |
| DefaultTypeScriptVersion | *(none)* *(default)* |
| IntegrationMode | `Inline` |
| InstallYarn | *(none)* *(default)* |
| GitIgnoreCKGenFolder | *(none)* *(default)* |
| AutoInstallJest | *(none)* *(default)* |
| EnableTSProjectReferences | *(none)* *(default)* |
| DefaultCulture | `fr` |
| ActiveCultures | `fr-CA`, `de-be`, `nl-BE`, `zh` |
| Barrels | *(none)* *(default)* |
| LibraryVersions | *(none)* *(default)* |
| IgnoreVersionsBound | *(none)* *(default)* |
| GenerateDocumentation | *(none)* *(default)* |
| Types | *(none)* *(default)* |
| ProjectPath | *(none)* *(default)* |
| Facts | `{}` *(default)* |

### Client feature `NgApp`

Package: `CK.TS.Angular`

Build time:

| Key | Value |
|---|---|
| RequestPath | `/` |
| DevServerPort | `4500` |

### Client feature `Hosting`

Package: `CK.TS.AspNet.Clients`

### Client feature `Cris`

Package: `CK.Cris.AspNet`

Build time:

| Key | Value |
|---|---|
| Frontier | `{"Types":["*, CK.IO.Actor","*, CK.IO.UserProfile","*, CK.IO.Authentication","*, CK.IO.Authentication.Basic","*, CK.IO.User.PreferredCulture","*, CK.IO.User.UserBanned","*, CK.IO.User.UserPassword","*, CK.IO.UserManagement","*, CK.IO.UserManagement.UserInvitation","*, CK.IO.UserProfile.UserPassword.Lost","*, CK.IO.UserProfile.Workspace","CK.Core.GrantLevel, CK.Core"],"ExcludedTypes":["CK.IO.Authentication.IRemoteLoginCallbackCommand, CK.IO.Authentication"]}` |

## The Cris commands

### The commands

| Command | Exposure | Handler | Route |
|---|---|---|---|
| `CK.AppIdentity.Cris.IGetAcceptingRemotesQCommand` | Internal | `CK.AppIdentity.Cris.AcceptingRemotesHandler.Handle` | `/.cris` |
| `CK.AppIdentity.Cris.IGetKeyEventsQCommand` | Internal | `CK.AppIdentity.Cris.KeyEventsHandler.Handle` | `/.cris` |
| `CK.AppIdentity.Cris.IPartyRoutedCommand` | Internal | *not handled* | `/.cris` |
| `CK.Cris.AmbientValues.IAmbientValuesCollectCommand` | Public | `CK.Cris.AmbientValues.AmbientValuesService.GetValues` | `/.cris` |
| `CK.IO.Actor.IAddMemberToGroupCommand` | Public | `CK.DB.Zone.GroupTable.AddMemberAsync` | `/.cris` |
| `CK.IO.Actor.ICheckUserNameAvailabilityCommand` | Public | `CK.UserManagement.UserTable.CheckUserNameAvailabilityAsync` | `/.cris` |
| `CK.IO.Actor.IClearMemberGroupsCommand` | Public | `CK.UserManagement.UserTable.RemoveFromAllGroupsAsync` | `/.cris` |
| `CK.IO.Actor.ICreateGroupCommand` | Public | `CK.DB.Zone.GroupTable.CreateGroupAsync` | `/.cris` |
| `CK.IO.Actor.ICreateUserCommand` | Public | `CK.UserManagement.UserTable.CreateUserAsync` | `/.cris` |
| `CK.IO.Actor.IDestroyGroupCommand` | Public | `CK.DB.Zone.GroupTable.DestroyGroupAsync` | `/.cris` |
| `CK.IO.Actor.IDestroyUserCommand` | Public | `CK.UserManagement.UserTable.DestroyUserAsync` | `/.cris` |
| `CK.IO.Actor.IGetUserProfileQCommand` | Public | `CK.Ng.Admin.Sample.App.User.GetUserProfileCommandHandler.GetUserProfileAsync` | `/.cris` |
| `CK.IO.Actor.IRemoveAllMembersFromGroupCommand` | Public | `CK.DB.Zone.GroupTable.RemoveAllMembersAsync` | `/.cris` |
| `CK.IO.Actor.IRemoveMemberFromGroupCommand` | Public | `CK.DB.Zone.GroupTable.RemoveMemberAsync` | `/.cris` |
| `CK.IO.Actor.ISetUserNameCommand` | Public | `CK.UserManagement.UserTable.UserNameSetAsync` | `/.cris` |
| `CK.IO.Actor.ITestBatchCommand` | Public | *not handled* | `/.cris` |
| `CK.IO.Actor.ITestCommand` | Public | *not handled* | `/.cris` |
| `CK.IO.Actor.IUpdateUserCommand` | Public | `CK.UserProfile.UpdateUserCommandHandler.UpdateUserAsync` | `/.cris` |
| `CK.IO.AuthCenter.IGetRemoteEncryptionKeyQCommand` | Internal | `CK.AppIdentity.AuthCenter.PartyEncryptionKeyDirectoryHandler.HandleAsync` | `/.cris` |
| `CK.IO.AuthCenter.IGetSystemListQCommand` | Internal | `CK.AppIdentity.AuthCenter.RevokePartyHandler.Handle` | `/.cris` |
| `CK.IO.AuthCenter.IReadmitPartyNameCommand` | Public | `CK.AppIdentity.AuthCenter.RevokePartyHandler.HandleAsync` | `/.cris` |
| `CK.IO.AuthCenter.IRevokePartyCommand` | Public | `CK.AppIdentity.AuthCenter.RevokePartyHandler.HandleAsync` | `/.cris` |
| `CK.IO.AuthCenter.ISystemListCommand` | Internal | `CK.AppIdentity.AuthCenter.SystemListHandler.HandleAsync` | `/.cris` |
| `CK.IO.AuthCenter.IVerifyCallerProofCommand` | Internal | `CK.AppIdentity.AuthCenter.VerifyCallerProofHandler.HandleAsync` | `/.cris` |
| `CK.IO.AuthCenter.IVerifyRoutedProofQCommand` | Internal | `CK.AppIdentity.AuthCenter.VerifyRoutedProofHandler.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.Basic.IBasicLoginCommand` | Public | `CK.Auth.BasicLoginHandler.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.IClearImpersonationCommand` | Public | `CK.Auth.AuthenticationSessionHandlers.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.IClearImpersonationOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.ICompleteRemoteLoginOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.IGetLoginSchemesQCommand` | Public | `CK.AppIdentity.AuthCenter.AuthCenterCommandHandlers.Handle` | `/.cris` |
| `CK.IO.Authentication.IImpersonateCommand` | Public | `CK.Auth.AuthenticationSessionHandlers.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.IImpersonateOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.ILogoutSessionCommand` | Public | `CK.Auth.AuthenticationSessionHandlers.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.ILogoutSessionOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.IOpenSessionOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.IRefreshSessionCommand` | Public | `CK.Auth.AuthenticationSessionHandlers.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.IRefreshSessionOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Authentication.IRemoteLoginCallbackCommand` | Public | `CK.Auth.AuthenticationSessionHandlers.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.IStartLoginCommand` | Public | `CK.Auth.AuthenticationSessionHandlers.HandleAsync` | `/.cris/auth` |
| `CK.IO.Authentication.IStartRemoteLoginOperationCommand` | Internal | `CK.AppIdentity.AuthCenter.AuthCenterOperationHandlers.HandleAsync` | `/.cris` |
| `CK.IO.Globalization.Commands.IGetAllCulturesQCommand` | Public | `CK.DB.Globalization.CultureTable.GetAllCulturesAsync` | `/.cris` |
| `CK.IO.Globalization.Commands.IGetCultureHierarchyQCommand` | Public | `CK.DB.Globalization.CultureTable.GetCultureHierarchyAsync` | `/.cris` |
| `CK.IO.Globalization.Commands.IGetCultureQCommand` | Public | `CK.DB.Globalization.CultureTable.GetCultureAsync` | `/.cris` |
| `CK.IO.User.NamedUser.ISetUserNamesCommand` | Public | `CK.DB.User.NamedUser.NamedUserTable.SetNamesAsync` | `/.cris` |
| `CK.IO.User.PreferredCulture.ISetUserExtendedCultureCommand` | Public | `CK.DB.User.PreferredCulture.Package.SetExtendedCultureAsync` | `/.cris` |
| `CK.IO.User.UserBanned.IDestroyUserBannedCommand` | Public | `CK.UserManagement.UserBanned.UserBannedCommandHandler.DestroyUserBannedAsync` | `/.cris` |
| `CK.IO.User.UserBanned.ISetUserBannedCommand` | Public | `CK.UserManagement.UserBanned.UserBannedCommandHandler.SetUserBannedAsync` | `/.cris` |
| `CK.IO.User.UserPassword.IAddPasswordCommand` | Public | `CK.DB.User.UserPassword.Package.HandleAddPasswordAsync` | `/.cris` |
| `CK.IO.User.UserPassword.ICreateOrUpdatePasswordCommand` | Public | `CK.DB.User.UserPassword.Package.HandleCreateOrUpdatePasswordAsync` | `/.cris` |
| `CK.IO.User.UserPassword.IRemovePasswordCommand` | Public | `CK.DB.User.UserPassword.Package.HandleRemovePasswordAsync` | `/.cris` |
| `CK.IO.User.UserPassword.ISetPasswordCommand` | Public | `CK.DB.User.UserPassword.Reset.SetPasswordCommandHandler.SetPasswordAsync` | `/.cris` |
| `CK.IO.UserInvitation.ICreateUserInvitationCommand` | Internal | `CK.DB.UserInvitation.Package.CreateUserInvitationAsync` | `/.cris` |
| `CK.IO.UserInvitation.IDestroyUserInvitationCommand` | Internal | `CK.DB.UserInvitation.Package.DestroyUserInvitationAsync` | `/.cris` |
| `CK.IO.UserInvitation.IGetUserInvitationBySecretQCommand` | Public | `CK.DB.UserInvitation.Package.GetUserInvitationBySecretAsync` | `/.cris` |
| `CK.IO.UserInvitation.IGetUserInvitationQCommand` | Internal | `CK.DB.UserInvitation.Package.GetUserInvitationAsync` | `/.cris` |
| `CK.IO.UserInvitation.IGetUserInvitationsQCommand` | Internal | `CK.DB.UserInvitation.Package.GetUserInvitationsAsync` | `/.cris` |
| `CK.IO.UserInvitation.ISetUserInvitationExpirationDateCommand` | Internal | `CK.DB.UserInvitation.Package.SetUserInvitationExpirationDateAsync` | `/.cris` |
| `CK.IO.UserInvitation.ISetUserInvitationIsActiveCommand` | Internal | `CK.DB.UserInvitation.Package.SetUserInvitationIsActiveAsync` | `/.cris` |
| `CK.IO.UserManagement.ICompleteRegistrationCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.CompleteRegistrationAsync` | `/.cris` |
| `CK.IO.UserManagement.ICreateInvitationCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.CreateInvitationAsync` | `/.cris` |
| `CK.IO.UserManagement.ICreateWorkspaceUserCommand` | Public | `CK.UserManagement.UserManagementCommandHandler.CreateWorkspaceUserAsync` | `/.cris` |
| `CK.IO.UserManagement.IDeactivateInvitationsCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.DeactivateInvitationsAsync` | `/.cris` |
| `CK.IO.UserManagement.IDestroyInvitationsCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.DestroyInvitationsAsync` | `/.cris` |
| `CK.IO.UserManagement.IEditWorkspaceUserCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.EditWorkspaceUserAsync` | `/.cris` |
| `CK.IO.UserManagement.IForceResetUserPasswordCommand` | Public | `CK.UserManagement.UserManagementCommandHandler.ForceResetUserPasswordAsync` | `/.cris` |
| `CK.IO.UserManagement.IGetPlatformPendingInvitationsQCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.GetPlatformPendingInvitationsAsync` | `/.cris` |
| `CK.IO.UserManagement.IGetPlatformUsersQCommand` | Public | *not handled* | `/.cris` |
| `CK.IO.UserManagement.IGetUserCreationDataQCommand` | Public | *not handled* | `/.cris` |
| `CK.IO.UserManagement.IGetWorkspaceInvitationDataQCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.GetWorkspaceInvitationDataAsync` | `/.cris` |
| `CK.IO.UserManagement.IGetWorkspacePendingInvitationsQCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.GetWorkspacePendingInvitationsAsync` | `/.cris` |
| `CK.IO.UserManagement.IGetWorkspaceUserEditDataQCommand` | Public | `CK.UserManagement.UserManagementCommandHandler.GetWorkspaceUserEditDataAsync` | `/.cris` |
| `CK.IO.UserManagement.IGetWorkspaceUsersQCommand` | Public | `CK.Ng.Admin.Sample.App.WorkspaceUsers.GetWorkspaceUsersCommandHandler.GetWorkspaceUsersAsync` | `/.cris` |
| `CK.IO.UserManagement.IResendInvitationsCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.ResendInvitationsAsync` | `/.cris` |
| `CK.IO.UserManagement.IValidateInvitationTokenCommand` | Public | `CK.UserManagement.UserInvitation.UserInvitationCommandHandler.ValidateInvitationTokenAsync` | `/.cris` |
| `CK.IO.UserProfile.UserPassword.Lost.IRecoverPasswordCommand` | Public | `CK.UserProfile.UserPassword.Lost.PasswordLostCommandHandler.RecoverPasswordAsync` | `/.cris` |
| `CK.IO.UserProfile.UserPassword.Lost.ISendForgotPasswordEmailCommand` | Public | `CK.UserProfile.UserPassword.Lost.PasswordLostCommandHandler.SendForgotPasswordEmailAsync` | `/.cris` |
| `CK.IO.UserProfile.Workspace.ISetPreferredWorkspaceIdCommand` | Public | `CK.DB.Workspace.Package.SetPreferredWorkspaceIdAsync` | `/.cris` |
| `CK.IO.Workspace.ICreateWorkspaceCommand` | Public | `CK.DB.Workspace.WorkspaceTable.CreateWorkspaceAsync` | `/.cris` |
| `CK.IO.Workspace.IDestroyWorkspaceCommand` | Public | `CK.DB.Workspace.WorkspaceTable.DestroyWorkspaceAsync` | `/.cris` |
| `CK.IO.Workspace.IPlugWorkspaceCommand` | Public | `CK.DB.Workspace.WorkspaceTable.PlugWorkspaceAsync` | `/.cris` |
| `CK.IO.Workspace.IRenameWorkspaceCommand` | Public | `CK.DB.Workspace.WorkspaceTable.RenameWorkspaceAsync` | `/.cris` |
| `CK.IO.Workspace.IUnplugWorkspaceCommand` | Public | `CK.DB.Workspace.WorkspaceTable.UnplugWorkspaceAsync` | `/.cris` |

### The events

*(none)*

## The Cris clients

| Client | Frontier | Filter | Commands |
|---|---|---|---|
| `App` | `{ "Types": ["*, CK.IO.Actor", "*, CK.IO.UserProfile", "*, CK.IO.Authentication", "*, CK.IO.Authentication.Basic", "*, CK.IO.User.PreferredCulture", "*, CK.IO.User.UserBanned", "*, CK.IO.User.UserPassword", "*, CK.IO.UserManagement", "*, CK.IO.UserManagement.UserInvitation", "*, CK.IO.UserProfile.UserPassword.Lost", "*, CK.IO.UserProfile.Workspace", "CK.Core.GrantLevel, CK.Core"], "ExcludedTypes": ["CK.IO.Authentication.IRemoteLoginCallbackCommand, CK.IO.Authentication"] }` | `Client:App` | `CK.Cris.AmbientValues.IAmbientValuesCollectCommand`, `CK.IO.Actor.IAddMemberToGroupCommand`, `CK.IO.Actor.ICheckUserNameAvailabilityCommand`, `CK.IO.Actor.IClearMemberGroupsCommand`, `CK.IO.Actor.ICreateGroupCommand`, `CK.IO.Actor.ICreateUserCommand`, `CK.IO.Actor.IDestroyGroupCommand`, `CK.IO.Actor.IDestroyUserCommand`, `CK.IO.Actor.IGetUserProfileQCommand`, `CK.IO.Actor.IRemoveAllMembersFromGroupCommand`, `CK.IO.Actor.IRemoveMemberFromGroupCommand`, `CK.IO.Actor.ISetUserNameCommand`, `CK.IO.Actor.ITestBatchCommand`, `CK.IO.Actor.ITestCommand`, `CK.IO.Actor.IUpdateUserCommand`, `CK.IO.Authentication.Basic.IBasicLoginCommand`, `CK.IO.Authentication.IClearImpersonationCommand`, `CK.IO.Authentication.IGetLoginSchemesQCommand`, `CK.IO.Authentication.IImpersonateCommand`, `CK.IO.Authentication.ILogoutSessionCommand`, `CK.IO.Authentication.IRefreshSessionCommand`, `CK.IO.Authentication.IRemoteLoginCallbackCommand`, `CK.IO.Authentication.IStartLoginCommand`, `CK.IO.User.PreferredCulture.ISetUserExtendedCultureCommand`, `CK.IO.User.UserBanned.IDestroyUserBannedCommand`, `CK.IO.User.UserBanned.ISetUserBannedCommand`, `CK.IO.User.UserPassword.IAddPasswordCommand`, `CK.IO.User.UserPassword.ICreateOrUpdatePasswordCommand`, `CK.IO.User.UserPassword.IRemovePasswordCommand`, `CK.IO.User.UserPassword.ISetPasswordCommand`, `CK.IO.UserManagement.ICompleteRegistrationCommand`, `CK.IO.UserManagement.ICreateInvitationCommand`, `CK.IO.UserManagement.ICreateWorkspaceUserCommand`, `CK.IO.UserManagement.IDeactivateInvitationsCommand`, `CK.IO.UserManagement.IDestroyInvitationsCommand`, `CK.IO.UserManagement.IEditWorkspaceUserCommand`, `CK.IO.UserManagement.IForceResetUserPasswordCommand`, `CK.IO.UserManagement.IGetPlatformPendingInvitationsQCommand`, `CK.IO.UserManagement.IGetPlatformUsersQCommand`, `CK.IO.UserManagement.IGetUserCreationDataQCommand`, `CK.IO.UserManagement.IGetWorkspaceInvitationDataQCommand`, `CK.IO.UserManagement.IGetWorkspacePendingInvitationsQCommand`, `CK.IO.UserManagement.IGetWorkspaceUserEditDataQCommand`, `CK.IO.UserManagement.IGetWorkspaceUsersQCommand`, `CK.IO.UserManagement.IResendInvitationsCommand`, `CK.IO.UserManagement.IValidateInvitationTokenCommand`, `CK.IO.UserProfile.UserPassword.Lost.IRecoverPasswordCommand`, `CK.IO.UserProfile.UserPassword.Lost.ISendForgotPasswordEmailCommand`, `CK.IO.UserProfile.Workspace.ISetPreferredWorkspaceIdCommand` |

## The other root keys

The App owns none of them (no configurable type, no structural key): they are the sections that its host reads.

`AllowedHosts`, `Authentication`, `CK-Monitoring`, `Logging`
