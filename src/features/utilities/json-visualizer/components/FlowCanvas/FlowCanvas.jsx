/**
 * main canvas component for the json visualizer.
 * renders the react flow graph using parsed nodes and edges.
 * registers the custom object card node for custom ui rendering.
 */

import { ReactFlow, Background, Controls } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import ObjectCardNode from "../Nodes/ObjectCardNode";
import { useVisualizerStore } from "@/store/visualizer.store";
import { Button, Tooltip } from "antd";
import styles from "./FlowCanvas.module.scss";
import { Maximize, Minimize } from "lucide-react";

// register custom node types.
// this must be defined outside the component to prevent infinite re-renders!
const nodeTypes = {
  objectCard: ObjectCardNode,
};

// FlowCanvas component
const FlowCanvas = () => {
  const nodes = useVisualizerStore((state) => state.nodes);
  const edges = useVisualizerStore((state) => state.edges);
  const isFullscreen = useVisualizerStore((state) => state.isFullscreen);
  const toggleFullscreen = useVisualizerStore((state) => state.toggleFullscreen);

  return (
    <div className={styles.canvasContainer}>

      <Tooltip title={isFullscreen ? "Exit Full Screen" : "Full Screen"} placement="top">
        <Button
          className={styles.fullscreenBtn}
          onClick={toggleFullscreen}
          icon={
            isFullscreen ? (
              <Minimize size={18} strokeWidth={2} style={{ marginTop: "0.2rem" }} />
            ) : (
              <Maximize size={18} strokeWidth={2} style={{ marginTop: "0.2rem" }} />
            )
          }
        />
      </Tooltip>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.2,
          minZoom: 0.05,
          maxZoom: 1.5
        }}
        minZoom={0.05}
        maxZoom={2}
        proOptions={{ hideAttribution: true }} // hides the small 'react flow' watermark
      >
        {/* visual background pattern for the canvas */}
        <Background color="var(--text-muted)"
          gap={16} size={1}
        />

        {/* interactive UI controls (zoom in, zoom out, fit view, lock) */}
        <Controls
          showInteractive={false}
          style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
        />
      </ReactFlow>
    </div>
  );
};

export default FlowCanvas;