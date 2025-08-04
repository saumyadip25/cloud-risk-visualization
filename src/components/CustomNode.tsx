import React from 'react';
import { Handle, Position } from "reactflow";
import { AlertTriangle, Wrench } from "lucide-react";
import { getSeverityLevel, getNodeIcon } from "../utils/nodeUtils";
import { CustomNodeProps } from "../types";

/**
 * Custom node component for ReactFlow
 * Displays infrastructure component with security metrics and interactive features
 */
const CustomNode: React.FC<CustomNodeProps> = ({ data }) => {
  const { label, type, alerts, misconfigs, collapsed, hasChildren, activeFilter = 'all' } = data;
  const { color: nodeColor } = getSeverityLevel(alerts);

  // Determine which counts to show based on active filter
  const showAlerts = activeFilter === 'all' || activeFilter === 'alerts';
  const showMisconfigs = activeFilter === 'all' || activeFilter === 'misconfigurations';

  return (
    <div
      className="custom-node"
      style={{
        background: nodeColor,
        border: "2px solid #fff",
        borderRadius: "12px",
        padding: "12px",
        minWidth: "120px",
        textAlign: "center",
        color: "white",
        fontWeight: "bold",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        cursor: hasChildren ? "pointer" : "default",
      }}
    >
      <Handle type="target" position={Position.Top} />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "8px",
        }}
      >
        {getNodeIcon(type)}
        <span style={{ marginLeft: "8px", fontSize: "14px" }}>{label}</span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          fontSize: "12px",
        }}
      >
        {showAlerts && (
          <div style={{ display: "flex", alignItems: "center" }}>
            <AlertTriangle size={14} />
            <span style={{ marginLeft: "4px" }}>{alerts}</span>
          </div>
        )}
        {showMisconfigs && (
          <div style={{ display: "flex", alignItems: "center" }}>
            <Wrench size={14} />
            <span style={{ marginLeft: "4px" }}>{misconfigs}</span>
          </div>
        )}
      </div>
      {hasChildren && (
        <div style={{ fontSize: "10px", marginTop: "4px" }}>
          {collapsed ? "▶" : "▼"}
        </div>
      )}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
};

export default CustomNode;
