/**
 * zustand store for managing the state of the mock data generator.
 * acts as a persistent scratchpad for input template, row count, and generated output.
 * handles editor commands and maintains the ui state.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { MOCK_GENERATOR_DEFAULT_JSON } from "@/shared/constants/default-json";

const DEFAULT_JSON = MOCK_GENERATOR_DEFAULT_JSON

export const useMockGeneratorStore = create(
  persist(
    (set) => ({
      jsonInput: "",
      outputJson: "",
      rowCount: 1,
      inputError: null,
      leftEditorCommand: null,
      rightEditorCommand: null,

      // trigger commands for the left editor (format, expand, collapse)
      triggerLeftCommand: (cmd) => set({ leftEditorCommand: { command: cmd, id: Date.now() } }),

      // trigger commands for the right editor (expand, collapse)
      triggerRightCommand: (cmd) => set({ rightEditorCommand: { command: cmd, id: Date.now() } }),

      // update the raw json template input and clear previous syntax errors
      setJsonInput: (value) => set({ jsonInput: value, inputError: null }),

      // set the resulting generated mock data array
      setOutputJson: (value) => set({ outputJson: value }),

      // update the number of records to generate
      setRowCount: (count) => set({ rowCount: count }),

      // track invalid json parsing errors in the template
      setInputError: (error) => set({ inputError: error }),

      // completely wipe out the scratchpad data
      clearAll: () => set({
        jsonInput: "",
        outputJson: "",
        inputError: null,
        rowCount: 1
      }),

      // load default sample template for quick testing
      loadSample: () => set({
        jsonInput: DEFAULT_JSON,
        outputJson: "",
        inputError: null,
        rowCount: 1
      })
    }),
    {
      name: "json-lab-mock-generator-storage",
      // persist only the input template and user preference for row count
      partialize: (state) => ({
        jsonInput: state.jsonInput,
        rowCount: state.rowCount
      }),
    }
  )
);