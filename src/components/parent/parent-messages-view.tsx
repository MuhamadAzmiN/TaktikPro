"use client";

import { useState } from "react";
import { CheckCheck, Send } from "lucide-react";
import { useParentStore } from "@/lib/parent-store";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ParentMessagesView() {
  const { t } = useLanguage();
  const messages = useParentStore((s) => s.messages);
  const markMessageRead = useParentStore((s) => s.markMessageRead);
  const markAllMessagesRead = useParentStore((s) => s.markAllMessagesRead);
  const sendMessage = useParentStore((s) => s.sendMessage);

  const [selectedId, setSelectedId] = useState(messages[0]?.id ?? "");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  const activeMessage =
    messages.find((m) => m.id === selectedId) ?? messages[0] ?? null;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    markMessageRead(id);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    sendMessage(subject || "Question for coach", body);
    setSubject("");
    setBody("");
  };

  return (
    <div className="mx-auto max-w-[1220px] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold text-ink">
            {t("Pesan & Pengumuman", "Messages & Announcements")}
          </h1>
          <p className="text-sm text-ink-secondary">
            {t(
              "Komunikasi langsung dengan Pelatih Kepala Andi Pratama dan administrasi klub.",
              "Direct communication with Head Coach Andi Pratama and club administration."
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={markAllMessagesRead}
          className="gap-1.5"
        >
          <CheckCheck className="h-4 w-4" aria-hidden="true" />
          {t("Tandai semua dibaca", "Mark all read")}
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* Thread list */}
        <aside className="overflow-hidden rounded-xl border border-line bg-surface lg:col-span-5">
          <div className="border-b border-line px-4 py-3 text-xs font-semibold text-ink">
            {t("Kotak Masuk", "Inbox")} ({messages.length})
          </div>
          <ul className="divide-y divide-line">
            {messages.map((msg) => {
              const selected = activeMessage?.id === msg.id;
              return (
                <li key={msg.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(msg.id)}
                    className={cn(
                      "block w-full px-4 py-3.5 text-left transition-colors hover:bg-surface-hover",
                      selected ? "bg-surface-subtle" : "bg-surface"
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-2 text-xs font-semibold text-ink">
                        {msg.unread && (
                          <span
                            className="h-2 w-2 shrink-0 rounded-full bg-ink"
                            aria-label="Unread"
                          />
                        )}
                        <span className="truncate">{msg.subject}</span>
                      </span>
                      <span className="shrink-0 text-[11px] text-ink-muted">
                        {msg.time}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-ink-secondary">
                      {msg.body}
                    </p>
                    <p className="mt-1.5 text-[11px] text-ink-muted">
                      {msg.sender} · {msg.type}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Reader + Composer */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {activeMessage && (
            <section className="rounded-xl border border-line bg-surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div>
                  <span className="rounded-full border border-line bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary">
                    {activeMessage.type}
                  </span>
                  <h2 className="mt-2 font-display text-base font-bold text-ink">
                    {activeMessage.subject}
                  </h2>
                </div>
                <span className="text-xs text-ink-muted">{activeMessage.time}</span>
              </div>
              <p className="mt-3 text-xs font-medium text-ink">
                From: {activeMessage.sender}{" "}
                <span className="font-normal text-ink-muted">
                  ({activeMessage.senderRole})
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {activeMessage.body}
              </p>
            </section>
          )}

          <section className="rounded-xl border border-line bg-surface p-5">
            <h2 className="font-display text-sm font-bold text-ink">
              {t("Kirim Pesan ke Pelatih", "Send Message to Coach")}
            </h2>
            <form onSubmit={handleSend} className="mt-3 space-y-3">
              <div className="space-y-1">
                <Label htmlFor="msg-subject">{t("Subjek", "Subject")}</Label>
                <Input
                  id="msg-subject"
                  placeholder={t("mis. Info penjemputan laga Sabtu", "e.g. Pickup arrangement for Saturday match")}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="msg-body">{t("Pesan", "Message")}</Label>
                <textarea
                  id="msg-body"
                  required
                  rows={3}
                  placeholder={t("Tulis pesan untuk Coach Andi atau admin klub...", "Write your note for Coach Andi or club admin...")}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full rounded-lg border border-line bg-surface p-3 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
                />
              </div>
              <div className="flex justify-end">
                <Button type="submit" size="sm" className="gap-1.5">
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("Kirim Pesan", "Send Message")}
                </Button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
