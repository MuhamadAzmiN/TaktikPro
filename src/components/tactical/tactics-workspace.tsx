"use client";

import { useMemo, useState } from "react";
import { BookOpen, Plus } from "lucide-react";
import { TACTICS_TEMPLATES } from "@/data/mock/tactics-templates";
import { useTacticsLibraryStore } from "@/lib/tactics-store";
import { TacticsTemplateLibrary } from "@/components/tactical/tactics-template-library";
import { TacticsViewer } from "@/components/tactical/tactics-viewer";
import { CustomTacticsEditor } from "@/components/tactical/custom-tactics-editor";
import { MyTacticsCollection } from "@/components/tactical/my-tactics-collection";
import { TacticsGuideDialog } from "@/components/tactical/tactics-guide-dialog";
import {
  customTacticToTemplate,
  templateToCustomDraft,
  type SavedCustomTactic,
  type TacticTemplate,
} from "@/components/tactical/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type WorkspaceTab = "templates" | "editor" | "collection";

interface ViewerSession {
  template: TacticTemplate;
  sourceTab: WorkspaceTab;
  initialLearningMode: boolean;
  initialAutoPlay: boolean;
  sourceCustom?: SavedCustomTactic;
}

export function TacticsWorkspace() {
  const customTactics = useTacticsLibraryStore((s) => s.customTactics);
  const bookmarkedIds = useTacticsLibraryStore((s) => s.bookmarkedTemplateIds);
  const saveCustomTactic = useTacticsLibraryStore((s) => s.saveCustomTactic);
  const deleteCustomTactic = useTacticsLibraryStore((s) => s.deleteCustomTactic);
  const duplicateCustomTactic = useTacticsLibraryStore((s) => s.duplicateCustomTactic);
  const toggleBookmarkTemplate = useTacticsLibraryStore((s) => s.toggleBookmarkTemplate);

  const [activeTab, setActiveTab] = useState<WorkspaceTab>("templates");
  const [viewerSession, setViewerSession] = useState<ViewerSession | null>(null);
  const [editingDraft, setEditingDraft] = useState<SavedCustomTactic | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  const bookmarkedTemplates = useMemo(
    () => TACTICS_TEMPLATES.filter((t) => bookmarkedIds.includes(t.id)),
    [bookmarkedIds]
  );

  const handleOpenTemplate = (template: TacticTemplate) => {
    setViewerSession({
      template,
      sourceTab: activeTab,
      initialLearningMode: false,
      initialAutoPlay: false,
    });
  };

  const handleOpenCustomPreview = (
    tactic: SavedCustomTactic,
    sourceTab: WorkspaceTab,
    autoPlay = false,
    learningMode = false
  ) => {
    setViewerSession({
      template: customTacticToTemplate(tactic),
      sourceTab,
      initialLearningMode: learningMode,
      initialAutoPlay: autoPlay,
      sourceCustom: tactic,
    });
  };

  const handleStartNewTactic = () => {
    setViewerSession(null);
    setEditingDraft(null);
    setActiveTab("editor");
  };

  const handleEditFromViewer = () => {
    if (!viewerSession) return;
    if (viewerSession.sourceCustom) {
      setEditingDraft(viewerSession.sourceCustom);
    } else {
      setEditingDraft(templateToCustomDraft(viewerSession.template));
    }
    setViewerSession(null);
    setActiveTab("editor");
  };

  const tabs: { id: WorkspaceTab; label: string; count?: number }[] = [
    { id: "templates", label: "Template Taktik", count: TACTICS_TEMPLATES.length },
    { id: "editor", label: "Buat Taktik" },
    {
      id: "collection",
      label: "Koleksi Saya",
      count: customTactics.length + bookmarkedTemplates.length,
    },
  ];

  return (
    <div className="mx-auto max-w-[1380px] space-y-6 pb-10">
      {/* Editorial Page Header */}
      {!viewerSession && (
        <div className="space-y-5">
          <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-[28px] font-bold tracking-tight text-ink sm:text-[34px] sm:leading-none">
                Taktik
              </h1>
              <p className="mt-2 text-sm text-ink-secondary">
                Pelajari, ajarkan, dan kembangkan strategi permainan tim.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="default"
                className="h-10 border-line bg-surface"
                onClick={() => setGuideOpen(true)}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Panduan Taktik</span>
              </Button>
              <Button
                type="button"
                variant="primary"
                size="default"
                className="h-10"
                onClick={handleStartNewTactic}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Buat Taktik</span>
              </Button>
            </div>
          </header>

          {/* Hairline Workspace Tabs */}
          <nav
            aria-label="Navigasi halaman taktik"
            className="soft-scroll flex items-center gap-6 overflow-x-auto border-b border-line"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative inline-flex h-11 shrink-0 items-center gap-2 text-[13.5px] transition-colors whitespace-nowrap",
                    active
                      ? "font-semibold text-ink"
                      : "font-medium text-ink-muted hover:text-ink"
                  )}
                >
                  <span>{tab.label}</span>
                  {typeof tab.count === "number" && (
                    <span className="text-[11px] font-normal text-ink-muted tabular-nums">
                      {tab.count}
                    </span>
                  )}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}

      {/* Active View */}
      {viewerSession ? (
        <TacticsViewer
          key={`${viewerSession.template.id}-${viewerSession.initialAutoPlay}-${viewerSession.initialLearningMode}`}
          template={viewerSession.template}
          isBookmarked={
            !viewerSession.sourceCustom &&
            bookmarkedIds.includes(viewerSession.template.id)
          }
          onToggleBookmark={
            viewerSession.sourceCustom
              ? undefined
              : () => toggleBookmarkTemplate(viewerSession.template.id)
          }
          onBack={() => {
            setActiveTab(viewerSession.sourceTab);
            setViewerSession(null);
          }}
          onEditCopy={handleEditFromViewer}
          backLabel={
            viewerSession.sourceTab === "editor"
              ? "Editor"
              : viewerSession.sourceTab === "collection"
                ? "Koleksi"
                : "Template"
          }
          initialLearningMode={viewerSession.initialLearningMode}
          initialAutoPlay={viewerSession.initialAutoPlay}
        />
      ) : activeTab === "templates" ? (
        <TacticsTemplateLibrary
          templates={TACTICS_TEMPLATES}
          bookmarkedIds={bookmarkedIds}
          onSelectTemplate={handleOpenTemplate}
          onToggleBookmark={toggleBookmarkTemplate}
        />
      ) : activeTab === "editor" ? (
        <CustomTacticsEditor
          key={editingDraft?.id ?? "new-draft"}
          initialTactic={editingDraft}
          onSave={(tactic) => saveCustomTactic(tactic)}
          onPreview={(tactic, autoPlay, learningMode) => {
            setEditingDraft(tactic);
            handleOpenCustomPreview(tactic, "editor", autoPlay, learningMode);
          }}
        />
      ) : (
        <MyTacticsCollection
          customTactics={customTactics}
          bookmarkedTemplates={bookmarkedTemplates}
          onPlayCustom={(t) => handleOpenCustomPreview(t, "collection", false, false)}
          onEditCustom={(t) => {
            setEditingDraft(t);
            setActiveTab("editor");
          }}
          onDuplicateCustom={(id) => duplicateCustomTactic(id)}
          onDeleteCustom={(id) => deleteCustomTactic(id)}
          onSelectTemplate={handleOpenTemplate}
          onRemoveBookmark={toggleBookmarkTemplate}
          onCreateNew={handleStartNewTactic}
        />
      )}

      <TacticsGuideDialog open={guideOpen} onOpenChange={setGuideOpen} />
    </div>
  );
}
