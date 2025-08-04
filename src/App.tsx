import React from 'react';
import GraphVisualization from './components/GraphVisualization';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="App">
      <header style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        right: 0, 
        zIndex: 5, 
        background: 'rgba(255,255,255,0.95)', 
        padding: '12px 1rem 8px 1rem',
        textAlign: 'center',
        borderBottom: '1px solid #ddd'
      }}>
        <h1 style={{ margin: '0 0 4px 0', fontSize: '1.5rem' }}>Interactive Cloud Risk Visualization</h1>
        <p style={{ margin: '0', fontSize: '0.9rem', color: '#666' }}>
          Use filters above to view All, Alerts, or Misconfigurations • Click nodes to collapse/expand
        </p>
      </header>
      <GraphVisualization />
    </div>
  );
};

export default App;
