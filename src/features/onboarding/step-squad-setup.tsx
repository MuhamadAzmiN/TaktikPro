"use client";

import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Pencil,
  Plus,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { DEMO_SQUAD_BY_FORMAT } from "@/data/mock";
import { useTaktikStore } from "@/lib/store";
import { AVATAR_COLORS, playerFormSchema } from "@/features/onboarding/constants";
import type { PlayerStatus, PreferredFoot, SquadPlayer } from "@/types";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface StepSquadSetupProps {
  onBack: () => void;
  onNext: () => void;
}

const FOOT_OPTIONS: PreferredFoot[] = ["Right", "Left", "Both"];
const STATUS_OPTIONS: PlayerStatus[] = [
  "Fit",
  "Doubtful",
  "Injured",
  "Suspended",
  "Rest",
];

export function StepSquadSetup({ onBack, onNext }: StepSquadSetupProps) {
  const formatId = useTaktikStore((s) => s.onboarding.formatId);
  const players = useTaktikStore((s) => s.onboarding.players);
  const addPlayer = useTaktikStore((s) => s.addOnboardingPlayer);
  const updatePlayer = useTaktikStore((s) => s.updateOnboardingPlayer);
  const removePlayer = useTaktikStore((s) => s.removeOnboardingPlayer);
  const updateOnboarding = useTaktikStore((s) => s.updateOnboarding);

  const format = SPORT_FORMATS[formatId];
  const fileRef = useRef<HTMLInputElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("10");
  const [position, setPosition] = useState(format.positions[0] ?? "CM");
  const [age, setAge] = useState("22");
  const [foot, setFoot] = useState<PreferredFoot>("Right");
  const [status, setStatus] = useState<PlayerStatus>("Fit");
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(undefined);
  const [formError, setFormError] = useState<string | null>(null);

  const resetForm = () => {
    setEditingId(null);
    setName("");
    const nextNum =
      players.length > 0
        ? Math.min(99, Math.max(...players.map((p) => p.number)) + 1)
        : 1;
    setNumber(String(nextNum));
    setPosition(format.positions[0] ?? "CM");
    setAge("22");
    setFoot("Right");
    setStatus("Fit");
    setPhotoDataUrl(undefined);
    setFormError(null);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_200_000) {
      setFormError("Player photo must be under 1.2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhotoDataUrl(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmitPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = playerFormSchema.safeParse({
      name,
      number,
      position,
      age,
      foot,
      status,
    });
    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message ?? "Check player details.");
      return;
    }
    const duplicateNumber = players.some(
      (p) => p.number === parsed.data.number && p.id !== editingId
    );
    if (duplicateNumber) {
      setFormError(`Jersey #${parsed.data.number} is already assigned.`);
      return;
    }

    if (editingId) {
      updatePlayer(editingId, {
        ...parsed.data,
        photoDataUrl,
      });
    } else {
      const newPlayer: SquadPlayer = {
        id: `pl-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        name: parsed.data.name,
        number: parsed.data.number,
        position: parsed.data.position,
        age: parsed.data.age,
        foot: parsed.data.foot,
        status: parsed.data.status,
        attendance: 100,
        rating: 7.0,
        photoDataUrl,
        avatarBg: AVATAR_COLORS[players.length % AVATAR_COLORS.length],
        appearances: 0,
        goals: 0,
        assists: 0,
      };
      addPlayer(newPlayer);
    }

    resetForm();
  };

  const handleEdit = (player: SquadPlayer) => {
    setEditingId(player.id);
    setName(player.name);
    setNumber(String(player.number));
    setPosition(player.position);
    setAge(String(player.age));
    setFoot(player.foot);
    setStatus(player.status);
    setPhotoDataUrl(player.photoDataUrl);
    setFormError(null);
  };

  const handleLoadSampleSquad = () => {
    const sample = DEMO_SQUAD_BY_FORMAT[formatId].map((p, idx) => ({
      id: `sample-${formatId}-${idx}`,
      name: p.name,
      number: p.number,
      position: p.position,
      age: p.age,
      foot: p.foot,
      status: p.status,
      attendance: p.attendance,
      rating: p.rating,
      avatarBg: p.avatarBg,
      appearances: p.appearances,
      goals: p.goals,
      assists: p.assists,
    }));
    updateOnboarding({ players: sample });
    setFormError(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Step 5 of 6
          </p>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
            Build your initial squad
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            Add players manually with positions tailored to{" "}
            <span className="font-medium text-ink">{format.name}</span>, load a
            sample roster, or skip and do this later.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={handleLoadSampleSquad}
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          Load sample squad
        </Button>
      </div>

      {/* Add / Edit player form */}
      <form
        onSubmit={handleSubmitPlayer}
        className="rounded-xl border border-line bg-surface-subtle p-4 space-y-4"
      >
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            {editingId ? "Edit player" : "Add player manually"}
          </p>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary hover:text-ink cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
              Cancel edit
            </button>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-12">
          <div className="space-y-1 sm:col-span-5">
            <Label htmlFor="pl-name" className="text-xs">
              Full name
            </Label>
            <Input
              id="pl-name"
              placeholder="e.g. Ilham Ramadhan"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-surface h-9 text-sm"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="pl-number" className="text-xs">
              Jersey #
            </Label>
            <Input
              id="pl-number"
              type="number"
              min={1}
              max={99}
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="bg-surface h-9 text-sm tabular-nums"
            />
          </div>

          <div className="space-y-1 sm:col-span-3">
            <Label htmlFor="pl-position" className="text-xs">
              Position
            </Label>
            <select
              id="pl-position"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="flex h-9 w-full rounded-md border border-line bg-surface px-2.5 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
            >
              {format.positions.map((pos) => (
                <option key={pos} value={pos}>
                  {pos}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1 sm:col-span-2">
            <Label htmlFor="pl-age" className="text-xs">
              Age
            </Label>
            <Input
              id="pl-age"
              type="number"
              min={6}
              max={60}
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="bg-surface h-9 text-sm tabular-nums"
            />
          </div>

          <div className="space-y-1 sm:col-span-3">
            <Label htmlFor="pl-foot" className="text-xs">
              Preferred foot
            </Label>
            <select
              id="pl-foot"
              value={foot}
              onChange={(e) => setFoot(e.target.value as PreferredFoot)}
              className="flex h-9 w-full rounded-md border border-line bg-surface px-2.5 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
            >
              {FOOT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1 sm:col-span-3">
            <Label htmlFor="pl-status" className="text-xs">
              Status
            </Label>
            <select
              id="pl-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PlayerStatus)}
              className="flex h-9 w-full rounded-md border border-line bg-surface px-2.5 text-sm text-ink focus-visible:border-brand focus-visible:outline-none"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-2 sm:col-span-6">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-9 bg-surface"
              onClick={() => fileRef.current?.click()}
            >
              <ImagePlus className="h-3.5 w-3.5" />
              {photoDataUrl ? "Photo added" : "Upload photo"}
            </Button>
            <Button type="submit" size="sm" className="h-9 flex-1 sm:flex-none">
              <Plus className="h-3.5 w-3.5" />
              {editingId ? "Save changes" : "Add player"}
            </Button>
          </div>
        </div>

        {formError && <p className="text-xs font-medium text-red-600">{formError}</p>}
      </form>

      {/* Player Table */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <p className="text-xs font-semibold text-ink">
            Squad List ({players.length} {players.length === 1 ? "player" : "players"})
          </p>
          <span className="text-[11px] text-ink-muted">
            Recommended min: {format.playersOnField} players
          </span>
        </div>

        {players.length === 0 ? (
          <div className="px-4 py-8 text-center">
            <p className="text-sm font-medium text-ink">No players added yet</p>
            <p className="mt-1 text-xs text-ink-secondary">
              Add your first player above, click &ldquo;Load sample squad&rdquo;, or
              skip this step.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-line bg-surface-subtle text-[10px] font-semibold uppercase tracking-wider text-ink-secondary">
                <tr>
                  <th className="px-4 py-2">Player</th>
                  <th className="px-2 py-2 text-center">#</th>
                  <th className="px-2 py-2">Pos</th>
                  <th className="px-2 py-2">Age</th>
                  <th className="px-2 py-2">Foot</th>
                  <th className="px-2 py-2">Status</th>
                  <th className="px-4 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {players.map((player) => (
                  <tr key={player.id} className="hover:bg-surface-subtle/60">
                    <td className="px-4 py-2">
                      <div className="flex items-center gap-2.5">
                        {player.photoDataUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={player.photoDataUrl}
                            alt={player.name}
                            className="h-7 w-7 rounded-full object-cover ring-1 ring-black/10"
                          />
                        ) : (
                          <Avatar
                            name={player.name}
                            bgColor={player.avatarBg}
                            size="sm"
                          />
                        )}
                        <span className="font-medium text-ink whitespace-nowrap">
                          {player.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-2 py-2 text-center font-medium text-ink-secondary tabular-nums">
                      {player.number}
                    </td>
                    <td className="px-2 py-2">
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-ink">
                        {player.position}
                      </span>
                    </td>
                    <td className="px-2 py-2 text-ink-secondary tabular-nums">
                      {player.age}
                    </td>
                    <td className="px-2 py-2 text-ink-secondary">{player.foot}</td>
                    <td className="px-2 py-2">
                      <Badge
                        variant={
                          player.status === "Fit"
                            ? "brand"
                            : player.status === "Doubtful"
                            ? "warning"
                            : player.status === "Injured" || player.status === "Suspended"
                            ? "danger"
                            : "neutral"
                        }
                        className="px-2 py-0 text-[10px]"
                      >
                        {player.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-2 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleEdit(player)}
                          aria-label={`Edit ${player.name}`}
                          className="rounded p-1 text-ink-secondary hover:bg-slate-100 hover:text-ink cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removePlayer(player.id)}
                          aria-label={`Remove ${player.name}`}
                          className="rounded p-1 text-ink-secondary hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={onNext}>
            Skip this step
          </Button>
          <Button variant="primary" onClick={onNext}>
            Review &amp; finish
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
