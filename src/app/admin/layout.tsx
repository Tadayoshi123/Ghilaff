import { auth } from "@/lib/auth";
import { AdminLoginShell, AdminSidebar } from "@/components/admin/admin-sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {!session?.user ? (
        <AdminLoginShell>{children}</AdminLoginShell>
      ) : (
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row sm:px-6">
          <AdminSidebar email={session.user.email} />
          <div className="min-w-0 flex-1">{children}</div>
        </div>
      )}
    </div>
  );
}
