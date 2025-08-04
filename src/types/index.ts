import React from 'react';
import { Node, NodeChange, EdgeChange, Connection } from 'reactflow';

// Filter types
export type FilterType = 'all' | 'alerts' | 'misconfigurations';

export interface NodeData {
  id: string;
  label: string;
  type: string;
  alerts: number;
  misconfigs: number;
  collapsed?: boolean;
  hasChildren?: boolean;
  children?: string[];
  activeFilter?: FilterType; // Added for display filtering
}

export interface CustomNodeProps {
  data: NodeData;
}

export interface SeverityLevel {
  level: string;
  color: string;
}

export interface NodeIconConfig {
  iconType: string;
  iconSize: number;
}

export interface GraphNode extends Node {
  data: NodeData & { collapsed: boolean; activeFilter: FilterType };
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
}

export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface MousePosition {
  x: number;
  y: number;
}

export interface NodeTooltipProps {
  node: GraphNode | null;
  position: MousePosition;
}

export interface GraphControlsProps {
  // Add any props if needed in the future - empty for now
}

export interface UseGraphStateReturn {
  nodes: GraphNode[];
  edges: GraphEdge[];
  hoveredNode: GraphNode | null;
  mousePosition: MousePosition;
  setNodes: React.Dispatch<React.SetStateAction<GraphNode[]>>;
  setEdges: React.Dispatch<React.SetStateAction<GraphEdge[]>>;
  layoutedNodes: GraphNode[];
  layoutedEdges: GraphEdge[];
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  onNodeClick: (event: React.MouseEvent, node: GraphNode) => void;
  onNodeMouseEnter: (event: React.MouseEvent, node: GraphNode) => void;
  onNodeMouseLeave: () => void;
  onMouseMove: (event: React.MouseEvent) => void;
  // Filter functionality
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

// Layout utility interfaces
export interface LayoutedElements {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface VisibleElements {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export interface FilterProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}