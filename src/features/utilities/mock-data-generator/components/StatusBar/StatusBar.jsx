/**
 * wrapper for the generic BaseStatusBar.
 * connects specifically to the Mock Data Generator store.
 */

"use client";

import BaseStatusBar from "@/shared/ui/BaseStatusBar/BaseStatusBar";
import { useMockGeneratorStore } from "@/store/mock-generator.store";

// StatusBar component
const StatusBar = () => {

  const jsonInput = useMockGeneratorStore((state) => state.jsonInput);
  const outputJson = useMockGeneratorStore((state) => state.outputJson);
  const inputError = useMockGeneratorStore((state) => state.inputError);

  return (
    <BaseStatusBar
      leftLabel="JSON"
      rightLabel="JSON"
      leftValue={jsonInput}
      rightValue={outputJson}
      leftError={inputError}
      rightError={null}
    />
  );
};

export default StatusBar;