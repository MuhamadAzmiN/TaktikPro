"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Pencil,
  Phone,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import type { StaffMember } from "@/data/mock/team-management";
import { AVATAR_COLORS } from "@/features/onboarding/constants";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type DeptFilter = "ALL" | StaffMember["department"];

export function StaffView() {
  const { t } = useLanguage();
  const teams = useTaktikStore((s) => s.teams);
  const activeTeamId = useTaktikStore((s) => s.activeTeamId);
  const staff = useTaktikStore((s) => s.staff);
  const addStaffMember = useTaktikStore((s) => s.addStaffMember);
  const updateStaffMember = useTaktikStore((s) => s.updateStaffMember);
  const removeStaffMember = useTaktikStore((s) => s.removeStaffMember);

  const activeTeam = teams.find((t) => t.id === activeTeamId) ?? teams[0];

  const [deptFilter, setDeptFilter] = useState<DeptFilter>("ALL");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<StaffMember | null>(null);

  // Form state
  const [name, setName] = useState("");
  const [role, setRole] = useState("Assistant Coach");
  const [department, setDepartment] = useState<StaffMember["department"]>("Coaching");
  const [license, setLicense] = useState("AFC C License");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<StaffMember["status"]>("Active");
  const [responsibilities, setResponsibilities] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const teamStaff = useMemo(
    () => staff.filter((m) => m.teamId === activeTeam?.id),
    [staff, activeTeam]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return teamStaff.filter((m) => {
      if (deptFilter !== "ALL" && m.department !== deptFilter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.license.toLowerCase().includes(q)
      );
    });
  }, [teamStaff, deptFilter, query]);

  const selected =
    filtered.find((m) => m.id === selectedId) ?? filtered[0] ?? null;

  const openAdd = () => {
    setEditing(null);
    setName("");
    setRole("Assistant Coach");
    setDepartment("Coaching");
    setLicense("AFC C License");
    setEmail("");
    setPhone("");
    setStatus("Active");
    setResponsibilities("");
    setFormError(null);
    setDialogOpen(true);
  };

  const openEdit = (member: StaffMember) => {
    setEditing(member);
    setName(member.name);
    setRole(member.role);
    setDepartment(member.department);
    setLicense(member.license);
    setEmail(member.email);
    setPhone(member.phone);
    setStatus(member.status);
    setResponsibilities(member.responsibilities);
    setFormError(null);
    setDialogOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTeam) return;
    if (!name.trim() || !role.trim() || !email.trim()) {
      setFormError("Please enter name, role, and email address.");
      return;
    }

    if (editing) {
      updateStaffMember(editing.id, {
        name: name.trim(),
        role: role.trim(),
        department,
        license: license.trim() || "Club Staff",
        email: email.trim(),
        phone: phone.trim() || "Not provided",
        status,
        responsibilities: responsibilities.trim() || "General team support.",
      });
    } else {
      addStaffMember({
        id: `st-${Date.now()}`,
        teamId: activeTeam.id,
        name: name.trim(),
        role: role.trim(),
        department,
        license: license.trim() || "Club Staff",
        email: email.trim(),
        phone: phone.trim() || "Not provided",
        joinedSeason: activeTeam.season,
        status,
        avatarBg: AVATAR_COLORS[teamStaff.length % AVATAR_COLORS.length],
        responsibilities: responsibilities.trim() || "General team support.",
      });
    }
    setDialogOpen(false);
  };

  const coachingCount = teamStaff.filter((m) => m.department === "Coaching").length;
  const medicalCount = teamStaff.filter((m) => m.department === "Medical & Fitness").length;
  const activeCount = teamStaff.filter((m) => m.status === "Active").length;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Manajemen Tim", "Team Management")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Pelatih & Staf", "Coaches & Staff")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {t("Lisensi kepelatihan, tim medis, dan direktori staf untuk", "Coaching licenses, medical support, and club management directory for")}{" "}
            {activeTeam?.name}.
          </p>
        </div>

        <Button
          variant="primary"
          size="sm"
          className="rounded-full self-start sm:self-auto"
          onClick={openAdd}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("Tambah staf", "Add staff member")}
        </Button>
      </div>

      {/* Unified Summary Strip */}
      <section className="grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-4 sm:divide-y-0">
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Total Staf", "Total Staff")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {teamStaff.length}
          </p>
        </div>
        <div className="bg-brand-soft/60 px-5 py-3.5">
          <p className="text-[11px] font-medium text-brand-hover">{t("Staf Pelatih", "Coaching Staff")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-brand-hover tabular-nums">
            {coachingCount}
          </p>
        </div>
        <div className="bg-accent-blue-soft/65 px-5 py-3.5">
          <p className="text-[11px] font-medium text-accent-blue">{t("Medis & Kebugaran", "Medical & Fitness")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-accent-blue tabular-nums">
            {medicalCount}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Aktif", "Active")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {activeCount}/{teamStaff.length}
          </p>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-12">
        {/* Staff Table */}
        <section className="overflow-hidden rounded-xl border border-line bg-surface xl:col-span-8">
          <div className="flex flex-col gap-3 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="soft-scroll flex items-center gap-1.5 overflow-x-auto">
              {(["ALL", "Coaching", "Medical & Fitness", "Management"] as const).map(
                (dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDeptFilter(dept)}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors",
                      deptFilter === dept
                        ? "bg-brand text-brand-fg"
                        : "bg-surface-subtle text-ink-secondary hover:text-ink"
                    )}
                  >
                    {dept === "ALL"
                      ? t("Semua", "All")
                      : dept === "Coaching"
                        ? t("Kepelatihan", "Coaching")
                        : dept === "Medical & Fitness"
                          ? t("Medis & Kebugaran", "Medical & Fitness")
                          : t("Manajemen", "Management")}
                  </button>
                )
              )}
            </div>

            <div className="relative w-full sm:w-52">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search staff members"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Cari staf...", "Search staff...")}
                className="h-9 w-full rounded-full border border-line bg-surface-subtle pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-surface-subtle/60 text-[11px] font-medium text-ink-secondary">
                <tr>
                  <th className="px-5 py-3">{t("Anggota Staf", "Staff Member")}</th>
                  <th className="px-3 py-3">{t("Departemen", "Department")}</th>
                  <th className="hidden px-3 py-3 sm:table-cell">{t("Lisensi", "License")}</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-5 py-3 text-right">{t("Aksi", "Actions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-ink-secondary"
                    >
                      {t("Tidak ada staf yang cocok dengan filter.", "No staff members match your filter.")}
                    </td>
                  </tr>
                ) : (
                  filtered.map((member) => {
                    const isSelected = selected?.id === member.id;
                    return (
                      <tr
                        key={member.id}
                        onClick={() => setSelectedId(member.id)}
                        className={cn(
                          "cursor-pointer transition-colors",
                          isSelected
                            ? "bg-brand-soft/45"
                            : "hover:bg-surface-subtle/80"
                        )}
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <Avatar
                              name={member.name}
                              bgColor={member.avatarBg}
                              size="md"
                            />
                            <div className="min-w-0">
                              <p className="font-semibold text-ink">
                                {member.name}
                              </p>
                              <p className="text-[11px] text-ink-secondary">
                                {member.role}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-3 py-3 text-ink-secondary">
                          {member.department}
                        </td>
                        <td className="hidden px-3 py-3 sm:table-cell">
                          <span className="inline-flex rounded-md border border-line bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-ink">
                            {member.license}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <Badge
                            variant={member.status === "Active" ? "brand" : "warning"}
                          >
                            {member.status}
                          </Badge>
                        </td>
                        <td className="px-5 py-3 text-right">
                          <div
                            className="inline-flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => openEdit(member)}
                              aria-label={`Edit ${member.name}`}
                              className="rounded-full p-1.5 text-ink-secondary hover:bg-surface-hover hover:text-ink"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeStaffMember(member.id)}
                              aria-label={`Remove ${member.name}`}
                              className="rounded-full p-1.5 text-ink-secondary hover:bg-red-50 hover:text-red-700"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Staff Detail Inspector */}
        <aside className="overflow-hidden rounded-xl border border-line bg-surface xl:col-span-4">
          {selected ? (
            <div>
              <div className="border-b border-line bg-accent-blue-soft px-5 py-5">
                <div className="flex items-center gap-3.5">
                  <Avatar
                    name={selected.name}
                    bgColor={selected.avatarBg}
                    size="lg"
                    className="h-12 w-12"
                  />
                  <div>
                    <h2 className="font-display text-base font-bold text-ink">
                      {selected.name}
                    </h2>
                    <p className="text-xs text-ink-secondary">{selected.role}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-5 text-sm">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-surface-subtle p-3">
                    <p className="text-ink-muted">Department</p>
                    <p className="mt-0.5 font-semibold text-ink">
                      {selected.department}
                    </p>
                  </div>
                  <div className="rounded-xl bg-surface-subtle p-3">
                    <p className="text-ink-muted">License</p>
                    <p className="mt-0.5 font-semibold text-ink">
                      {selected.license}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-ink">
                    Responsibilities
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    {selected.responsibilities}
                  </p>
                </div>

                <div className="space-y-2 border-t border-line pt-4 text-xs">
                  <p className="flex items-center gap-2 text-ink-secondary">
                    <Mail className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    <span>{selected.email}</span>
                  </p>
                  <p className="flex items-center gap-2 text-ink-secondary tabular-nums">
                    <Phone className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                    <span>{selected.phone}</span>
                  </p>
                </div>

                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full rounded-full"
                    onClick={() => openEdit(selected)}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit details
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs text-ink-secondary">
              Select a staff member to view responsibilities and contact details.
            </div>
          )}
        </aside>
      </div>

      {/* Add / Edit Staff Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editing ? "Edit staff member" : "Add staff member"}
            </DialogTitle>
            <DialogDescription>
              Assign coaching, medical, or management staff to {activeTeam?.name}.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="st-name">Full name</Label>
                <Input
                  id="st-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Budi Santoso"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="st-role">Role title</Label>
                <Input
                  id="st-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Goalkeeper Coach"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="st-dept">Department</Label>
                <select
                  id="st-dept"
                  value={department}
                  onChange={(e) =>
                    setDepartment(e.target.value as StaffMember["department"])
                  }
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
                >
                  <option value="Coaching">Coaching</option>
                  <option value="Medical & Fitness">Medical &amp; Fitness</option>
                  <option value="Management">Management</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="st-license">License / certification</Label>
                <Input
                  id="st-license"
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="st-email">Email</Label>
                <Input
                  id="st-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="st-phone">Phone</Label>
                <Input
                  id="st-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="st-status">Status</Label>
              <select
                id="st-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as StaffMember["status"])}
                className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
              >
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="st-resp">Responsibilities</Label>
              <textarea
                id="st-resp"
                rows={3}
                value={responsibilities}
                onChange={(e) => setResponsibilities(e.target.value)}
                placeholder="Key duties on training days and matchdays"
                className="w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-none"
              />
            </div>
            {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {editing ? "Save changes" : "Add staff member"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
