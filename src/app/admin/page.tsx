import { redirect } from "next/navigation";
import { createClient } from "~/lib/supabase/server";
import { createAdminClient } from "~/lib/supabase/admin";

export default async function AdminPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("is_admin")
    .eq("id", user.id)
    .single();

  if (!profile?.is_admin) redirect("/");

  const adminClient = createAdminClient();
  const [usersResult, profilesResult] = await Promise.all([
    adminClient.auth.admin.listUsers({ perPage: 1000 }),
    adminClient.from("user_profiles").select("id, display_name, is_admin"),
  ]);

  if (usersResult.error) throw usersResult.error;
  if (profilesResult.error) throw profilesResult.error;

  const users = usersResult.data.users;
  const profileMap = new Map(profilesResult.data.map((p) => [p.id, p]));

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Admin</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {users.length} registered {users.length === 1 ? "account" : "accounts"}
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-background shadow-sm">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-muted-foreground">
              <th className="px-4 py-3 text-left font-medium">Email</th>
              <th className="px-4 py-3 text-left font-medium">Display Name</th>
              <th className="px-4 py-3 text-left font-medium">Joined</th>
              <th className="px-4 py-3 text-left font-medium">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {users.map((u) => {
              const p = profileMap.get(u.id);
              return (
                <tr key={u.id} className="transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3 text-foreground">{u.email ?? "—"}</td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {p?.display_name ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    {p?.is_admin ? (
                      <span className="rounded-full bg-[#4c328a]/10 px-2 py-0.5 text-xs font-medium text-[#4c328a]">
                        Admin
                      </span>
                    ) : (
                      <span className="text-muted-foreground">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
