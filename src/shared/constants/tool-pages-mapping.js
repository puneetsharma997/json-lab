/**
 * global configuration object mapping url parameters to their respective react components.
 * utilizes dynamic inline rendering to pass specific tool types (yaml, xml, csv)
 * to shared shell components, promoting high code reusability.
 */

import ConverterPage from "@/features/converters/ConverterPage";
import GeneratorPage from "@/features/generators/GeneratorPage";
import JsonEditorPage from "@/features/json-editor/JsonEditorPage";
// import ComingSoon from "../ui/ComingSoon/ComingSoon";
import JSONPathTesterPage from "@/features/utilities/json-path-tester/JSONPathTesterPage";
import MockDataGeneratorPage from "@/features/utilities/mock-data-generator/MockDataGenerator";
import JSONVisualizerPage from "@/features/utilities/json-visualizer/JSONVisualizerPage";

export const toolPagesMapping = {
  // editor
  "json-editor": JsonEditorPage,

  // converters
  "yaml-converter": () => <ConverterPage type="yaml" />,
  "xml-converter": () => <ConverterPage type="xml" />,
  "csv-converter": () => <ConverterPage type="csv" />,

  // generators
  "typescript-generator": () => <GeneratorPage type="ts" />,
  "zod-generator": () => <GeneratorPage type="zod" />,
  "json-schema-generator": () => <GeneratorPage type="schema" />,

  // utilities
  "json-path-tester": () => <JSONPathTesterPage />,
  "mock-data-generator": () => <MockDataGeneratorPage />,
  "json-visualizer": () => <JSONVisualizerPage />,
};