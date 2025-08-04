/**
 * Utility functions for node data processing and type information
 */

import React from 'react';
import {
  Cloud,
  Server,
  Database,
  Settings,
} from "lucide-react";
import { SeverityLevel, NodeIconConfig } from '../types';

type IconType = 'cloud' | 'server' | 'settings' | 'database';

/**
 * Returns human-readable description for different node types
 */
export const getTypeDescription = (type: string): string => {
  const typeDescriptions: Record<string, string> = {
    root: 'Infrastructure Overview',
    cloud: 'Multi-cloud Infrastructure',
    aws: 'Amazon Web Services',
    gcp: 'Google Cloud Platform',
    saas: 'Software as a Service',
    office365: 'Microsoft Office 365',
    salesforce: 'Salesforce Platform',
    service: 'Cloud Service',
  };
  
  return typeDescriptions[type] || 'Cloud Resource';
};

/**
 * Determines severity level and color based on alert count
 */
export const getSeverityLevel = (alerts: number): SeverityLevel => {
  if (alerts > 150) return { level: 'Critical', color: '#ef4444' };
  if (alerts > 50) return { level: 'High', color: '#f97316' };
  if (alerts > 20) return { level: 'Medium', color: '#eab308' };
  return { level: 'Low', color: '#10b981' };
};

/**
 * Gets appropriate icon component name for different node types
 */
export const getNodeIconType = (type: string): IconType => {
  const iconMap: Record<string, IconType> = {
    root: 'server',
    cloud: 'cloud',
    aws: 'server',
    gcp: 'server',
    saas: 'settings',
    office365: 'settings',
    salesforce: 'settings',
    service: 'database',
  };
  
  return iconMap[type] || 'server';
};

/**
 * Returns icon component configuration for different node types
 */
export const getNodeIconConfig = (type: string): NodeIconConfig => {
  const iconType = getNodeIconType(type);
  const iconSize = type === "root" ? 24 : 20;
  
  return { iconType, iconSize };
};

/**
 * Returns the appropriate React icon component based on node type
 */
export const getNodeIcon = (type: string): React.ReactElement => {
  const { iconType, iconSize } = getNodeIconConfig(type);
  
  const iconComponents: Record<IconType, React.ComponentType<{ size: number }>> = {
    cloud: Cloud,
    server: Server,
    settings: Settings,
    database: Database,
  };
  
  const IconComponent = iconComponents[iconType as IconType] || Server;
  return React.createElement(IconComponent, { size: iconSize });
};