/**
 * wrapper for the generic BaseValidationPanel.
* connects specifically to the Mock Data Generator store's left pane (JSON input).
 */

"use client";

import BaseValidationPanel from "@/shared/ui/BaseValidationPanel/BaseValidationPanel";
import { useMockGeneratorStore } from "@/store/mock-generator.store";

// Validation Panel component
const ValidationPanel = () => {

  const jsonInput = useMockGeneratorStore((state) => state.jsonInput);
  const setJsonInput = useMockGeneratorStore((state) => state.setJsonInput);
  const triggerLeftCommand = useMockGeneratorStore((state) => state.triggerLeftCommand);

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