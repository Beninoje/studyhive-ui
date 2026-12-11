"use client"

import { create } from "zustand"
import {
  blankNotebook,
  SEED_NOTEBOOKS,
  type ChatMessage,
  type Notebook,
  type SourceKind,
} from "@/lib/demo/notebooks"

interface NotebookStore {
  notebooks: Notebook[]
  addNotebook: (input: { title: string; course: string }) => string
  addSource: (notebookId: string, input: { title: string; kind: SourceKind }) => void
  toggleSource: (notebookId: string, sourceId: string) => void
  setAllSources: (notebookId: string, selected: boolean) => void
  pushMessage: (notebookId: string, message: ChatMessage) => void
}

const EXCERPTS: Record<SourceKind, string> = {
  pdf: "A reading you dropped in. Ask about a claim in it and the answer will cite this file.",
  slides: "Slides from class. Definitions and diagrams in here are fair game for the chat.",
  notes: "Your own notes. StudyHive treats them as a source, same as a lecture.",
  audio: "A recording. The overview can fold this in with the written sources.",
  web: "A page you saved. Passages from it can be cited like any other source.",
}

export const useNotebookStore = create<NotebookStore>((set) => ({
  notebooks: SEED_NOTEBOOKS,

  addNotebook: (input) => {
    const notebook = blankNotebook(input)
    set((state) => ({ notebooks: [notebook, ...state.notebooks] }))
    return notebook.id
  },

  addSource: (notebookId, input) => {
    set((state) => ({
      notebooks: state.notebooks.map((notebook) => {
        if (notebook.id !== notebookId) return notebook
        return {
          ...notebook,
          updatedLabel: "Updated just now",
          sources: [
            {
              id: crypto.randomUUID(),
              title: input.title.trim(),
              kind: input.kind,
              detail: "Added just now",
              excerpt: EXCERPTS[input.kind],
              selected: true,
            },
            ...notebook.sources,
          ],
        }
      }),
    }))
  },

  toggleSource: (notebookId, sourceId) => {
    set((state) => ({
      notebooks: state.notebooks.map((notebook) => {
        if (notebook.id !== notebookId) return notebook
        return {
          ...notebook,
          sources: notebook.sources.map((source) =>
            source.id === sourceId ? { ...source, selected: !source.selected } : source,
          ),
        }
      }),
    }))
  },

  setAllSources: (notebookId, selected) => {
    set((state) => ({
      notebooks: state.notebooks.map((notebook) => {
        if (notebook.id !== notebookId) return notebook
        return {
          ...notebook,
          sources: notebook.sources.map((source) => ({ ...source, selected })),
        }
      }),
    }))
  },

  pushMessage: (notebookId, message) => {
    set((state) => ({
      notebooks: state.notebooks.map((notebook) =>
        notebook.id === notebookId
          ? { ...notebook, messages: [...notebook.messages, message] }
          : notebook,
      ),
    }))
  },
}))
