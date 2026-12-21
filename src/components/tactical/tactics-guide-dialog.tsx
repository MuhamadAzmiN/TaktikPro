"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface TacticsGuideDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TacticsGuideDialog({ open, onOpenChange }: TacticsGuideDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Panduan Taktik</DialogTitle>
          <DialogDescription>
            Simbol standar papan taktik untuk memudahkan penjelasan ke pemain usia dini.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 text-[13px]">
          <div className="space-y-2.5 border-t border-line pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Warna Tim
            </h3>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="h-3.5 w-3.5 rounded-full bg-[#2563EB]" />
                Tim Kita (Biru)
              </span>
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="h-3.5 w-3.5 rounded-full bg-[#DC2626]" />
                Lawan (Merah)
              </span>
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="h-3.5 w-3.5 rounded-full border-2 border-[#FACC15] bg-[#2563EB]" />
                Pemain Aktif
              </span>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-line pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Arti Garis &amp; Panah
            </h3>
            <ul className="divide-y divide-line">
              <li className="flex items-center gap-3.5 py-2.5">
                <svg width="56" height="14" viewBox="0 0 56 14" aria-hidden="true" className="shrink-0">
                  <rect width="56" height="14" rx="3" fill="#185A34" />
                  <line x1="7" y1="7" x2="41" y2="7" stroke="#FFFFFF" strokeWidth="2.4" />
                  <polygon points="39,3.5 48,7 39,10.5" fill="#FFFFFF" />
                </svg>
                <span className="text-ink-secondary">
                  <strong className="text-ink">Putih penuh:</strong> Umpan bola (passing)
                </span>
              </li>
              <li className="flex items-center gap-3.5 py-2.5">
                <svg width="56" height="14" viewBox="0 0 56 14" aria-hidden="true" className="shrink-0">
                  <rect width="56" height="14" rx="3" fill="#185A34" />
                  <line x1="7" y1="7" x2="41" y2="7" stroke="#FDE047" strokeWidth="2.2" strokeDasharray="5 3.5" />
                  <polygon points="39,3.5 48,7 39,10.5" fill="#FDE047" />
                </svg>
                <span className="text-ink-secondary">
                  <strong className="text-ink">Kuning putus-putus:</strong> Lari tanpa bola
                </span>
              </li>
              <li className="flex items-center gap-3.5 py-2.5">
                <svg width="56" height="14" viewBox="0 0 56 14" aria-hidden="true" className="shrink-0">
                  <rect width="56" height="14" rx="3" fill="#185A34" />
                  <path d="M 7 7 Q 14 2 21 7 T 35 7 T 43 7" fill="none" stroke="#FDBA74" strokeWidth="2.2" />
                  <polygon points="39,3.5 48,7 39,10.5" fill="#FDBA74" />
                </svg>
                <span className="text-ink-secondary">
                  <strong className="text-ink">Oranye bergelombang:</strong> Dribbling
                </span>
              </li>
              <li className="flex items-center gap-3.5 py-2.5">
                <svg width="56" height="14" viewBox="0 0 56 14" aria-hidden="true" className="shrink-0">
                  <rect width="56" height="14" rx="3" fill="#185A34" />
                  <line x1="7" y1="7" x2="41" y2="7" stroke="#F87171" strokeWidth="2.8" />
                  <polygon points="39,3.5 48,7 39,10.5" fill="#F87171" />
                </svg>
                <span className="text-ink-secondary">
                  <strong className="text-ink">Merah tebal:</strong> Tembakan ke gawang
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-2 border-t border-line pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
              Tips Singkat Mengajar SSB
            </h3>
            <ul className="space-y-1.5 text-ink-secondary leading-relaxed">
              <li>1. Aktifkan Mode Belajar saat presentasi di depan pemain agar fokus pada satu kalimat instruksi.</li>
              <li>2. Gunakan kecepatan 0.5x atau mode Per Langkah sambil mengajak anak menjawab siapa yang harus membuka ruang.</li>
              <li>3. Batasi maksimal 2 sampai 3 arahan sebelum langsung dicoba di lapangan.</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
