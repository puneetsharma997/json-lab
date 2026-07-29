/**
 * custom react flow node component representing a json object or array.
 * displays a colorful header based on depth, and a table of primitive key-value pairs.
 * includes smart detection for color strings to render a visual swatch.
 */

import { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import { useVisualizerStore } from "@/store/visualizer.store";
import styles from "./ObjectCardNode.module.scss";

// utility to check if a string is a valid hex, rgb, or hsl color
const isColorString = (str) => {
  if (typeof str !== "string") return false;
  const hexRegex = /^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
  const rgbRegex = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i;
  return hexRegex.test(str) || rgbRegex.test(str);
};

// map depths to specific css theme classes for visual hierarchy
const getDepthClass = (depth, childIndex = 0) => {
  if (depth === 0) return styles.themeRoot;
  if (depth === 1) return styles.themeLevel1;

  const childThemes = [styles.themeChild1, styles.themeChild2, styles.themeChild3];
  return childThemes[childIndex % childThemes.length];
};

// Object Card Node component
const ObjectCardNode = ({ data, targetPosition, sourcePosition, id }) => {
  const setSelectedNodeId = useVisualizerStore((state) => state.setSelectedNodeId);
  const selectedNodeId = useVisualizerStore((state) => state.selectedNodeId);

  const isSelected = selectedNodeId === id;
  const depthClass = getDepthClass(data.depth || 0, data.childIndex);

  // handle node click to trigger bidirectional highlighting in the editor
  const handleNodeClick = () => {
    if (id === selectedNodeId) {
      setSelectedNodeId(null);
    }
    else {
      setSelectedNodeId(id);
    }
  };

  return (
    <div
      className={`${styles.cardContainer} ${isSelected ? styles.selected : ""}`}
      onClick={handleNodeClick}
    >
      {/* input handle (left or top) */}
      <Handle
        type="target"
        position={targetPosition || Position.Left}
        className={styles.handle}
        isConnectable={false}
      />

      {/* card header */}
      <div className={`${styles.header} ${depthClass}`}>
        <span className={styles.label}>{data.label}</span>
      </div>

      {/* card body */}
      <div className={styles.body}>
        {data.entries && data.entries.length > 0 ? (
          <table className={styles.dataTable}>
            <tbody>
              {data.entries.map((entry, index) => (
                <tr key={index} className={styles.row}>

                  {/* render Key cell ONLY if the key is not empty */}
                  {entry.key !== "" && (
                    <td className={styles.key}>{entry.key}: </td>
                  )}

                  <td className={styles.value}>
                    {entry.isRef ? (
                      <>
                        <span className={styles.refText}>{entry.value}</span>
                        <Handle
                          type="source"
                          position={Position.Right}
                          id={`${id}_${entry.key}`}
                          className={styles.rowHandle}
                          isConnectable={false}
                        />
                      </>
                    )
                      :
                      (
                        <>
                          {isColorString(entry.value) && (
                            <span
                              className={styles.colorSwatch}
                              style={{ backgroundColor: entry.value }}
                            />
                          )}
                          <span className={styles.valueText}>{String(entry.value)}</span>
                        </>
                      )
                    }
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
          :
          (
            <div className={styles.emptyState}>No values</div>
          )
        }
      </div>

    </div>
  );
};

// wrap in memo to prevent unnecessary re-renders in react flow
export default memo(ObjectCardNode);