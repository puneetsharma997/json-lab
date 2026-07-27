/**
 * custom hook to handle json formatting operations for the mock data generator input pane.
 * bridges the mock data generator store with the shared formatters logic.
 */

import { useMockGeneratorStore } from "@/store/mock-generator.store";
import { useFormatters } from "@/shared/hooks/useFormatters";

export const useMockGeneratorFormatters = () => {
  const jsonInput = useMockGeneratorStore((state) => state.jsonInput);
  const setJsonInput = useMockGeneratorStore((state) => state.setJsonInput);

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