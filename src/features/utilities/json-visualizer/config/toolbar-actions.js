import {
  Upload,
  Trash2,
  Network,
  WandSparkles,
} from "lucide-react";

export const toolbarActions = [
  {
    key: "open",
    label: "Open JSON",
    icon: Upload,
    tooltip: "Upload .json File",
  },
  {
    key: "format-group",
    label: "Format",
    icon: WandSparkles,
    isDropdown: true,
    items: [
      { key: "format", label: "Format JSON" },
      { key: "smartFormat", label: "Smart Format (Compact)" },
      { key: "minify", label: "Minify (Remove Whitespace)" },
    ],
  },
  {
    key: "structure-group",
    label: "Structure",
    icon: Network,
    isDropdown: true,
    items: [
      { key: "expand", label: "Expand All Nodes" },
      { key: "collapse", label: "Collapse All Nodes" },
    ],
  },
  {
    key: "clear",
    label: "Clear",
    icon: Trash2,
    danger: true,
    tooltip: "Clear Editor",
  },
];