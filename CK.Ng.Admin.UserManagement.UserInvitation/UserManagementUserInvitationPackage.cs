using CK.Core;
using CK.IO.UserManagement;
using CK.TypeScript;
using CK.TS.Angular;

namespace CK.Ng.Admin.UserManagement.UserInvitation;

/// <summary>
/// Angular package that brings everything invitation-related to the admin user management: the pending
/// invitations tab, the (anonymous) registration page, the e-mail column / field, and the
/// invitation-based user creation flow. It injects into the base <see cref="UserManagementTSPackage"/>
/// components via <c>.t</c> transformers.
/// </summary>
[NgPackage]
[Requires<UserManagementTSPackage, UserProfile.UserPassword.Lost.UserProfilePasswordLostPackage>]

// Q Commands
[RegisterTypeScriptType<IGetPlatformPendingInvitationsQCommand>]
[RegisterTypeScriptType<IGetWorkspacePendingInvitationsQCommand>]
[RegisterTypeScriptType<IGetWorkspaceInvitationDataQCommand>]

// Commands
[RegisterTypeScriptType<ICreateInvitationCommand>]
[RegisterTypeScriptType<IResendInvitationsCommand>]
[RegisterTypeScriptType<IDeactivateInvitationsCommand>]
[RegisterTypeScriptType<IDestroyInvitationsCommand>]
[RegisterTypeScriptType<IValidateInvitationTokenCommand>]
[RegisterTypeScriptType<ICompleteRegistrationCommand>]
// E-mail-aware edit extension: adds the Email property to the generated EditWorkspaceUserCommand.
[RegisterTypeScriptType<CK.IO.UserManagement.UserInvitation.IEditWorkspaceUserCommand>]
public class UserManagementUserInvitationPackage : TypeScriptPackage
{
}
