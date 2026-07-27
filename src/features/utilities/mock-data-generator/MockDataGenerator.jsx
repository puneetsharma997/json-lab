/**
 * wrapper page component for the mock data generator utility tool.
 * dynamically sets the page headers, and wraps the data generator workspace.
 */

"use client";

import ToolHeader from "@/shared/ui/ToolHeader/ToolHeader";
import styles from "./MockDataGenerator.module.scss";
import MockGeneratorWorkspace from "./components/MockGeneratorWorkspace/MockGeneratorWorkspace";

// Mock Data Generator component
const MockDataGeneratorPage = () => {

  return (
    <section className={styles.page}>
      <ToolHeader
        title="Mock Data Generator"
        description="Intelligently generate realistic mock json data using smart auto-detection and mustache syntax."
        highlight="Mock"
      />

      <div className={styles.workspaceContainer}>
        <MockGeneratorWorkspace />
      </div>
    </section>
  );
};

export default MockDataGeneratorPage;