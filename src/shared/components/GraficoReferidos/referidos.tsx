"use client";

import React, { useRef, useEffect } from "react";
import dynamic from "next/dynamic";

// Importa ForceGraph 2D
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
});

type Node = { id: string; group: number; level: number; childCount: number };
type Link = { source: string; target: string };
type GraphData = { nodes: Node[]; links: Link[] };

// Definición de jerarquía con número de hijos
const hierarchy: Record<string, number> = {
  A: 20, // Nodo raíz "A" tendrá 10 hijos
  "A-0": 15,
  "A-1": 3,
  "A-2": 8,
  "A-0-0": 4,
  "A-0-1": 2,
  "A-2-5": 6,
};

// Generador de grafo jerárquico
function buildGraph(
  rootId: string,
  group: number,
  level: number,
  hierarchy: Record<string, number>
): GraphData {
  const numChildren = hierarchy[rootId] || 0;
  const nodes: Node[] = [{ id: rootId, group, level, childCount: numChildren }];
  const links: Link[] = [];

  for (let i = 0; i < numChildren; i++) {
    const childId = `${rootId}-${i}`;
    nodes.push({
      id: childId,
      group: group + 1,
      level: level + 1,
      childCount: hierarchy[childId] || 0,
    });
    links.push({ source: rootId, target: childId });

    // Expansión recursiva si el hijo también tiene hijos definidos
    const childGraph = buildGraph(childId, group + 1, level + 1, hierarchy);
    nodes.push(...childGraph.nodes);
    links.push(...childGraph.links);
  }

  return { nodes, links };
}

const Graph2DComponent: React.FC = () => {
  const graphRef = useRef<any>(null);

  // Generar grafo desde "A"
  const data: GraphData = buildGraph("A", 1, 0, hierarchy);

  useEffect(() => {
    if (graphRef.current) {
      graphRef.current.zoomToFit(400);
    }
  }, []);

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <ForceGraph2D
        ref={graphRef}
        graphData={data}
        nodeAutoColorBy="group"
        linkDirectionalParticles={2}
        linkDirectionalParticleSpeed={() => 0.002}
        nodeLabel={(node: any) =>
          `Nodo: ${node.id}\nHijos: ${node.childCount}\nNivel: ${node.level}`
        }
        // 🔥 Tamaño del nodo depende del número de hijos
        nodeCanvasObject={(node: any, ctx) => {
          const size = Math.max(4, node.childCount * 2); // más hijos → más grande
          ctx.beginPath();
          ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
          ctx.fillStyle = node.color || "gray";
          ctx.fill();
        }}
      />
    </div>
  );
};

export default Graph2DComponent;
