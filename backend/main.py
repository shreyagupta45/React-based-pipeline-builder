from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict
from collections import defaultdict, deque

app = FastAPI()

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

def is_dag(nodes: List[Dict], edges: List[Dict]) -> bool:
    """
    Check if the given nodes and edges form a Directed Acyclic Graph (DAG).
    
    Uses Kahn's algorithm (topological sort with in-degree):
    - If we can process all edges without revisiting a node, it's a DAG
    - If we can't process all edges, there's a cycle
    """
    if not edges:
        # No edges means it's a DAG
        return True
    
    # Build adjacency list and in-degree count
    graph = defaultdict(list)
    in_degree = defaultdict(int)
    
    # Initialize all nodes
    all_nodes = set(node['id'] for node in nodes)
    for node_id in all_nodes:
        in_degree[node_id] = 0
    
    # Build the graph
    for edge in edges:
        source = edge['source']
        target = edge['target']
        graph[source].append(target)
        in_degree[target] += 1
    
    # Kahn's algorithm for topological sort
    queue = deque([node for node in all_nodes if in_degree[node] == 0])
    processed = 0
    
    while queue:
        node = queue.popleft()
        processed += 1
        
        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
    
    # If we processed all nodes, it's a DAG
    return processed == len(all_nodes)

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: dict):
    """
    Parse a pipeline and return statistics.
    
    Expected input format:
    {
        "nodes": [{"id": "node-1", ...}, ...],
        "edges": [{"source": "node-1", "target": "node-2"}, ...]
    }
    
    Returns:
    {
        "num_nodes": int,
        "num_edges": int,
        "is_dag": bool
    }
    """
    nodes = pipeline.get('nodes', [])
    edges = pipeline.get('edges', [])
    
    num_nodes = len(nodes)
    num_edges = len(edges)
    dag_check = is_dag(nodes, edges)
    
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': dag_check
    }

