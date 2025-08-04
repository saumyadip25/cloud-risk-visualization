# Interactive Cloud Risk Visualization

A React-based graph visualization tool that displays cloud infrastructure hierarchy with security alerts and misconfigurations. Built with ReactFlow, TypeScript, and modern React practices.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation & Running

1. **Clone or extract the project**
   ```bash
   cd cloud-risk-visualization
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Run type checking**
   ```bash
   npm run type-check
   ```

6. **Run linting**
   ```bash
   npm run lint
   ```

## 🎯 Key Features

### Collapsibility
The graph supports interactive collapse/expand functionality for hierarchical nodes:

**How it works:**
- **Click Detection**: Only nodes with children can be collapsed/expanded
- **State Management**: Uses a `Set<string>` to track collapsed node IDs in `useGraphState` hook
- **Visual Feedback**: Collapsed nodes show ▶, expanded nodes show ▼
- **Recursive Hiding**: When a node is collapsed, ALL its descendants (children, grandchildren, etc.) are hidden
- **Layout Preservation**: The hierarchical layout is maintained during collapse/expand operations

**Implementation:**
```typescript
// State tracking
const [collapsedNodes, setCollapsedNodes] = useState(new Set<string>());

// Click handler toggles collapse state
const onNodeClick = (node) => {
  setCollapsedNodes(prev => {
    const newSet = new Set(prev);
    if (newSet.has(node.id)) {
      newSet.delete(node.id); // Expand
    } else {
      newSet.add(node.id);    // Collapse
    }
    return newSet;
  });
};

// Filtering logic in getVisibleElements()
// Recursively removes descendants of collapsed nodes from the visible graph
```

### Filtering
The application provides three filter modes that control **what information is displayed** on nodes:

**Filter Options:**
- **All**: Shows both alerts (🔺) and misconfigurations (⚙️) counts
- **Alerts**: Shows only alert counts and icons  
- **Misconfigurations**: Shows only misconfiguration counts and icons

**How it works:**
- **Display-Only Filtering**: All nodes remain visible; only the displayed information changes
- **State Management**: Filter state is managed in `useGraphState` hook and passed to all nodes
- **Conditional Rendering**: Nodes conditionally render alerts/misconfigs based on active filter
- **Consistent UI**: Both node display and tooltips respect the active filter

**Implementation:**
```typescript
// Filter state
const [activeFilter, setActiveFilter] = useState<FilterType>('all');

// Conditional display logic in CustomNode
const showAlerts = activeFilter === 'all' || activeFilter === 'alerts';
const showMisconfigs = activeFilter === 'all' || activeFilter === 'misconfigurations';

// Render only relevant information
{showAlerts && <AlertDisplay />}
{showMisconfigs && <MisconfigDisplay />}
```

## 🏗️ Architecture

- **React 18** with TypeScript for type safety
- **ReactFlow** for graph visualization and interactions
- **Custom Hooks** (`useGraphState`) for centralized state management
- **Utility Functions** for layout calculations and filtering logic
- **Modular Components** for maintainable code structure

## 🎨 UI Components

- **FilterControls**: Top-level filter buttons
- **CustomNode**: Interactive graph nodes with conditional display
- **NodeTooltip**: Hover tooltips with detailed information
- **GraphControls**: Zoom, pan, and minimap controls

The implementation ensures smooth user experience with real-time updates, proper TypeScript typing, and clean separation of concerns.