// controlFlowNode.js

import { useState } from "react";
import { BaseNode } from "./baseNode";

export const ControlFlowNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "if");

  return (
    <BaseNode
      id={id}
      title="Control Flow"
      className="custom-node"
      inputHandles={[{ id: "input" }]}
      outputHandles={[
        { id: "true", position: "33.33%" },
        { id: "false", position: "66.66%" },
      ]}
    >
      <label>
        Type:
        <select
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
        >
          <option value="if">If/Else</option>
          <option value="switch">Switch</option>
          <option value="loop">Loop</option>
        </select>
      </label>
    </BaseNode>
  );
};
