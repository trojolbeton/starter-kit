"use client";

import { useEffect, useState } from "react";
import { adminService } from "@/services/adminService";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/useToast";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";
import { User, UserRole } from "@/types/user";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { Avatar } from "@/components/ui/Avatar";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { CreateUserModal, CreateUserFormData } from "@/components/admin/CreateUserModal";

export default function AdminUsersPage() {
  const { user: currentUser } = useAuthStore();
  const { success, error } = useToast();
  const { t } = useAdminTranslation();

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  /** State untuk modal tambah user */
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchUsers = async () => {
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

    fetchUsers();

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

  const handleDeleteRequest = (targetUser: User) => {
    if (targetUser.id === currentUser?.id) {
      error(t("admin.users.deleteSelf"));
      return;
    }

    if (targetUser.role === "admin") {
      const count = users.filter((u) => u.role === "admin").length;
      if (count <= 1) {
        error(t("admin.users.deleteLastAdmin"));
        return;
      }
    }

    setDeleteTarget(targetUser);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;

    const target = deleteTarget;
    setDeleteTarget(null);

    try {
      setDeletingId(target.id);
      await adminService.deleteUser(target.id);
      setUsers((prev) => prev.filter((u) => u.id !== target.id));
      success(t("admin.users.deleteSuccess"));
    } catch {
      error(t("admin.users.deleteFail"));
    } finally {
      setDeletingId(null);
    }
  };

  /** Handle submit form tambah user */
  const handleCreateUser = async (data: CreateUserFormData) => {
    try {
      setCreating(true);
      const newUser = await adminService.createUser(data);
      // Reload list dari Firestore agar data lengkap (createdAt dll)
      const updated = await adminService.getAllUsers();
      setUsers(updated);
      setCreateModalOpen(false);
      success(t("admin.users.create.success"));
      // Jika user baru belum ada di list (Firestore belum konsisten), tambahkan manual
      if (!updated.find((u) => u.id === newUser.id)) {
        setUsers((prev) => [newUser, ...prev]);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "";
      if (msg.includes("EMAIL_EXISTS")) {
        error(t("admin.users.create.failEmailExists"));
      } else {
        error(t("admin.users.create.fail"));
      }
    } finally {
      setCreating(false);
    }
  };

  const adminCount = users.filter((u) => u.role === "admin").length;

  return (
    <div>
      {/* Page header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t("admin.users.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("admin.users.subtitle")}
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={() => setCreateModalOpen(true)}
          aria-label={t("admin.users.create.button")}
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
          {t("admin.users.create.button")}
        </Button>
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
                    {t("admin.users.create.displayName")}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    {t("admin.users.create.email")}
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400"
                  >
                    {t("admin.users.create.role")}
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
                {users.map((u) => {
                  const isSelf = u.id === currentUser?.id;
                  const isLastAdmin = u.role === "admin" && adminCount <= 1;
                  const isBusy = updatingId !== null || deletingId !== null;

                  return (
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
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              {u.displayName}
                            </span>
                            {isSelf && (
                              <Badge variant="info">{t("admin.users.you")}</Badge>
                            )}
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

                      {/* Actions */}
                      <td className="whitespace-nowrap px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant={u.role === "admin" ? "danger" : "outline"}
                            size="sm"
                            loading={updatingId === u.id}
                            disabled={isBusy || isSelf}
                            onClick={() => handleToggleRole(u)}
                            aria-label={`Ubah role ${u.displayName}`}
                          >
                            {u.role === "admin"
                              ? t("admin.users.revokeAdmin")
                              : t("admin.users.makeAdmin")}
                          </Button>

                          <Button
                            variant="danger"
                            size="sm"
                            loading={deletingId === u.id}
                            disabled={isBusy || isSelf || isLastAdmin}
                            onClick={() => handleDeleteRequest(u)}
                            aria-label={`Hapus ${u.displayName}`}
                          >
                            {t("admin.users.delete")}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Stats footer */}
      {!loading && users.length > 0 && (
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
          Total {users.length} pengguna &middot; {adminCount} admin
        </p>
      )}

      {/* Modal tambah user */}
      <CreateUserModal
        open={createModalOpen}
        loading={creating}
        onSubmit={handleCreateUser}
        onCancel={() => setCreateModalOpen(false)}
      />

      {/* Confirm delete modal */}
      <ConfirmModal
        open={deleteTarget !== null}
        title={t("admin.users.deleteConfirm")}
        description={
          deleteTarget
            ? `${deleteTarget.displayName} (${deleteTarget.email})`
            : undefined
        }
        confirmLabel={t("admin.users.deleteYes")}
        cancelLabel={t("admin.users.deleteNo")}
        loading={deletingId !== null}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
