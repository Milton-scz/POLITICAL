"use client";

import React, {
  useRef,
  useEffect,
  useMemo,
  forwardRef,
  useImperativeHandle,
  useState,
} from "react";
import dynamic from "next/dynamic";
import { User, GraphData, buildGraphFromUsers } from "./buildGraphFromUsers";

const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), {
  ssr: false,
});

interface Graph2DProps {
  users: User[];
  onNodeClick?: (user: User) => void;
}

const Graph2DComponent = forwardRef<any, Graph2DProps>(
  ({ users, onNodeClick }, ref) => {
    const graphRef = useRef<any>(null);

    // Exponer método centerGraph al padre
    useImperativeHandle(ref, () => ({
      centerGraph: () => {
        graphRef.current?.zoomToFit(400);
      },
    }));

    const data: GraphData = useMemo(() => {
      const usersWithChildren = users.filter((user) => user.totalReferrals > 0);
      return buildGraphFromUsers(usersWithChildren);
    }, [users]);

    const isDark =
      typeof window !== "undefined" && document.body.classList.contains("dark");

    useEffect(() => {
      if (graphRef.current) {
        graphRef.current.zoomToFit(400);
      }
    }, [data]);

    const [graphDimensions, setGraphDimensions] = useState<{
      width: number;
      height: number;
    }>({
      width: 800,
      height: 600,
    });
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const updateDimensions = () => {
        if (containerRef.current) {
          const { offsetWidth, offsetHeight } = containerRef.current;
          setGraphDimensions({
            width: offsetWidth,
            height: offsetHeight,
          });
        }
      };

      updateDimensions();
      window.addEventListener("resize", updateDimensions);
      return () => window.removeEventListener("resize", updateDimensions);
    }, []);

    return (
      <div style={{ width: "100%", height: "100%" }} ref={containerRef}>
        <ForceGraph2D
          width={graphDimensions.width}
          height={graphDimensions.height}
          ref={graphRef}
          graphData={data}
          nodeAutoColorBy="level"
          linkDirectionalParticles={2}
          linkDirectionalParticleSpeed={() => 0.002}
          linkColor={() => (isDark ? "#bbbbbb" : "#555555")}
          nodeLabel={(node: any) =>
            `${node.name}\nRed: ${node.childCount}\nNivel: ${node.level}`
          }
          nodeCanvasObject={(node: any, ctx) => {
            const size = Math.max(6, node.childCount * 3);
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, 2 * Math.PI, false);
            ctx.fillStyle = node.color || (isDark ? "lightblue" : "gray");
            ctx.fill();
          }}
          nodePointerAreaPaint={(node: any, color, ctx) => {
            const size = Math.max(6, node.childCount * 3);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(node.x, node.y, size, 0, Math.PI * 2, true);
            ctx.fill();
          }}
          onNodeClick={(node: any) => {
            if (onNodeClick) {
              const clickedUser = users.find((u) => String(u.id) === node.id);
              if (clickedUser) onNodeClick(clickedUser);
            }
          }}
        />
      </div>
    );
  }
);

Graph2DComponent.displayName = "Graph2DComponent";

export default Graph2DComponent;
