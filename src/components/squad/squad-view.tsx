"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpDown,
  ChevronRight,
  Pencil,
  Plus,
  Search,
  Trash2,
} from "lucide-react";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { useTaktikStore } from "@/lib/store";
import { useLanguage } from "@/lib/i18n";
import { AVATAR_COLORS } from "@/features/onboarding/constants";
import type { PlayerStatus, PreferredFoot, SquadPlayer } from "@/types";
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

const STATUS_VARIANT: Record<PlayerStatus, "brand" | "warning" | "danger" | "neutral"> = {
  Fit: "brand",
  Doubtful: "warning",
  Injured: "danger",
  Suspended: "danger",
  Rest: "neutral",
};

const FOOT_OPTIONS: PreferredFoot[] = ["Right", "Left", "Both"];
const STATUS_OPTIONS: PlayerStatus[] = ["Fit", "Doubtful", "Injured", "Suspended", "Rest"];

type SortKey = "number" | "name" | "age" | "attendance" | "rating";

export function SquadView() {
  const { t } = useLanguage();
  const teams = useTaktikStore((s) => s.teams);
  const activeTeamId = useTaktikStore((s) => s.activeTeamId);
  const squadByTeam = useTaktikStore((s) => s.squadByTeam);
  const globalSearch = useTaktikStore((s) => s.globalSearch);
  const addSquadPlayer = useTaktikStore((s) => s.addSquadPlayer);
  const updateSquadPlayer = useTaktikStore((s) => s.updateSquadPlayer);
  const removeSquadPlayer = useTaktikStore((s) => s.removeSquadPlayer);

  const activeTeam = teams.find((t) => t.id === activeTeamId) ?? teams[0];
  const format = activeTeam
    ? SPORT_FORMATS[activeTeam.formatId]
    : SPORT_FORMATS["football-11"];
  const squad = useMemo(
    () => (activeTeam ? squadByTeam[activeTeam.id] ?? [] : []),
    [activeTeam, squadByTeam]
  );

  const [query, setQuery] = useState("");
  const [posFilter, setPosFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState<PlayerStatus | "ALL">("ALL");
  const [sortKey, setSortKey] = useState<SortKey>("number");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  // Modal state
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<SquadPlayer | null>(null);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [position, setPosition] = useState(format.positions[0] ?? "CM");
  const [age, setAge] = useState("22");
  const [foot, setFoot] = useState<PreferredFoot>("Right");
  const [status, setStatus] = useState<PlayerStatus>("Fit");
  const [rating, setRating] = useState("7.2");
  const [attendance, setAttendance] = useState("90");
  const [formError, setFormError] = useState<string | null>(null);

  const uniquePositions = useMemo(
    () => ["ALL", ...Array.from(new Set([...format.positions, ...squad.map((p) => p.position)]))],
    [format.positions, squad]
  );

  const combinedQuery = (query || globalSearch).trim().toLowerCase();

  const filtered = useMemo(() => {
    return squad
      .filter((p) => {
        if (posFilter !== "ALL" && p.position !== posFilter) return false;
        if (statusFilter !== "ALL" && p.status !== statusFilter) return false;
        if (!combinedQuery) return true;
        return (
          p.name.toLowerCase().includes(combinedQuery) ||
          p.position.toLowerCase().includes(combinedQuery) ||
          String(p.number).includes(combinedQuery)
        );
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortKey === "name") diff = a.name.localeCompare(b.name);
        else diff = a[sortKey] - b[sortKey];
        return sortDir === "asc" ? diff : -diff;
      });
  }, [squad, posFilter, statusFilter, combinedQuery, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir(key === "number" || key === "name" ? "asc" : "desc");
    }
  };

  const openAdd = () => {
    setEditingPlayer(null);
    setName("");
    const nextNum = squad.length ? Math.min(99, Math.max(...squad.map((p) => p.number)) + 1) : 1;
    setNumber(String(nextNum));
    setPosition(format.positions[0] ?? "CM");
    setAge("22");
    setFoot("Right");
    setStatus("Fit");
    setRating("7.2");
    setAttendance("92");
    setFormError(null);
    setDialogOpen(true);
  };

  const openEdit = (player: SquadPlayer) => {
    setEditingPlayer(player);
    setName(player.name);
    setNumber(String(player.number));
    setPosition(player.position);
    setAge(String(player.age));
    setFoot(player.foot);
    setStatus(player.status);
    setRating(String(player.rating));
    setAttendance(String(player.attendance));
    setFormError(null);
    setDialogOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTeam) return;
    const num = Number(number);
    const ageNum = Number(age);
    const ratNum = Math.max(4, Math.min(10, Number(rating) || 7.0));
    const attNum = Math.max(0, Math.min(100, Number(attendance) || 90));

    if (!name.trim()) {
      setFormError("Please enter the player's full name.");
      return;
    }
    if (!Number.isInteger(num) || num < 1 || num > 99) {
      setFormError("Jersey number must be between 1 and 99.");
      return;
    }
    if (squad.some((p) => p.number === num && p.id !== editingPlayer?.id)) {
      setFormError(`Jersey #${num} is already assigned to another player.`);
      return;
    }

    if (editingPlayer) {
      updateSquadPlayer(activeTeam.id, editingPlayer.id, {
        name: name.trim(),
        number: num,
        position,
        age: Math.max(6, Math.min(60, ageNum || 22)),
        foot,
        status,
        rating: Number(ratNum.toFixed(1)),
        attendance: Math.round(attNum),
      });
    } else {
      addSquadPlayer(activeTeam.id, {
        id: `pl-${Date.now()}`,
        name: name.trim(),
        number: num,
        position,
        age: Math.max(6, Math.min(60, ageNum || 22)),
        foot,
        status,
        rating: Number(ratNum.toFixed(1)),
        attendance: Math.round(attNum),
        avatarBg: AVATAR_COLORS[squad.length % AVATAR_COLORS.length],
        appearances: 0,
        goals: 0,
        assists: 0,
      });
    }
    setDialogOpen(false);
  };

  const fitCount = squad.filter((p) => p.status === "Fit").length;
  const injuredCount = squad.filter((p) => p.status === "Injured" || p.status === "Doubtful").length;
  const avgAge = squad.length
    ? (squad.reduce((acc, p) => acc + p.age, 0) / squad.length).toFixed(1)
    : "0";
  const avgRating = squad.length
    ? (squad.reduce((acc, p) => acc + p.rating, 0) / squad.length).toFixed(1)
    : "0.0";

  if (!activeTeam) return null;

  return (
    <div className="mx-auto max-w-[1440px] space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-ink-muted">{t("Manajemen Tim", "Team Management")}</p>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-[28px]">
            {t("Skuad", "Squad")}
          </h1>
          <p className="mt-0.5 text-sm text-ink-secondary">
            {activeTeam.name} ({format.name}): {t("kelola pemain, ketersediaan, dan profil lengkap.", "manage players, availability, and open full profiles.")}
          </p>
        </div>
        <Button variant="primary" size="sm" className="rounded-full self-start sm:self-auto" onClick={openAdd}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t("Tambah pemain", "Add player")}
        </Button>
      </div>

      {/* Unified Summary Strip */}
      <section className="grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-4 sm:divide-y-0">
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Total Pemain", "Total Players")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {squad.length}
          </p>
        </div>
        <div className="bg-brand-soft/60 px-5 py-3.5">
          <p className="text-[11px] font-medium text-brand-hover">{t("Bugar & Siap", "Fit & Ready")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-brand-hover tabular-nums">
            {fitCount}
          </p>
        </div>
        <div className="px-5 py-3.5">
          <p className="text-[11px] font-medium text-ink-muted">{t("Cedera / Meragukan", "Injured / Doubtful")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-ink tabular-nums">
            {injuredCount}
          </p>
        </div>
        <div className="bg-accent-blue-soft/65 px-5 py-3.5">
          <p className="text-[11px] font-medium text-accent-blue">{t("Rata-rata Usia / Skor", "Avg Age / Score")}</p>
          <p className="mt-0.5 font-display text-2xl font-bold text-accent-blue tabular-nums">
            {avgAge} <span className="text-sm font-medium text-ink-secondary">{t("thn", "yrs")}</span> · {avgRating}
          </p>
        </div>
      </section>

      {/* Main Squad Table Panel */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-col gap-3 border-b border-line px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="soft-scroll flex items-center gap-1.5 overflow-x-auto">
            {uniquePositions.map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => setPosFilter(pos)}
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap",
                  posFilter === pos
                    ? "bg-brand text-brand-fg"
                    : "bg-surface-subtle text-ink-secondary hover:text-ink"
                )}
              >
                {pos === "ALL" ? t("Semua", "All") : pos}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as PlayerStatus | "ALL")}
              className="h-9 rounded-full border border-line bg-surface-subtle px-3 text-xs font-medium text-ink focus:border-ink focus:bg-surface focus:outline-none"
            >
              <option value="ALL">{t("Semua status", "All statuses")}</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-52">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search squad players"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Cari pemain...", "Search player...")}
                className="h-9 w-full rounded-full border border-line bg-surface-subtle pl-8 pr-3 text-xs text-ink placeholder:text-ink-muted focus:border-ink focus:bg-surface focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-surface-subtle/60 text-[11px] font-medium text-ink-secondary">
              <tr>
                <th className="px-5 py-3">
                  <button type="button" onClick={() => toggleSort("name")} className="inline-flex items-center gap-1 hover:text-ink">
                    {t("Pemain", "Player")}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="px-2 py-3 text-center">
                  <button type="button" onClick={() => toggleSort("number")} className="inline-flex items-center gap-0.5 hover:text-ink">
                    #
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="px-2 py-3">Pos</th>
                <th className="hidden px-2 py-3 sm:table-cell">
                  <button type="button" onClick={() => toggleSort("age")} className="inline-flex items-center gap-0.5 hover:text-ink">
                    {t("Usia", "Age")}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="hidden px-2 py-3 md:table-cell">{t("Kaki", "Foot")}</th>
                <th className="hidden px-2 py-3 text-center lg:table-cell">{t("Main", "Apps")}</th>
                <th className="hidden px-2 py-3 text-center lg:table-cell">G / A</th>
                <th className="px-2 py-3">
                  <button type="button" onClick={() => toggleSort("attendance")} className="inline-flex items-center gap-1 hover:text-ink">
                    {t("Absensi", "Attendance")}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="px-2 py-3">Status</th>
                <th className="px-2 py-3 text-right">
                  <button type="button" onClick={() => toggleSort("rating")} className="inline-flex items-center gap-1 hover:text-ink">
                    {t("Skor", "Score")}
                    <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </th>
                <th className="px-5 py-3 text-right">{t("Aksi", "Actions")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={11} className="px-5 py-10 text-center text-sm text-ink-secondary">
                    {t("Tidak ada pemain yang cocok dengan filter saat ini.", "No players match your current filters.")}
                  </td>
                </tr>
              ) : (
                filtered.map((player) => (
                  <tr
                    key={player.id}
                    className="transition-colors hover:bg-surface-subtle/80"
                  >
                    <td className="px-5 py-2.5">
                      <Link
                        href={`/squad/${player.id}`}
                        className="group flex items-center gap-2.5"
                      >
                        <Avatar
                          name={player.name}
                          bgColor={player.avatarBg}
                          size="sm"
                        />
                        <span className="font-semibold text-ink whitespace-nowrap group-hover:text-brand">
                          {player.name}
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 text-ink-muted opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </td>
                    <td className="px-2 py-2.5 text-center font-medium text-ink-secondary tabular-nums">
                      {player.number}
                    </td>
                    <td className="px-2 py-2.5">
                      <span className="inline-flex rounded-md border border-line bg-surface-subtle px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                        {player.position}
                      </span>
                    </td>
                    <td className="hidden px-2 py-2.5 text-ink-secondary tabular-nums sm:table-cell">
                      {player.age}
                    </td>
                    <td className="hidden px-2 py-2.5 text-ink-secondary md:table-cell">
                      {player.foot}
                    </td>
                    <td className="hidden px-2 py-2.5 text-center text-ink-secondary tabular-nums lg:table-cell">
                      {player.appearances}
                    </td>
                    <td className="hidden px-2 py-2.5 text-center text-ink-secondary tabular-nums lg:table-cell">
                      {player.goals} / {player.assists}
                    </td>
                    <td className="px-2 py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-surface-subtle sm:block">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              player.attendance >= 85
                                ? "bg-brand"
                                : player.attendance >= 75
                                ? "bg-amber-500"
                                : "bg-red-500"
                            )}
                            style={{ width: `${player.attendance}%` }}
                          />
                        </div>
                        <span className="tabular-nums text-ink-secondary">
                          {player.attendance}%
                        </span>
                      </div>
                    </td>
                    <td className="px-2 py-2.5">
                      <Badge variant={STATUS_VARIANT[player.status]} className="px-2 py-0 text-[10px]">
                        {player.status}
                      </Badge>
                    </td>
                    <td className="px-2 py-2.5 text-right">
                      <span
                        className={cn(
                          "inline-flex min-w-[2.25rem] justify-center rounded-md px-1.5 py-0.5 font-semibold tabular-nums",
                          player.rating >= 7.8
                            ? "bg-brand-soft text-brand-hover"
                            : "bg-surface-subtle text-ink"
                        )}
                      >
                        {player.rating.toFixed(1)}
                      </span>
                    </td>
                    <td className="px-5 py-2.5 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(player)}
                          aria-label={`Edit ${player.name}`}
                          className="rounded-full p-1.5 text-ink-secondary hover:bg-surface-subtle hover:text-ink"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSquadPlayer(activeTeam.id, player.id)}
                          aria-label={`Remove ${player.name}`}
                          className="rounded-full p-1.5 text-ink-secondary hover:bg-red-50 hover:text-red-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add / Edit Player Modal */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingPlayer ? "Edit player" : "Add player"}</DialogTitle>
            <DialogDescription>
              Positions are tailored to {format.name} ({activeTeam.name}).
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-12">
              <div className="space-y-1.5 sm:col-span-8">
                <Label htmlFor="sq-name">Full name</Label>
                <Input
                  id="sq-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bagas Mahendra"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-num">Jersey #</Label>
                <Input
                  id="sq-num"
                  type="number"
                  min={1}
                  max={99}
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-pos">Position</Label>
                <select
                  id="sq-pos"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
                >
                  {format.positions.map((pos) => (
                    <option key={pos} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-age">Age</Label>
                <Input
                  id="sq-age"
                  type="number"
                  min={6}
                  max={60}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-foot">Preferred foot</Label>
                <select
                  id="sq-foot"
                  value={foot}
                  onChange={(e) => setFoot(e.target.value as PreferredFoot)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
                >
                  {FOOT_OPTIONS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-status">Status</Label>
                <select
                  id="sq-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as PlayerStatus)}
                  className="flex h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-att">Attendance (%)</Label>
                <Input
                  id="sq-att"
                  type="number"
                  min={0}
                  max={100}
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                />
              </div>
              <div className="space-y-1.5 sm:col-span-4">
                <Label htmlFor="sq-rating">Eval Score</Label>
                <Input
                  id="sq-rating"
                  type="number"
                  step="0.1"
                  min={4}
                  max={10}
                  value={rating}
                  onChange={(e) => setRating(e.target.value)}
                />
              </div>
            </div>
            {formError && <p className="text-xs font-medium text-red-700">{formError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                {editingPlayer ? "Save changes" : "Add player"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
