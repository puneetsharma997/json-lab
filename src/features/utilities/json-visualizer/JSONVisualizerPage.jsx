/**
 * wrapper page component for the JSON Visualizer utility tool.
 * dynamically sets the page headers, and wraps the json visualizer workspace.
 */

"use client";

import ToolHeader from "@/shared/ui/ToolHeader/ToolHeader";
import VisualizerWorkspace from "./components/VisualizerWorkspace/VisualizerWorkspace";
import styles from "./JSONVisualizerPage.module.scss";
import { useVisualizerStore } from "@/store/visualizer.store";

// JSON Visualizer Page component
const JSONVisualizerPage = () => {

  const isFullscreen = useVisualizerStore((state) => state.isFullscreen);

  return (
    <section className={styles.page}>
      {!isFullscreen && (
        <ToolHeader
          title="JSON Visualizer"
          description="Visualize and navigate complex JSON data structures seamlessly using interactive graph nodes."
          highlight="JSON"
        />
      )}

      <div className={`${styles.workspaceContainer} ${isFullscreen ? styles.workspaceContainerFullscreen : ""}`}>
        <VisualizerWorkspace />
      </div>
    </section>
  );
}

export default JSONVisualizerPage;
