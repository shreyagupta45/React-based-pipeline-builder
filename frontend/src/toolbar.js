// toolbar.js

import { DraggableNode } from "./draggableNode";
import "./toolbar.css";

export const PipelineToolbar = () => {
  return (
    <div className="toolbar-container">
      <div className="toolbar-title">
        <h2>Pipeline Builder</h2>
      </div>
      <div className="toolbar-section">
        <div className="toolbar-group">
          <h3>Basic Nodes</h3>
          <div className="toolbar-nodes">
            <DraggableNode type="customInput" label="Input" />
            <DraggableNode type="customOutput" label="Output" />
            <DraggableNode type="text" label="Text" />
          </div>
        </div>
        <div className="toolbar-group">
          <h3>Processing</h3>
          <div className="toolbar-nodes">
            <DraggableNode type="llm" label="LLM" />
            <DraggableNode type="math" label="Math" />
            <DraggableNode type="dataFilter" label="Filter" />
          </div>
        </div>
        <div className="toolbar-group">
          <h3>Advanced</h3>
          <div className="toolbar-nodes">
            <DraggableNode type="controlFlow" label="Control Flow" />
            <DraggableNode type="api" label="API" />
            <DraggableNode type="database" label="Database" />
          </div>
        </div>
      </div>
    </div>
  );
};
