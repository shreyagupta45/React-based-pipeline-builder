// databaseNode.js

import { useState } from "react";
import { BaseNode } from "./baseNode";

export const DatabaseNode = ({ id, data }) => {
  const [dbType, setDbType] = useState(data?.dbType || "sql");
  const [query, setQuery] = useState(data?.query || "");

  return (
    <BaseNode
      id={id}
      title="Database"
      className="custom-node"
      inputHandles={[{ id: "input" }]}
      outputHandles={[
        { id: "result", position: "33.33%" },
        { id: "error", position: "66.66%" },
      ]}
    >
      <label>
        Database Type:
        <select value={dbType} onChange={(e) => setDbType(e.target.value)}>
          <option value="sql">SQL</option>
          <option value="nosql">NoSQL</option>
          <option value="graph">Graph</option>
        </select>
      </label>
      <label>
        Query:
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="SELECT * FROM table"
          style={{ minHeight: "50px", fontSize: "10px" }}
        />
      </label>
    </BaseNode>
  );
};
