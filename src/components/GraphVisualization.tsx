import React, { useEffect } from "react";
import ReactFlow, { NodeTypes } from "reactflow";
import "reactflow/dist/style.css";
import CustomNode from "./CustomNode";
import NodeTooltip from "./NodeTooltip";
import GraphControls from "./GraphControls";
import FilterControls from "./FilterControls";
import { graphData } from "../data/graphData";
import { useGraphState } from "../hooks/useGraphState";

const nodeTypes: NodeTypes = {
  custom: CustomNode,
};

/**
 * Main component for cloud risk visualization
 * Renders an interactive hierarchical graph showing infrastructure components
 * with security alerts and misconfigurations
 */
const GraphVisualization: React.FC = () => {
  // custom hook for all graph state management
  const {
    nodes,
    edges,
    hoveredNode,
    mousePosition,
    setNodes,
    setEdges,
    layoutedNodes,
    layoutedEdges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    onNodeClick,
    onNodeMouseEnter,
    onNodeMouseLeave,
    onMouseMove,
    activeFilter,
    onFilterChange,
  } = useGraphState(graphData);

  // Update ReactFlow when layout changes
  useEffect(() => {
    setNodes(layoutedNodes);
    setEdges(layoutedEdges);
  }, [layoutedNodes, layoutedEdges, setNodes, setEdges]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      {/* Filter Controls positioned at the top */}
      <div
        style={{
          position: "absolute",
          top: "80px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
        }}
      >
        <FilterControls 
          activeFilter={activeFilter} 
          onFilterChange={onFilterChange} 
        />
      </div>

      {/* ReactFlow Graph */}
      <div style={{ width: "100%", height: "100%" }} onMouseMove={onMouseMove}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          onNodeMouseEnter={onNodeMouseEnter}
          onNodeMouseLeave={onNodeMouseLeave}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="top-right"
        >
          <GraphControls />
        </ReactFlow>
      </div>

      {/* Tooltip */}
      <NodeTooltip node={hoveredNode} position={mousePosition} />
    </div>
  );
};

export default GraphVisualization;
