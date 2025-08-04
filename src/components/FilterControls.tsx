import React from 'react';
import { AlertTriangle, Wrench } from 'lucide-react';
import { FilterProps, FilterType } from '../types';

/**
 * Filter controls component for switching between All, Alerts, and Misconfigurations view
 * Based on the assignment requirements showing filtering at the top of the visualization
 */
const FilterControls: React.FC<FilterProps> = ({ activeFilter, onFilterChange }) => {
  const filters: { id: FilterType; label: string; icon?: React.ReactElement }[] = [
    { id: 'all', label: 'All' },
    { id: 'alerts', label: 'Alerts', icon: <AlertTriangle size={16} /> },
    { id: 'misconfigurations', label: 'Misconfigurations', icon: <Wrench size={16} /> },
  ];

  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
        padding: '16px',
        background: 'rgba(255, 255, 255, 0.95)',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        marginBottom: '16px',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          fontSize: '14px',
          fontWeight: '600',
          color: '#374151',
          marginRight: '8px',
        }}
      >
        Filter:
      </span>
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '8px 16px',
            border: activeFilter === filter.id ? '2px solid #3b82f6' : '2px solid #e5e7eb',
            borderRadius: '6px',
            background: activeFilter === filter.id ? '#eff6ff' : '#ffffff',
            color: activeFilter === filter.id ? '#1d4ed8' : '#6b7280',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: activeFilter === filter.id ? '600' : '500',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={(e) => {
            if (activeFilter !== filter.id) {
              e.currentTarget.style.borderColor = '#9ca3af';
              e.currentTarget.style.background = '#f9fafb';
            }
          }}
          onMouseLeave={(e) => {
            if (activeFilter !== filter.id) {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.background = '#ffffff';
            }
          }}
        >
          {filter.icon}
          {filter.label}
        </button>
      ))}
    </div>
  );
};

export default FilterControls;