//реалізуйте в ньому Zustand-стор з наступними функціями:
//draft: об’єкт, що містить тимчасові дані форми нотатки (title, content, tag).
//setDraft(note): функція для оновлення полів чернетки.
//clearDraft(): функція для очищення чернетки до початкового стану. У якості початкового стану використовуйте наступний об’єкт

import { create } from "zustand";
import { NewNote } from "@/types/note";
import { persist } from "zustand/middleware";

const initialDraft: NewNote = {
  title: "",
  content: "",
  tag: "Todo",
};

type NoteDraftStore = {
  draft: NewNote;
  setDraft: (note: NewNote) => void;
  clearDraft: () => void;
};

export const useNoteDraftStore = create<NoteDraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note: NewNote) => {
        set({ draft: note });
      },
      clearDraft: () => {
        set({ draft: initialDraft });
      },
    }),
    {
      name: "note-storage",
      partialize: (state) => ({ draft: state.draft }),
    },
  ),
);
