import { Nav } from '@/components/nav';
import { getWorkspaceOrDemo } from '@/lib/workspaces';
import { switchWorkspace, signOut } from '@/lib/team-actions';
export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const { workspace, workspaces, user } = await getWorkspaceOrDemo();
  return <><Nav workspace={workspace} workspaces={workspaces} account={user ? { email: user.email ?? '' } : undefined} switchAction={user ? switchWorkspace : undefined} signOutAction={user ? signOut : undefined} /><main className="workspace" id="main-content" tabIndex={-1}>{children}</main></>;
}
