// dataFilterNode.js

import { useState } from "react";
import { BaseNode } from "./baseNode";

export const DataFilterNode = ({ id, data }) => {
  const [filterType, setFilterType] = useState(data?.filterType || "equals");
  const [filterValue, setFilterValue] = useState(data?.filterValue || "");

  return (
    <BaseNode
      id={id}
      title="Data Filter"
      className="custom-node"
      inputHandles={[{ id: "data" }]}
      outputHandles={[{ id: "filtered" }]}
    >
      <label>
        Filter Type:
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="equals">Equals</option>
          <option value="contains">Contains</option>
          <option value="greater">Greater Than</option>
          <option value="less">Less Than</option>
        </select>
      </label>
      <label>
        Value:
        <input
          type="text"
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
          placeholder="filter value"
        />
      </label>
    </BaseNode>
  );
};
