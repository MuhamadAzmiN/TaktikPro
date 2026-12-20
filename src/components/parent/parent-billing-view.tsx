"use client";

import { useState } from "react";
import { Check, FileText } from "lucide-react";
import { type ParentInvoice } from "@/data/mock/parent-portal";
import { useParentStore } from "@/lib/parent-store";
import { useLanguage } from "@/lib/i18n";
import { formatIdr, getActiveChild } from "@/components/parent/parent-helpers";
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

export function ParentBillingView() {
  const { t } = useLanguage();
  const activeChildId = useParentStore((s) => s.activeChildId);
  const invoices = useParentStore((s) => s.invoices);
  const submitPayment = useParentStore((s) => s.submitPayment);

  const [selectedInvoice, setSelectedInvoice] = useState<ParentInvoice | null>(null);
  const [method, setMethod] = useState("Bank Transfer");
  const [refNumber, setRefNumber] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const child = getActiveChild(activeChildId);
  const totalUnpaid = invoices
    .filter((i) => i.status === "Unpaid")
    .reduce((sum, i) => sum + i.amountIdr, 0);
  const totalPending = invoices
    .filter((i) => i.status === "Pending Verification")
    .reduce((sum, i) => sum + i.amountIdr, 0);
  const totalPaid = invoices
    .filter((i) => i.status === "Paid")
    .reduce((sum, i) => sum + i.amountIdr, 0);

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoice) return;
    submitPayment(selectedInvoice.id, method, refNumber);
    setToast(`Payment confirmation submitted for ${selectedInvoice.childName}.`);
    setTimeout(() => setToast(null), 2600);
    setSelectedInvoice(null);
    setRefNumber("");
  };

  return (
    <div className="mx-auto max-w-[1160px] space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold text-ink">
            {t("Iuran & Dokumen", "Fees & Documents")}
          </h1>
          <p className="text-sm text-ink-secondary">
            {t(
              `Kelola iuran bulanan untuk semua anak terhubung dan cek dokumen ${child.name}.`,
              `Manage monthly academy dues across all linked children and review documents for ${child.name}.`
            )}
          </p>
        </div>
        {toast && (
          <div
            role="status"
            className="tp-popover-in inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-medium text-brand-fg"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            {toast}
          </div>
        )}
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-1 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Belum Dibayar", "Unpaid Dues")}</p>
          <p className="mt-1 font-display text-xl font-bold text-ink tabular-nums">
            {formatIdr(totalUnpaid)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Menunggu Verifikasi", "Pending Verification")}</p>
          <p className="mt-1 font-display text-xl font-bold text-ink tabular-nums">
            {formatIdr(totalPending)}
          </p>
        </div>
        <div className="p-4">
          <p className="text-xs font-medium text-ink-muted">{t("Sudah Dibayar", "Paid (Season)")}</p>
          <p className="mt-1 font-display text-xl font-bold text-ink tabular-nums">
            {formatIdr(totalPaid)}
          </p>
        </div>
      </div>

      {/* Invoices Table */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-bold text-ink">
            {t("Tagihan (Semua Anak Terhubung)", "Invoices (All Linked Children)")}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-line bg-surface-subtle text-[11px] font-semibold tracking-wide text-ink-muted uppercase">
              <tr>
                <th className="px-5 py-3">{t("Anak", "Child")}</th>
                <th className="px-4 py-3">{t("Iuran", "Fee")}</th>
                <th className="px-4 py-3">{t("Jatuh Tempo", "Due")}</th>
                <th className="px-4 py-3 text-right">{t("Jumlah", "Amount")}</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-5 py-3 text-right">{t("Aksi", "Action")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-surface-hover">
                  <td className="whitespace-nowrap px-5 py-3.5 font-semibold text-ink">
                    {inv.childName}
                  </td>
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-ink">{inv.title}</p>
                    <p className="text-[11px] text-ink-muted">
                      {inv.period}
                      {inv.paymentRef ? ` · Ref ${inv.paymentRef}` : ""}
                    </p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-ink-secondary tabular-nums">
                    {inv.dueDate}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right font-semibold text-ink tabular-nums">
                    {formatIdr(inv.amountIdr)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <span
                      className={cn(
                        "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                        inv.status === "Paid"
                          ? "border-brand bg-brand text-brand-fg"
                          : inv.status === "Unpaid"
                          ? "border-line-strong bg-surface text-ink"
                          : "border-dashed border-line-strong bg-surface-subtle text-ink-secondary"
                      )}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right">
                    {inv.status === "Unpaid" ? (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedInvoice(inv)}
                      >
                        {t("Konfirmasi Bayar", "Confirm Paid")}
                      </Button>
                    ) : (
                      <span className="text-[11px] text-ink-muted">
                        {inv.paidAt ?? "Recorded"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Documents Checklist */}
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <h2 className="font-display text-base font-bold text-ink">
            {t("Dokumen", "Documents")} · {child.name}
          </h2>
        </div>
        <ul className="divide-y divide-line">
          {child.documents.map((doc) => (
            <li
              key={doc.id}
              className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-ink">{doc.title}</p>
                  <p className="text-xs text-ink-muted">
                    Updated: {doc.updatedAt}
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                  doc.status === "Verified"
                    ? "border-brand bg-brand text-brand-fg"
                    : "border-line-strong bg-surface-subtle text-ink"
                )}
              >
                {doc.status}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Confirm Payment Modal */}
      <Dialog
        open={Boolean(selectedInvoice)}
        onOpenChange={(open) => !open && setSelectedInvoice(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Payment</DialogTitle>
            <DialogDescription>
              {selectedInvoice?.title} ({selectedInvoice?.period}) for{" "}
              {selectedInvoice?.childName} ·{" "}
              {selectedInvoice ? formatIdr(selectedInvoice.amountIdr) : ""}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleConfirmPayment} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="pay-method">Payment Method</Label>
              <select
                id="pay-method"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="flex h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink focus:border-ink focus:outline-none"
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="QRIS">QRIS</option>
                <option value="Cash at Clubhouse">Cash at Clubhouse</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="pay-ref">Transfer Reference (optional)</Label>
              <Input
                id="pay-ref"
                placeholder="e.g. TRF-250710-1234"
                value={refNumber}
                onChange={(e) => setRefNumber(e.target.value)}
              />
            </div>

            <p className="text-xs text-ink-muted">
              Club treasurer will verify this submission and update the status to Paid. (Demo data only.)
            </p>

            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedInvoice(null)}
              >
                Cancel
              </Button>
              <Button type="submit">Submit Confirmation</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
