"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminService } from "@/services/adminService";
import { useAuthStore } from "@/store/authStore";
import { useToast } from "@/hooks/useToast";
import { User, UserRole } from "@/types/user";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Spinner";
import { Avatar } from "@/components/ui/Avatar";
import { ROUTES } from "@/constants/routes";

export default function AdminUsersPage() {
  const router = useRouter();
  const { user: currentUser } = useAuthStore();
  const { success, error } = useToast();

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
          error("Gagal memuat daftar pengguna");
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      cancelled = true;
    };
    // error adalah fungsi stabil dari useToast, tidak perlu di deps
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleRole = async (targetUser: User) => {
    if (targetUser.id === currentUser?.id) {
      error("Tidak dapat mengubah role akun sendiri");
      return;
    }

    const newRole: UserRole = targetUser.role === "admin" ? "user" : "admin";

    try {
      setUpdatingId(targetUser.id);
      await adminService.updateUserRole(targetUser.id, newRole);
      setUsers((prev) =>
        prev.map((u) => (u.id === targetUser.id ? { ...u, role: newRole } : u))
      );
      success(`Role ${targetUser.displayName} diubah menjadi ${newRole}`);
    } catch {
      error("Gagal mengubah role pengguna");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => router.push(ROUTES.HOME)}
          className="flex items-center justify-center rounded-full p-2 text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          aria-label="Kembali ke dashboard"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            Manajemen Pengguna
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Kelola role dan akses pengguna
          </p>
        </div>
      </div>

      {/* Link ke Theme Editor */}
      <div className="mb-6 rounded-xl border border-primary-200 bg-primary-50 p-4 dark:border-primary-900/30 dark:bg-primary-900/10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-primary-700 dark:text-primary-400">
              Pengaturan Tema
            </p>
            <p className="text-xs text-primary-600 dark:text-primary-500">
              Ubah warna primary aplikasi
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(ROUTES.ADMIN_THEME)}
          >
            Buka
          </Button>
        </div>
      </div>

      {/* User List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" className="text-primary-500" />
        </div>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="text-gray-500 dark:text-gray-400">
            Belum ada pengguna terdaftar
          </p>
        </div>
      ) : (
        <ul className="space-y-3" role="list" aria-label="Daftar pengguna">
          {users.map((u) => (
            <li
              key={u.id}
              className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm dark:bg-gray-800"
            >
              <Avatar
                src={u.photoURL ?? undefined}
                name={u.displayName}
                size="md"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    {u.displayName}
                  </p>
                  {u.id === currentUser?.id && (
                    <Badge variant="info">Kamu</Badge>
                  )}
                </div>
                <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                  {u.email}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Badge variant={u.role === "admin" ? "warning" : "default"}>
                  {u.role}
                </Badge>
                <Button
                  variant={u.role === "admin" ? "danger" : "outline"}
                  size="sm"
                  loading={updatingId === u.id}
                  disabled={updatingId !== null || u.id === currentUser?.id}
                  onClick={() => handleToggleRole(u)}
                  aria-label={`Ubah role ${u.displayName}`}
                >
                  {u.role === "admin" ? "Cabut Admin" : "Jadikan Admin"}
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
