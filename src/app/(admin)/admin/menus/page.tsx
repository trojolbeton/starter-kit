"use client";

import { useEffect, useState } from "react";
import { menuService } from "@/services/menuService";
import { invalidateMenuCache } from "@/hooks/useMenuConfig";
import { MenuConfig } from "@/types/menu";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";
import { useToast } from "@/hooks/useToast";
import { Spinner } from "@/components/ui/Spinner";

export default function MenusPage() {
  const { t } = useAdminTranslation();
  const { success, error } = useToast();

  const [menus, setMenus] = useState<MenuConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await menuService.getMenus();
        setMenus(data);
      } catch {
        error(t("admin.menus.loadFail"));
      } finally {
        setLoading(false);
      }
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVisibleToggle = (id: string) => {
    setMenus((prev) =>
      prev.map((m) => {
        // Menu default tidak bisa dinonaktifkan
        if (m.id === id && m.isDefault) return m;
        return m.id === id ? { ...m, visible: !m.visible } : m;
      })
    );
    setIsDirty(true);
  };

  const handleOrderChange = (id: string, value: string) => {
    const parsed = parseInt(value, 10);
    if (isNaN(parsed) || parsed < 1) return;
    setMenus((prev) =>
      prev.map((m) => (m.id === id ? { ...m, order: parsed } : m))
    );
    setIsDirty(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await menuService.saveMenus(menus);
      // Invalidasi cache agar client app fetch ulang konfigurasi terbaru
      invalidateMenuCache();
      setIsDirty(false);
      success(t("admin.menus.saveSuccess"));
    } catch {
      error(t("admin.menus.saveFail"));
    } finally {
      setSaving(false);
    }
  };

  const sortedMenus = [...menus].sort((a, b) => a.order - b.order);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            {t("admin.menus.title")}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {t("admin.menus.subtitle")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {isDirty && (
            <span className="text-sm text-amber-600 dark:text-amber-400">
              {t("admin.menus.unsaved")}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={saving || !isDirty}
            className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving && <Spinner size="sm" />}
            {saving ? t("admin.menus.saving") : t("admin.menus.save")}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Spinner size="md" />
          </div>
        ) : menus.length === 0 ? (
          <div className="py-16 text-center text-sm text-gray-500 dark:text-gray-400">
            {t("admin.menus.empty")}
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-900/50">
                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                  {t("admin.menus.columnMenu")}
                </th>
                <th className="px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                  {t("admin.menus.columnRoute")}
                </th>
                <th className="w-28 px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                  {t("admin.menus.columnOrder")}
                </th>
                <th className="w-24 px-6 py-3 text-center font-medium text-gray-500 dark:text-gray-400">
                  {t("admin.menus.columnVisible")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {sortedMenus.map((menu) => (
                <tr
                  key={menu.id}
                  className="transition-colors hover:bg-gray-50 dark:hover:bg-gray-700/30"
                >
                  {/* Menu label + icon */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <MenuIconDisplay icon={menu.icon} />
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {menu.labelId}
                          </p>
                          {menu.isDefault && (
                            <span
                              className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                              title={t("admin.menus.defaultTooltip")}
                            >
                              {t("admin.menus.defaultBadge")}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 dark:text-gray-500">
                          {menu.labelEn}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Route */}
                  <td className="px-6 py-4">
                    <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                      {menu.route}
                    </code>
                  </td>

                  {/* Order input */}
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      min={1}
                      value={menu.order}
                      onChange={(e) => handleOrderChange(menu.id, e.target.value)}
                      className="w-16 rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-center text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
                      aria-label={`Urutan menu ${menu.labelId}`}
                    />
                  </td>

                  {/* Visible toggle */}
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleVisibleToggle(menu.id)}
                      className={[
                        "relative inline-flex h-5 w-9 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                        menu.visible
                          ? "bg-primary-600"
                          : "bg-gray-200 dark:bg-gray-700",
                      ].join(" ")}
                      role="switch"
                      aria-checked={menu.visible}
                      aria-label={`Toggle visibilitas menu ${menu.labelId}`}
                    >
                      <span
                        className={[
                          "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                          menu.visible ? "translate-x-4" : "translate-x-0",
                        ].join(" ")}
                      />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/** Render icon berdasarkan nama icon dari MenuConfig */
function MenuIconDisplay({ icon }: { icon: MenuConfig["icon"] }) {
  const cls = "h-5 w-5 text-gray-400 dark:text-gray-500";

  switch (icon) {
    case "home":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      );
    case "notification":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
        </svg>
      );
    case "profile":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>
      );
    case "settings":
      return (
        <svg className={cls} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
      );
    default:
      return <span className="h-5 w-5" />;
  }
}
