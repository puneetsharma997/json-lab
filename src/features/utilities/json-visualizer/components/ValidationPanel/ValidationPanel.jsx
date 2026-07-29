/**
 * wrapper for the generic BaseValidationPanel.
* connects specifically to the JSON Visualizer store's left pane (JSON input).
 */

"use client";

import BaseValidationPanel from "@/shared/ui/BaseValidationPanel/BaseValidationPanel";
import { useVisualizerStore } from "@/store/visualizer.store";

// Validation Panel component
const ValidationPanel = () => {

  const jsonInput = useVisualizerStore((state) => state.jsonInput);
  const setJsonInput = useVisualizerStore((state) => state.setJsonInput);
  const triggerLeftCommand = useVisualizerStore((state) => state.triggerLeftCommand);

  return (
    <BaseValidationPanel
      value={jsonInput}
      onRepair={(repairedJson) => setJsonInput(repairedJson)}
      onShowError={(line, column) =>
        triggerLeftCommand({ type: "goTo", line, column })
      }
    />
  );
};

export default ValidationPanel;