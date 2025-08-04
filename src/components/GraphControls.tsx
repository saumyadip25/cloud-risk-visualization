import React from 'react';
import { MiniMap, Controls, Background, Node, BackgroundVariant } from 'reactflow';
import { GraphControlsProps } from '../types';

/**
 * Graph controls and background components for ReactFlow
 * Provides minimap, zoom/pan controls, and background pattern
 */
const GraphControls: React.FC<GraphControlsProps> = () => {
  return (
    <>
      {/* Miniature overview of the entire graph */}
      <MiniMap 
        nodeStrokeColor={() => '#fff'}
        nodeColor={(n: Node) => n.data?.color || '#10b981'}
        nodeBorderRadius={2}
      />
      
      {/* Zoom and pan controls */}
      <Controls />
      
      {/* Dotted background pattern */}
      <Background variant={BackgroundVariant.Dots} gap={12} size={1} />
    </>
  );
};

export default GraphControls;