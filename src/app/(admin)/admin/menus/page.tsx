"use client";

import { useEffect, useState } from "react";
import { menuService } from "@/services/menuService";
import { syncMenuCache } from "@/hooks/useMenuConfig";
import { MenuConfig, MenuIcon } from "@/types/menu";
import { ROUTES } from "@/constants/routes";
import { useAdminTranslation } from "@/hooks/useAdminTranslation";
import { useToast } from "@/hooks/useToast";
import { Spinner } from "@/components/ui/Spinner";
import { MenuIconSvg } from "@/components/shared/MenuIconSvg";

/** Semua nilai MenuIcon yang bisa dipilih admin */
const ICON_OPTIONS: MenuIcon[] = [
  // 20 icon utama
  "home", "notification", "profile", "settings", "chart", "document",
  "calendar", "users", "star", "grid", "map", "heart", "bookmark",
  "shield", "briefcase", "search", "chat", "globe", "tag", "clipboard",
  // Icon tambahan
  "arrow-right", "link", "shopping-cart", "credit-card", "gift",
  "photo", "play", "share", "flag", "trophy",
  "list", "inbox", "lock", "key", "archive",
  "building", "academic-cap", "wrench", "fire", "envelope",
  "camera", "cube", "light-bulb", "sparkles", "truck",
  "wallet", "phone", "qr-code", "chart-pie", "table-cells",
];

const INITIAL_ICON_COUNT = 20;

export default function MenusPage() {
  const { t } = useAdminTranslation();
  const { success, error } = useToast();

  const [menus, setMenus] = useState<MenuConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isDirty, setIsDirty] = useState(false);

  // ── Add Menu modal ─────────────────────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState(false);
  const [addForm, setAddForm] = useState<{
    labelId: string; labelEn: string; route: string;
    icon: MenuIcon; order: number; visible: boolean; showInTaskbar: boolean;
  }>({ labelId: "", labelEn: "", route: "/", icon: "home", order: 99, visible: true, showInTaskbar: false });
  const [addSaving, setAddSaving] = useState(false);
  const [iconPickerOpen, setIconPickerOpen] = useState(false);
  const [showAllIcons, setShowAllIcons] = useState(false);

  // ── Delete confirm ─────────────────────────────────────────────────────────
  const [deleteTarget, setDeleteTarget] = useState<MenuConfig | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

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
        if (m.id !== id) return m;
        // Beranda selalu tampil, tidak bisa dinonaktifkan
        if (m.route === ROUTES.HOME) return m;
        // Menu default tidak bisa dinonaktifkan
        if (m.isDefault) return m;
        const newVisible = !m.visible;
        // Jika dinonaktifkan, otomatis matikan taskbar juga
        return { ...m, visible: newVisible, showInTaskbar: newVisible ? m.showInTaskbar : false };
      })
    );
    setIsDirty(true);
  };

  const handleTaskbarToggle = (id: string) => {
    const target = menus.find((m) => m.id === id);
    if (!target) return;

    // Beranda selalu tampil di taskbar, tidak bisa dinonaktifkan
    if (target.route === ROUTES.HOME) return;

    // Taskbar hanya bisa diaktifkan jika menu sudah tampil
    if (!target.showInTaskbar && !target.visible) {
      error(t("admin.menus.taskbarRequiresVisible"));
      return;
    }

    // Jika akan mengaktifkan, cek batas maksimum 4
    if (!target.showInTaskbar) {
      const activeCount = menus.filter((m) => m.showInTaskbar).length;
      if (activeCount >= 4) {
        error(t("admin.menus.taskbarMaxError"));
        return;
      }
    }

    setMenus((prev) =>
      prev.map((m) => (m.id === id ? { ...m, showInTaskbar: !m.showInTaskbar } : m))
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
      // Langsung sync store agar client app reflect perubahan tanpa perlu logout
      syncMenuCache(menus);
      setIsDirty(false);
      success(t("admin.menus.saveSuccess"));
    } catch {
      error(t("admin.menus.saveFail"));
    } finally {
      setSaving(false);
    }
  };

  const handleAddSubmit = async () => {
    if (!addForm.labelId || !addForm.labelEn || !addForm.route.startsWith("/")) return;
    setAddSaving(true);
    try {
      const created = await menuService.addMenu(addForm);
      const updated = [...menus, created];
      setMenus(updated);
      syncMenuCache(updated);
      setShowAddModal(false);
      setAddForm({ labelId: "", labelEn: "", route: "/", icon: "home", order: 99, visible: true, showInTaskbar: false });
      setIconPickerOpen(false);
      setShowAllIcons(false);
      success(t("admin.menus.addSuccess"));
    } catch (err) {
      const msg = err instanceof Error && err.message.includes("sudah ada")
        ? t("admin.menus.addDuplicate")
        : t("admin.menus.addFail");
      error(msg);
    } finally {
      setAddSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await menuService.deleteMenu(deleteTarget.id);
      const updated = menus.filter((m) => m.id !== deleteTarget.id);
      setMenus(updated);
      syncMenuCache(updated);
      setDeleteTarget(null);
      success(t("admin.menus.deleteSuccess"));
    } catch {
      error(t("admin.menus.deleteFail"));
    } finally {
      setDeleteLoading(false);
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
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            {t("admin.menus.addButton")}
          </button>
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

      {/* Info banner */}
      <div className="mb-4 flex items-start gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-800/40 dark:bg-blue-900/20 dark:text-blue-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="mt-0.5 h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
        </svg>
        {t("admin.menus.bottomNavInfo")}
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
                <th className="w-28 px-6 py-3 text-center font-medium text-gray-500 dark:text-gray-400">
                  {t("admin.menus.columnTaskbar")}
                </th>
                <th className="w-20 px-6 py-3 text-center font-medium text-gray-500 dark:text-gray-400">
                  {t("admin.menus.columnAction")}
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
                      <MenuIconSvg icon={menu.icon} className="h-5 w-5 text-gray-400 dark:text-gray-500" />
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
                      disabled={menu.route === ROUTES.HOME || menu.isDefault}
                      className={[
                        "relative inline-flex h-5 w-9 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                        (menu.route === ROUTES.HOME || menu.isDefault)
                          ? "cursor-not-allowed opacity-70"
                          : "cursor-pointer",
                        menu.visible
                          ? "bg-primary-600"
                          : "bg-gray-200 dark:bg-gray-700",
                      ].join(" ")}
                      role="switch"
                      aria-checked={menu.visible}
                      aria-label={`Toggle visibilitas menu ${menu.labelId}`}
                      title={
                        menu.route === ROUTES.HOME
                          ? t("admin.menus.visibleHomeFixed")
                          : menu.isDefault
                          ? t("admin.menus.defaultTooltip")
                          : undefined
                      }
                    >
                      <span
                        className={[
                          "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                          menu.visible ? "translate-x-4" : "translate-x-0",
                        ].join(" ")}
                      />
                    </button>
                  </td>

                  {/* Taskbar toggle */}
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => handleTaskbarToggle(menu.id)}
                      disabled={menu.route === ROUTES.HOME}
                      className={[
                        "relative inline-flex h-5 w-9 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2",
                        menu.route === ROUTES.HOME
                          ? "cursor-not-allowed opacity-70"
                          : "cursor-pointer",
                        menu.showInTaskbar
                          ? "bg-primary-600"
                          : "bg-gray-200 dark:bg-gray-700",
                      ].join(" ")}
                      role="switch"
                      aria-checked={!!menu.showInTaskbar}
                      aria-label={`Toggle taskbar menu ${menu.labelId}`}
                      title={menu.route === ROUTES.HOME ? t("admin.menus.taskbarHomeFixed") : undefined}
                    >
                      <span
                        className={[
                          "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                          menu.showInTaskbar ? "translate-x-4" : "translate-x-0",
                        ].join(" ")}
                      />
                    </button>
                  </td>

                  {/* Delete action */}
                  <td className="px-6 py-4 text-center">
                    {!menu.isDefault && menu.route !== ROUTES.HOME && (
                      <button
                        onClick={() => setDeleteTarget(menu)}
                        className="rounded p-1 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/20"
                        aria-label={`Hapus menu ${menu.labelId}`}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                        </svg>
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {/* ── Add Menu Modal ─────────────────────────────────────────────────── */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" role="dialog" aria-modal="true" aria-labelledby="add-menu-title">
          <div className="flex w-full max-w-md flex-col overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-800" style={{maxHeight: "90vh"}}>
          <div className="px-6 pt-6">
            <h2 id="add-menu-title" className="text-lg font-semibold text-gray-900 dark:text-white">
              {t("admin.menus.addTitle")}
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t("admin.menus.addSubtitle")}
            </p>
          </div>

            <div className="mt-5 space-y-4 overflow-y-auto px-6 pb-2">
              {/* Label Indonesia */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("admin.menus.fieldLabelId")}
                </label>
                <input
                  type="text"
                  value={addForm.labelId}
                  onChange={(e) => setAddForm((f) => ({ ...f, labelId: e.target.value }))}
                  placeholder={t("admin.menus.fieldLabelIdPlaceholder")}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>

              {/* Label Inggris */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("admin.menus.fieldLabelEn")}
                </label>
                <input
                  type="text"
                  value={addForm.labelEn}
                  onChange={(e) => setAddForm((f) => ({ ...f, labelEn: e.target.value }))}
                  placeholder={t("admin.menus.fieldLabelEnPlaceholder")}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                />
              </div>

              {/* Route */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t("admin.menus.fieldRoute")}
                </label>
                <input
                  type="text"
                  value={addForm.route}
                  onChange={(e) => setAddForm((f) => ({ ...f, route: e.target.value }))}
                  placeholder={t("admin.menus.fieldRoutePlaceholder")}
                  className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                />
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  {t("admin.menus.fieldRouteHint")}
                </p>
              </div>

              {/* Icon */}
              <div>
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("admin.menus.fieldIcon")}
                  </label>
                  <button
                    type="button"
                    onClick={() => setIconPickerOpen((o) => !o)}
                    className="flex items-center gap-1.5 rounded-md border border-primary-200 bg-primary-50 px-2 py-1 transition-colors hover:bg-primary-100 dark:border-primary-800/40 dark:bg-primary-900/20 dark:hover:bg-primary-900/40"
                    aria-expanded={iconPickerOpen}
                  >
                    <MenuIconSvg icon={addForm.icon} className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                    <span className="text-xs font-medium text-primary-700 dark:text-primary-300">{addForm.icon}</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className={["h-3.5 w-3.5 text-primary-500 transition-transform duration-200", iconPickerOpen ? "rotate-180" : ""].join(" ")}
                      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                    </svg>
                  </button>
                </div>
                {iconPickerOpen && (
                  <div className="mt-2 rounded-lg border border-gray-200 bg-gray-50 p-2 dark:border-gray-600 dark:bg-gray-700/50">
                    <div className="grid grid-cols-5 gap-1.5">
                      {(showAllIcons ? ICON_OPTIONS : ICON_OPTIONS.slice(0, INITIAL_ICON_COUNT)).map((ic) => (
                        <button
                          key={ic}
                          type="button"
                          onClick={() => { setAddForm((f) => ({ ...f, icon: ic })); setIconPickerOpen(false); setShowAllIcons(false); }}
                          className={[
                            "flex flex-col items-center gap-1 rounded-lg px-1 py-2 transition-colors",
                            addForm.icon === ic
                              ? "bg-primary-50 ring-1 ring-primary-500 dark:bg-primary-900/30"
                              : "hover:bg-gray-100 dark:hover:bg-gray-600",
                          ].join(" ")}
                          title={ic}
                          aria-label={`Icon ${ic}`}
                          aria-pressed={addForm.icon === ic}
                        >
                          <MenuIconSvg icon={ic} className="h-5 w-5 text-gray-400 dark:text-gray-500" />
                          <span className="w-full truncate text-center text-[9px] leading-none text-gray-500 dark:text-gray-400">{ic}</span>
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAllIcons((v) => !v)}
                      className="mt-2 flex w-full items-center justify-center gap-1 rounded-md py-1.5 text-xs font-medium text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-900/20"
                    >
                      {showAllIcons
                        ? t("admin.menus.iconHide")
                        : `${t("admin.menus.iconShowMore")} (${ICON_OPTIONS.length - INITIAL_ICON_COUNT})`}
                    </button>
                  </div>
                )}
              </div>

              {/* Order + Visible + Taskbar */}
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    {t("admin.menus.fieldOrder")}
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={addForm.order}
                    onChange={(e) => setAddForm((f) => ({ ...f, order: parseInt(e.target.value, 10) || 99 }))}
                    className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100"
                  />
                </div>
                <div className="flex flex-col items-start justify-end gap-2 pb-2">
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <input
                      type="checkbox"
                      checked={addForm.visible}
                      onChange={(e) => setAddForm((f) => ({ ...f, visible: e.target.checked }))}
                      className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    {t("admin.menus.fieldVisible")}
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                    <input
                      type="checkbox"
                      checked={addForm.showInTaskbar}
                      onChange={(e) => setAddForm((f) => ({ ...f, showInTaskbar: e.target.checked }))}
                      className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                    />
                    {t("admin.menus.fieldShowInTaskbar")}
                  </label>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-0 flex justify-end gap-3 border-t border-gray-100 px-6 py-4 dark:border-gray-700">
              <button
                onClick={() => { setShowAddModal(false); setIconPickerOpen(false); setShowAllIcons(false); }}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
              >
                {t("admin.menus.addCancel")}
              </button>
              <button
                onClick={handleAddSubmit}
                disabled={addSaving || !addForm.labelId || !addForm.labelEn || !addForm.route.startsWith("/")}
                className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {addSaving && <Spinner size="sm" />}
                {t("admin.menus.addSubmit")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete Confirm Modal ────────────────────────────────────────────── */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4" role="dialog" aria-modal="true" aria-labelledby="delete-menu-title">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl dark:bg-gray-800">
            <h2 id="delete-menu-title" className="text-base font-semibold text-gray-900 dark:text-white">
              {t("admin.menus.deleteConfirm")}
            </h2>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {deleteTarget.labelId} ({deleteTarget.route})
            </p>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                disabled={deleteLoading}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 disabled:opacity-50"
              >
                {t("admin.menus.deleteNo")}
              </button>
              <button
                onClick={handleDeleteConfirm}
                disabled={deleteLoading}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deleteLoading && <Spinner size="sm" />}
                {t("admin.menus.deleteYes")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

