// baseNode.js
// Base component for all node types to reduce code duplication

import { Handle, Position } from "reactflow";
import "./baseNode.css";

export const BaseNode = ({
  id,
  title,
  children,
  inputHandles = [],
  outputHandles = [],
  className = "",
}) => {
  return (
    <div className={`base-node ${className}`}>
      {/* Input Handles */}
      {inputHandles.map((handle) => (
        <Handle
          key={`${id}-input-${handle.id}`}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={handle.position ? { top: handle.position } : {}}
        />
      ))}

      {/* Node Header */}
      <div className="node-header">
        <span className="node-title">{title}</span>
      </div>

      {/* Node Content */}
      <div className="node-content">{children}</div>

      {/* Output Handles */}
      {outputHandles.map((handle) => (
        <Handle
          key={`${id}-output-${handle.id}`}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={handle.position ? { top: handle.position } : {}}
        />
      ))}
    </div>
  );
};
