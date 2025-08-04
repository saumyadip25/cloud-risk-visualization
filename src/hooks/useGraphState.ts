import React, { useState, useCallback, useMemo } from "react";
import { useNodesState, useEdgesState, addEdge, Connection } from "reactflow";
import { getLayoutedElements, getVisibleElements } from "../utils/layoutUtils";
import { GraphNode, MousePosition, UseGraphStateReturn, FilterType } from "../types";
import { RawGraphData } from "../data/graphData";

/**
 * Custom hook for managing graph state and interactions
 * Handles node collapse/expand, tooltip management, and layout calculations
 */
export const useGraphState = (graphData: RawGraphData): UseGraphStateReturn => {
  // State for managing collapsed/expanded nodes
  const [collapsedNodes, setCollapsedNodes] = useState(new Set<string>());
  
  // State for filtering
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  // State for tooltip management
  const [hoveredNode, setHoveredNode] = useState<GraphNode | null>(null);
  const [mousePosition, setMousePosition] = useState<MousePosition>({
    x: 0,
    y: 0,
  });

  /**
   * Calculates visible elements based on collapsed state
   * Passes filter information to nodes for display logic
   */
  const getVisibleElementsWithLayout = useCallback(() => {
    // Apply hierarchical layout first
    const layouted = getLayoutedElements(graphData.nodes, graphData.edges);

    // Get visible nodes/edges based on collapsed state (no node filtering)
    const { nodes: visibleNodes, edges: visibleEdges } = getVisibleElements(
      layouted.nodes,
      layouted.edges,
      collapsedNodes
    );

    // Enhance node data with collapse state and filter information
    const enhancedNodes = visibleNodes.map((node) => ({
      ...node,
      data: {
        ...node.data,
        collapsed: collapsedNodes.has(node.id),
        activeFilter, // Pass filter to node for display logic
      },
    }));

    return { nodes: enhancedNodes, edges: visibleEdges };
  }, [graphData.nodes, graphData.edges, collapsedNodes, activeFilter]);

  // Memoized calculation of visible elements based on collapsed state
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(
    () => getVisibleElementsWithLayout(),
    [getVisibleElementsWithLayout]
  );

  // ReactFlow state management for nodes and edges
  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  /**
   * Handles new edge connections (currently not used but required by ReactFlow)
   */
  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  /**
   * Handles node click events for expand/collapse functionality
   * Only nodes with children can be toggled
   */
  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: GraphNode) => {
      if (!node.data.hasChildren) return;

      setCollapsedNodes((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(node.id)) {
          newSet.delete(node.id); // Expand
        } else {
          newSet.add(node.id); // Collapse
        }
        return newSet;
      });
    },
    []
  );

  /**
   * Shows tooltip when hovering over a node
   * Captures mouse position for tooltip positioning
   */
  const onNodeMouseEnter = useCallback(
    (event: React.MouseEvent, node: GraphNode) => {
      setHoveredNode(node);
      setMousePosition({ x: event.clientX, y: event.clientY });
    },
    []
  );

  /**
   * Hides tooltip when leaving a node
   */
  const onNodeMouseLeave = useCallback(() => {
    setHoveredNode(null);
  }, []);

  /**
   * Updates tooltip position as mouse moves
   * Only active when hovering over a node
   */
  const onMouseMove = useCallback(
    (event: React.MouseEvent) => {
      if (hoveredNode) {
        setMousePosition({ x: event.clientX, y: event.clientY });
      }
    },
    [hoveredNode]
  );

  /**
   * Handles filter changes
   */
  const onFilterChange = useCallback((filter: FilterType) => {
    setActiveFilter(filter);
  }, []);

  return {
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
    // Filter functionality
    activeFilter,
    onFilterChange,
  };
};
