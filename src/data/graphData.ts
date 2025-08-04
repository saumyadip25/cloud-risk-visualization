import { NodeData, GraphEdge } from '../types';

export interface RawGraphData {
  nodes: NodeData[];
  edges: Omit<GraphEdge, 'id'>[];
}

export const graphData: RawGraphData = {
  nodes: [
    {
      id: "root",
      label: "Infrastructure",
      type: "root",
      alerts: 376,
      misconfigs: 23,
      children: ["cloud", "saas"]
    },
    {
      id: "cloud",
      label: "Cloud",
      type: "cloud",
      alerts: 236,
      misconfigs: 16,
      children: ["aws1", "aws2", "gcp"]
    },
    {
      id: "saas",
      label: "SaaS",
      type: "saas",
      alerts: 140,
      misconfigs: 7,
      children: ["office365", "salesforce"]
    },
    {
      id: "aws1",
      label: "AWS Production",
      type: "aws",
      alerts: 84,
      misconfigs: 3,
      children: ["s3", "ec2"]
    },
    {
      id: "aws2",
      label: "AWS Development",
      type: "aws",
      alerts: 124,
      misconfigs: 4,
      children: ["rds", "lambda"]
    },
    {
      id: "gcp",
      label: "Google Cloud",
      type: "gcp",
      alerts: 28,
      misconfigs: 9,
      children: ["gcs", "compute"]
    },
    {
      id: "office365",
      label: "Office 365",
      type: "office365",
      alerts: 76,
      misconfigs: 4,
      children: ["exchange", "sharepoint"]
    },
    {
      id: "salesforce",
      label: "Salesforce",
      type: "salesforce",
      alerts: 64,
      misconfigs: 3,
      children: ["sales_cloud", "service_cloud"]
    },
    {
      id: "s3",
      label: "S3 Buckets",
      type: "service",
      alerts: 45,
      misconfigs: 2
    },
    {
      id: "ec2",
      label: "EC2 Instances",
      type: "service",
      alerts: 39,
      misconfigs: 1
    },
    {
      id: "rds",
      label: "RDS Databases",
      type: "service",
      alerts: 68,
      misconfigs: 1
    },
    {
      id: "lambda",
      label: "Lambda Functions",
      type: "service",
      alerts: 56,
      misconfigs: 3
    },
    {
      id: "gcs",
      label: "Cloud Storage",
      type: "service",
      alerts: 15,
      misconfigs: 5
    },
    {
      id: "compute",
      label: "Compute Engine",
      type: "service",
      alerts: 13,
      misconfigs: 4
    },
    {
      id: "exchange",
      label: "Exchange Online",
      type: "service",
      alerts: 42,
      misconfigs: 2
    },
    {
      id: "sharepoint",
      label: "SharePoint",
      type: "service",
      alerts: 34,
      misconfigs: 2
    },
    {
      id: "sales_cloud",
      label: "Sales Cloud",
      type: "service",
      alerts: 32,
      misconfigs: 1
    },
    {
      id: "service_cloud",
      label: "Service Cloud",
      type: "service",
      alerts: 32,
      misconfigs: 2
    }
  ],
  edges: [
    { source: "root", target: "cloud" },
    { source: "root", target: "saas" },
    { source: "cloud", target: "aws1" },
    { source: "cloud", target: "aws2" },
    { source: "cloud", target: "gcp" },
    { source: "saas", target: "office365" },
    { source: "saas", target: "salesforce" },
    { source: "aws1", target: "s3" },
    { source: "aws1", target: "ec2" },
    { source: "aws2", target: "rds" },
    { source: "aws2", target: "lambda" },
    { source: "gcp", target: "gcs" },
    { source: "gcp", target: "compute" },
    { source: "office365", target: "exchange" },
    { source: "office365", target: "sharepoint" },
    { source: "salesforce", target: "sales_cloud" },
    { source: "salesforce", target: "service_cloud" }
  ]
};