import { create } from 'zustand';

const DRAFT_KEY = 'fittrack_active_workout_draft';

function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export const useWorkoutStore = create((set) => ({
  draft: loadDraft(),
  saveDraft: (draft) => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    set({ draft });
  },
  clearDraft: () => {
    localStorage.removeItem(DRAFT_KEY);
    set({ draft: null });
  }
}));