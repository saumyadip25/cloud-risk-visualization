import {
  NodeData,
  GraphNode,
  GraphEdge,
  LayoutedElements,
  VisibleElements,
  FilterType,
} from "../types";

/**
 * Creates a hierarchical layout for nodes based on their relationships
 * Uses a level-based approach where each level represents a depth in the tree
 */
export const getLayoutedElements = (
  nodes: NodeData[],
  edges: Omit<GraphEdge, "id">[]
): LayoutedElements => {
  const layouted: LayoutedElements = { nodes: [], edges: [] };

  // Build hierarchical levels based on parent-child relationships
  const levels: Record<number, string[]> = {};
  const processed = new Set<string>();

  // Step 1: Find the root node (node with no incoming edges)
  const rootNode = nodes.find(
    (node) => !edges.some((edge) => edge.target === node.id)
  );
  if (rootNode) {
    levels[0] = [rootNode.id];
    processed.add(rootNode.id);
  }

  // Step 2: Build subsequent levels by traversing edges
  let currentLevel = 0;
  while (processed.size < nodes.length && currentLevel < 10) {
    // Safety limit
    const nextLevel: string[] = [];

    if (levels[currentLevel]) {
      // For each node in current level, find its children
      levels[currentLevel].forEach((nodeId) => {
        edges.forEach((edge) => {
          if (edge.source === nodeId && !processed.has(edge.target)) {
            nextLevel.push(edge.target);
            processed.add(edge.target);
          }
        });
      });
    }

    if (nextLevel.length > 0) {
      levels[currentLevel + 1] = nextLevel;
    }
    currentLevel++;
  }

  // Step 3: Position nodes based on their level and index within level
  layouted.nodes = nodes.map((node) => {
    const level =
      Number(
        Object.keys(levels).find((l) => levels[Number(l)].includes(node.id))
      ) || 0;
    const indexInLevel = levels[level] ? levels[level].indexOf(node.id) : 0;
    const nodesInLevel = levels[level] ? levels[level].length : 1;

    // Calculate horizontal position (centered around 0)
    const horizontalSpacing = 200;
    const x = (indexInLevel - (nodesInLevel - 1) / 2) * horizontalSpacing;

    // Calculate vertical position
    const verticalSpacing = 150;
    const y = level * verticalSpacing;

    return {
      ...node,
      position: { x, y },
      type: "custom",
      data: {
        ...node,
        hasChildren: node.children && node.children.length > 0,
        collapsed: false,
        activeFilter: 'all' as FilterType, // Default filter
      },
    };
  });

  // Step 4: Format edges with unique IDs
  layouted.edges = edges.map((edge) => ({
    ...edge,
    id: `${edge.source}-${edge.target}`,
  }));

  return layouted;
};

/**
 * Filters visible nodes and edges based on collapsed state
 * Recursively hides children of collapsed nodes
 */
export const getVisibleElements = (
  allNodes: GraphNode[],
  allEdges: GraphEdge[],
  collapsedNodes: Set<string>
): VisibleElements => {
  let visibleNodes = [...allNodes];
  let visibleEdges = [...allEdges];

  // For each collapsed node, hide its descendants
  collapsedNodes.forEach((collapsedNodeId) => {
    const collapsedNode = allNodes.find((n) => n.id === collapsedNodeId);

    if (collapsedNode && collapsedNode.data.children) {
      // Collect all descendants recursively
      const toRemove = new Set<string>();
      const queue = [...collapsedNode.data.children];

      // Breadth-first traversal to find all descendants
      while (queue.length > 0) {
        const nodeId = queue.shift()!;
        toRemove.add(nodeId);

        const node = allNodes.find((n) => n.id === nodeId);
        if (node && node.data.children) {
          // Add children to queue for further processing
          node.data.children.forEach((childId: string) => {
            if (!toRemove.has(childId)) {
              queue.push(childId);
            }
          });
        }
      }

      // Filter out hidden nodes and their edges
      visibleNodes = visibleNodes.filter((node) => !toRemove.has(node.id));
      visibleEdges = visibleEdges.filter(
        (edge) => !toRemove.has(edge.target) && !toRemove.has(edge.source)
      );
    }
  });

  return { nodes: visibleNodes, edges: visibleEdges };
};
