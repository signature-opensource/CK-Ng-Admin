using CK.Core;
using CK.TypeScript;
using CK.TS.Angular;

namespace CK.Ng.Admin;

[NgPackage]
[Requires<UserProfile.Workspace.UserProfileWorkspacePackage>]
[RegisterTypeScriptType<GrantLevel>]
// The IsPlatformAdmin of the user profile (the server rule), read by the isAdmin signal.
[RegisterTypeScriptType<CK.IO.Admin.IUserProfile>]
public class AdminTSPackage : TypeScriptPackage
{
}
