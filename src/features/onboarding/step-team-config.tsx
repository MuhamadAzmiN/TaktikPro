"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Trash2 } from "lucide-react";
import { SPORT_FORMATS } from "@/lib/sport-formats";
import { useTaktikStore } from "@/lib/store";
import {
  JERSEY_COLOR_PRESETS,
  SEASONS,
  TEAM_CATEGORIES,
  teamConfigSchema,
} from "@/features/onboarding/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn, getInitials } from "@/lib/utils";

interface StepTeamConfigProps {
  onBack: () => void;
  onNext: () => void;
}

export function StepTeamConfig({ onBack, onNext }: StepTeamConfigProps) {
  const onboarding = useTaktikStore((s) => s.onboarding);
  const updateOnboarding = useTaktikStore((s) => s.updateOnboarding);
  const fileRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const format = SPORT_FORMATS[onboarding.formatId];

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      setErrors((prev) => ({
        ...prev,
        logo: "Logo image must be smaller than 1.5 MB.",
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateOnboarding({ logoDataUrl: String(reader.result) });
      setErrors((prev) => {
        const next = { ...prev };
        delete next.logo;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleContinue = () => {
    const parsed = teamConfigSchema.safeParse({
      teamName: onboarding.teamName,
      category: onboarding.category,
      location: onboarding.location,
      season: onboarding.season,
      defaultFormation: onboarding.defaultFormation,
    });
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    onNext();
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-brand">
          Step 3 of 6
        </p>
        <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink">
          Configure your team identity
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary">
          These details appear in your sidebar selector, match sheets, and tactical
          boards for <span className="font-medium text-ink">{format.name}</span>.
        </p>
      </div>

      {/* Live Club Badge & Kit Preview */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-surface-subtle p-4">
        <div className="flex items-center gap-3.5">
          {onboarding.logoDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={onboarding.logoDataUrl}
              alt="Team logo preview"
              className="h-14 w-14 rounded-lg border border-line object-cover bg-white"
            />
          ) : (
            <div
              className="flex h-14 w-14 items-center justify-center rounded-lg font-display text-lg font-bold text-white shadow-xs border border-black/10"
              style={{
                backgroundColor: onboarding.primaryColor,
                color: onboarding.primaryColor === "#F1F5F9" ? "#111827" : "#FFFFFF",
              }}
            >
              {getInitials(onboarding.teamName || "TP")}
            </div>
          )}
          <div>
            <p className="font-display text-base font-bold text-ink">
              {onboarding.teamName.trim() || "Your Club Name"}
            </p>
            <p className="text-xs text-ink-secondary">
              {format.shortName} · {onboarding.defaultFormation} · {onboarding.season}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleLogoChange}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileRef.current?.click()}
          >
            <ImagePlus className="h-3.5 w-3.5" />
            {onboarding.logoDataUrl ? "Change logo" : "Upload logo"}
          </Button>
          {onboarding.logoDataUrl && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Remove logo"
              onClick={() => updateOnboarding({ logoDataUrl: undefined })}
            >
              <Trash2 className="h-3.5 w-3.5 text-red-600" />
            </Button>
          )}
        </div>
      </div>
      {errors.logo && <p className="text-xs text-red-600 -mt-3">{errors.logo}</p>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="team-name">Team name</Label>
          <Input
            id="team-name"
            placeholder="e.g. Garuda Putra FC"
            value={onboarding.teamName}
            onChange={(e) => {
              updateOnboarding({ teamName: e.target.value });
              setErrors((prev) => ({ ...prev, teamName: "" }));
            }}
          />
          {errors.teamName && (
            <p className="text-xs text-red-600">{errors.teamName}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="team-category">Team category</Label>
          <select
            id="team-category"
            value={onboarding.category}
            onChange={(e) => updateOnboarding({ category: e.target.value })}
            className="flex h-10 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/15"
          >
            {TEAM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="team-season">Season</Label>
          <select
            id="team-season"
            value={onboarding.season}
            onChange={(e) => updateOnboarding({ season: e.target.value })}
            className="flex h-10 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/15"
          >
            {SEASONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="team-location">Location / City</Label>
          <Input
            id="team-location"
            placeholder="e.g. Bandung, ID"
            value={onboarding.location}
            onChange={(e) => {
              updateOnboarding({ location: e.target.value });
              setErrors((prev) => ({ ...prev, location: "" }));
            }}
          />
          {errors.location && (
            <p className="text-xs text-red-600">{errors.location}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="team-formation">Default formation</Label>
          <select
            id="team-formation"
            value={onboarding.defaultFormation}
            onChange={(e) =>
              updateOnboarding({ defaultFormation: e.target.value })
            }
            className="flex h-10 w-full rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink focus-visible:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/15"
          >
            {format.formations.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Jersey Colors */}
      <div className="grid gap-5 border-t border-line pt-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Primary jersey color</Label>
          <div className="flex flex-wrap gap-2">
            {JERSEY_COLOR_PRESETS.map((preset) => {
              const active = onboarding.primaryColor === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  title={preset.label}
                  aria-label={`Primary color ${preset.label}`}
                  onClick={() => updateOnboarding({ primaryColor: preset.value })}
                  className={cn(
                    "h-7 w-7 rounded-full border transition-transform cursor-pointer",
                    active
                      ? "scale-110 ring-2 ring-brand ring-offset-2 border-black/20"
                      : "border-black/15 hover:scale-105"
                  )}
                  style={{ backgroundColor: preset.value }}
                />
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <Label>Secondary / away color</Label>
          <div className="flex flex-wrap gap-2">
            {JERSEY_COLOR_PRESETS.map((preset) => {
              const active = onboarding.secondaryColor === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  title={preset.label}
                  aria-label={`Secondary color ${preset.label}`}
                  onClick={() =>
                    updateOnboarding({ secondaryColor: preset.value })
                  }
                  className={cn(
                    "h-7 w-7 rounded-full border transition-transform cursor-pointer",
                    active
                      ? "scale-110 ring-2 ring-brand ring-offset-2 border-black/20"
                      : "border-black/15 hover:scale-105"
                  )}
                  style={{ backgroundColor: preset.value }}
                />
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-5">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button variant="primary" onClick={handleContinue}>
          Continue
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
