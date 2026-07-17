"use client";

import { useEffect, useState } from "react";
import { adminService } from "@/services/adminService";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/useToast";
import { useTranslation } from "@/hooks/useTranslation";
import { User, UserRole } from "@/types/user";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { Avatar } from "@/components/ui/Avatar";

export default function AdminUsersPage() {
  const { user: currentUser } = useAuthStore();
  const { success, error } = useToast();
  const { t } = useTranslation();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const data = await adminService.getAllUsers();
        if (!cancelled) {
          setUsers(data);
          setLoading(false);
        }
      } catch {
        if (!cancelled) {
          error(t("admin.users.loadFail"));
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleRole = async (targetUser: User) => {
    if (targetUser.id === currentUser?.id) {
      error(t("admin.users.roleSelf"));
      return;
    }

    const newRole: UserRole = targetUser.role === "admin" ? "user" : "admin";

    try {
      setUpdatingId(targetUser.id);
      await adminService.updateUserRole(targetUser.id, newRole);
      setUsers((prev) =>
        prev.map((u) => (u.id === targetUser.id ? { ...u, role: newRole } : u))
      );
      success(`${t("admin.users.roleSuccess")} ${newRole}`);
    } catch {
      error(t("admin.users.roleFail"));
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t("admin.users.title")}
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {t("admin.users.subtitle")}
        </p>
      </div>

      {/* Table card */}
      <div className="rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Spinner size="lg" className="text-primary-500" />
          </div>
        ) : users.length === 0 ? (
          <div className="flex items-center justify-center py-16">
            <p className="text-gray-500 dark:text-gray-400">
              {t("admin.users.empty")}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50">
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    Pengguna
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    Role
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {users.map((u) => (
                  <tr
                    key={u.id}
                    className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/30"
                  >
                    {/* User */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          src={u.photoURL ?? undefined}
                          name={u.displayName}
                          size="sm"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {u.displayName}
                            </span>
                            {u.id === currentUser?.id && (
                              <Badge variant="info">{t("admin.users.you")}</Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {u.email}
                      </span>
                    </td>

                    {/* Role */}
                    <td className="whitespace-nowrap px-6 py-4">
                      <Badge variant={u.role === "admin" ? "warning" : "default"}>
                        {u.role}
                      </Badge>
                    </td>

                    {/* Action */}
                    <td className="whitespace-nowrap px-6 py-4 text-right">
                      <Button
                        variant={u.role === "admin" ? "danger" : "outline"}
                        size="sm"
                        loading={updatingId === u.id}
                        disabled={updatingId !== null || u.id === currentUser?.id}
                        onClick={() => handleToggleRole(u)}
                        aria-label={`Ubah role ${u.displayName}`}
                      >
                        {u.role === "admin"
                          ? t("admin.users.revokeAdmin")
                          : t("admin.users.makeAdmin")}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stats footer */}
      {!loading && users.length > 0 && (
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Total {users.length} pengguna &middot;{" "}
          {users.filter((u) => u.role === "admin").length} admin
        </p>
      )}
    </div>
  );
}
