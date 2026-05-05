// mathNode.js

import { useState } from "react";
import { BaseNode } from "./baseNode";

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || "add");

  return (
    <BaseNode
      id={id}
      title="Math"
      className="custom-node"
      inputHandles={[
        { id: "x", position: "33.33%" },
        { id: "y", position: "66.66%" },
      ]}
      outputHandles={[{ id: "result" }]}
    >
      <label>
        Operation:
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (-)</option>
          <option value="multiply">Multiply (*)</option>
          <option value="divide">Divide (/)</option>
        </select>
      </label>
    </BaseNode>
  );
};
