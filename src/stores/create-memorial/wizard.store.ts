import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  WizardFormData,
  WizardStep,
  WIZARD_STEPS,
} from "@/interfaces/create-memorial/wizard.interface";

// ─── State ────────────────────────────────────────────────────────────────────

interface WizardState {
  currentStep: WizardStep;
  currentStepIndex: number;
  formData: Partial<WizardFormData>;
  lastSavedAt: string | null;
  isDirty: boolean;
  hasDraft: boolean;
}

// ─── Actions ──────────────────────────────────────────────────────────────────

interface WizardActions {
  goToStep: (step: WizardStep) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateFormData: <K extends keyof WizardFormData>(
    step: K,
    data: Partial<WizardFormData[K]>
  ) => void;
  markSaved: () => void;
  resetWizard: () => void;
  clearDraft: () => void;
}

type WizardStore = WizardState & WizardActions;

// ─── Initial State ────────────────────────────────────────────────────────────

const initialFormData: Partial<WizardFormData> = {
  lifeDates: {
    isDateOfBirthUnknown: false,
    isDateOfDeathUnknown: false,
  },
  subscription: { plan: "basic" },
  privacy: { privacy: "public" },
  theme: { themeId: "", animated: true },
};

const initialState: WizardState = {
  currentStep: "personal-details",
  currentStepIndex: 0,
  formData: initialFormData,
  lastSavedAt: null,
  isDirty: false,
  hasDraft: false,
};

// ─── Store ────────────────────────────────────────────────────────────────────

export const useWizardStore = create<WizardStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      goToStep: (step) => {
        const index = WIZARD_STEPS.indexOf(step);
        set({ currentStep: step, currentStepIndex: index });
      },

      nextStep: () => {
        const { currentStepIndex } = get();
        const nextIndex = Math.min(currentStepIndex + 1, WIZARD_STEPS.length - 1);
        set({
          currentStep: WIZARD_STEPS[nextIndex],
          currentStepIndex: nextIndex,
        });
      },

      prevStep: () => {
        const { currentStepIndex } = get();
        const prevIndex = Math.max(currentStepIndex - 1, 0);
        set({
          currentStep: WIZARD_STEPS[prevIndex],
          currentStepIndex: prevIndex,
        });
      },

      updateFormData: (step, data) => {
        set((state) => ({
          formData: {
            ...state.formData,
            [step]: {
              ...(state.formData[step] ?? {}),
              ...data,
            },
          },
          isDirty: true,
          hasDraft: true,
        }));
      },

      markSaved: () => {
        set({ isDirty: false, lastSavedAt: new Date().toISOString() });
      },

      resetWizard: () => {
        set(initialState);
      },

      clearDraft: () => {
        set({ ...initialState, hasDraft: false });
      },
    }),
    {
      name: "tribute-memorial-wizard",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentStep: state.currentStep,
        currentStepIndex: state.currentStepIndex,
        formData: state.formData,
        lastSavedAt: state.lastSavedAt,
        hasDraft: state.hasDraft,
      }),
    }
  )
);
