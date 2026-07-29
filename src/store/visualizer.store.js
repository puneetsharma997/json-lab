/**
 * zustand store for the json visualizer feature.
 * manages the raw json input, react flow nodes/edges, layout direction, and selection state.
 * uses persist middleware to save only the raw input and preferences.
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { VISUALIZER_DEFAULT_JSON } from "@/shared/constants/default-json";

const DEFAULT_JSON = VISUALIZER_DEFAULT_JSON

export const useVisualizerStore = create(
  persist(
    (set) => ({
      jsonInput: "",
      direction: "LR", // 'LR' for left-to-right, 'TB' for top-to-bottom

      // dynamic derived states (not persisted)
      nodes: [],
      edges: [],
      selectedNodeId: null, // tracks which node is clicked on the canvas
      inputError: null, // validation error for the left editor
      isFullscreen: false,  // track full screen state
      leftEditorCommand: null,

      // state update actions
      setJsonInput: (input) => set({ jsonInput: input }),
      setNodes: (nodes) => set({ nodes }),
      setEdges: (edges) => set({ edges }),
      setDirection: (direction) => set({ direction }),
      setSelectedNodeId: (id) => set({ selectedNodeId: id }),
      setInputError: (error) => set({ inputError: error }),
      toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),

      // trigger commands for the left editor (format, expand, collapse)
      triggerLeftCommand: (cmd) => set({ leftEditorCommand: { command: cmd, id: Date.now() } }),

      // completely wipe out the workspace
      clearAll: () => set({
        jsonInput: "",
        nodes: [],
        edges: [],
        selectedNodeId: null,
        inputError: null,
      }),

      // load default sample template for quick testing
      loadSample: () => set({
        jsonInput: DEFAULT_JSON,
        nodes: [],
        edges: [],
        selectedNodeId: null,
        inputError: null,
      })
    }),
    {
      name: "visualizer-storage",
      partialize: (state) => ({
        jsonInput: state.jsonInput,
        direction: state.direction,
      }),
    }
  )
);