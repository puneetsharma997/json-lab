/**
 * custom hook to manage file export and clipboard operations for mock data generator.
 * acts as a bridge between the mock data generator store and the shared exporters logic.
 */

import { useApp } from "@/shared/hooks/useApp";
import { useMockGeneratorStore } from "@/store//mock-generator.store";
import { useExporters } from "@/shared/hooks/useExporters";

export const useMockGeneratorExporters = () => {
  const { message } = useApp();

  const jsonInput = useMockGeneratorStore((state) => state.jsonInput);
  const outputJson = useMockGeneratorStore((state) => state.outputJson);

  const { handleDownload, handleCopy } = useExporters();

  // left pane, download json input
  const handleLeftDownloadJson = () => {
    handleDownload(jsonInput, "mock-generator-input.json", "application/json");
  };

  // right pane, download json input
  const handleRightDownloadJson = () => {
    if (outputJson === "[]") {
      return message.warning("JSON output is empty!");
    }
    handleDownload(outputJson, "mock-generator-output.json", "application/json");
  };

  // right pane, copy to clipboard
  const handleCopyOutput = () => {
    if (outputJson === "[]") {
      return message.warning("JSON output is empty!");
    }
    handleCopy(outputJson, "Result copied to clipboard!");
  };

  return { handleLeftDownloadJson, handleRightDownloadJson, handleCopyOutput };
};