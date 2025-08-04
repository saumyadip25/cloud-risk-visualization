import React from 'react';
import { AlertTriangle, Wrench } from 'lucide-react';
import { getTypeDescription, getSeverityLevel, getNodeIcon } from '../utils/nodeUtils';
import { NodeTooltipProps } from '../types';

/**
 * Tooltip component that displays detailed information about a node
 * Shows node type, alerts, misconfigurations, and interaction hints
 */
const NodeTooltip: React.FC<NodeTooltipProps> = ({ node, position }) => {
  if (!node) return null;

  const { activeFilter = 'all' } = node.data;
  const severity = getSeverityLevel(node.data.alerts);
  
  // Determine which information to show based on active filter
  const showAlerts = activeFilter === 'all' || activeFilter === 'alerts';
  const showMisconfigs = activeFilter === 'all' || activeFilter === 'misconfigurations';

  return (
    <div
      style={{
        position: "absolute",
        left: position.x + 10,
        top: position.y - 10,
        background: "white",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        zIndex: 1000,
        minWidth: "200px",
        fontSize: "14px",
      }}
    >
      <div style={{ 
        fontWeight: "bold", 
        marginBottom: "8px", 
        display: "flex", 
        alignItems: "center" 
      }}>
        {getNodeIcon(node.data.type)}
        <span style={{ marginLeft: "8px" }}>{node.data.label}</span>
      </div>
      
      <div style={{ marginBottom: "6px", color: "#666" }}>
        {getTypeDescription(node.data.type)}
      </div>
      
      <div style={{ marginBottom: "8px" }}>
        {showAlerts && (
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            marginBottom: showMisconfigs ? "4px" : "0" 
          }}>
            <AlertTriangle size={14} color={severity.color} />
            <span style={{ marginLeft: "6px" }}>
              <strong>{node.data.alerts}</strong> Alerts
            </span>
            <span style={{ 
              marginLeft: "8px", 
              padding: "2px 6px", 
              borderRadius: "4px", 
              fontSize: "12px",
              backgroundColor: severity.color,
              color: "white"
            }}>
              {severity.level}
            </span>
          </div>
        )}
        
        {showMisconfigs && (
          <div style={{ display: "flex", alignItems: "center" }}>
            <Wrench size={14} color="#6b7280" />
            <span style={{ marginLeft: "6px" }}>
              <strong>{node.data.misconfigs}</strong> Misconfigurations
            </span>
          </div>
        )}
      </div>
      
      {node.data.children && node.data.children.length > 0 && (
        <div style={{ 
          fontSize: "12px", 
          color: "#666", 
          borderTop: "1px solid #eee", 
          paddingTop: "6px" 
        }}>
          Click to {node.data.collapsed ? "expand" : "collapse"} ({node.data.children.length} children)
        </div>
      )}
    </div>
  );
};

export default NodeTooltip;