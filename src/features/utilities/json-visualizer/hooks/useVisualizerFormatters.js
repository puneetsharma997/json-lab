/**
 * custom hook to handle json formatting operations for the Visualizer input pane.
 * bridges the Visualizer store with the shared formatters logic.
 */

import { useVisualizerStore } from "@/store/visualizer.store";
import { useFormatters } from "@/shared/hooks/useFormatters";

export const useVisualizerFormatters = () => {
  const jsonInput = useVisualizerStore((state) => state.jsonInput);
  const setJsonInput = useVisualizerStore((state) => state.setJsonInput);

  const { format, smartFormat, minify } = useFormatters();

  const handleFormat = () => {
    format(jsonInput, setJsonInput);
  }

  const handleSmartFormat = () => {
    smartFormat(jsonInput, setJsonInput);
  }

  const handleMinify = () => {
    minify(jsonInput, setJsonInput);
  }

  return { handleFormat, handleSmartFormat, handleMinify };
};