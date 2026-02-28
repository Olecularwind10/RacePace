import React from 'react';
import { Badge } from './ui/badge';

export interface TireCompound {
  id: string;
  name: string;
  duration: number; // in minutes
  color: string;
  stripColor: string;
  hasGrooves: boolean;
  description: string;
}

export const tireCompounds: TireCompound[] = [
  {
    id: 'soft',
    name: 'SOFT',
    duration: 15,
    color: '#1a1a1a',
    stripColor: '#dc1e2e',
    hasGrooves: false,
    description: 'Quick sprint sessions'
  },
  {
    id: 'medium',
    name: 'MEDIUM',
    duration: 30,
    color: '#1a1a1a',
    stripColor: '#ffd700',
    hasGrooves: false,
    description: 'Balanced performance'
  },
  {
    id: 'hard',
    name: 'HARD',
    duration: 60,
    color: '#1a1a1a',
    stripColor: '#9aa0a6',
    hasGrooves: false,
    description: 'Long-distance focus'
  },
  {
    id: 'inter',
    name: 'INTERMEDIATE',
    duration: 90,
    color: '#1a1a1a',
    stripColor: '#34a853',
    hasGrooves: true,
    description: 'Extended deep work'
  },
  {
    id: 'wet',
    name: 'WET',
    duration: 120,
    color: '#1a1a1a',
    stripColor: '#1a73e8',
    hasGrooves: true,
    description: 'Marathon sessions'
  }
];

interface TireSelectorProps {
  selectedTire: string;
  onTireSelect: (tireId: string) => void;
}

export function TireSelector({ selectedTire, onTireSelect }: TireSelectorProps) {
  const TireIcon = ({ compound, isSelected }: { compound: TireCompound; isSelected: boolean }) => (
    <div className={`relative cursor-pointer transition-all duration-300 transform ${isSelected ? 'scale-110' : 'hover:scale-105'}`}>
      <svg
        width="80"
        height="80"
        viewBox="0 0 80 80"
        className={`transition-all duration-300 ${isSelected ? 'drop-shadow-lg' : ''}`}
      >
        {/* Tire body */}
        <circle
          cx="40"
          cy="40"
          r="35"
          fill={compound.color}
          stroke={isSelected ? compound.stripColor : '#666'}
          strokeWidth={isSelected ? "3" : "2"}
        />
        
        {/* Colored strip */}
        <circle
          cx="40"
          cy="40"
          r="25"
          fill="none"
          stroke={compound.stripColor}
          strokeWidth="6"
        />
        
        {/* Grooves for wet/intermediate tires */}
        {compound.hasGrooves && (
          <g>
            <line x1="20" y1="30" x2="60" y2="30" stroke={compound.color} strokeWidth="1" opacity="0.7" />
            <line x1="20" y1="40" x2="60" y2="40" stroke={compound.color} strokeWidth="1" opacity="0.7" />
            <line x1="20" y1="50" x2="60" y2="50" stroke={compound.color} strokeWidth="1" opacity="0.7" />
            <line x1="30" y1="20" x2="30" y2="60" stroke={compound.color} strokeWidth="1" opacity="0.7" />
            <line x1="40" y1="20" x2="40" y2="60" stroke={compound.color} strokeWidth="1" opacity="0.7" />
            <line x1="50" y1="20" x2="50" y2="60" stroke={compound.color} strokeWidth="1" opacity="0.7" />
          </g>
        )}
        
        {/* Inner rim */}
        <circle
          cx="40"
          cy="40"
          r="15"
          fill="none"
          stroke="#666"
          strokeWidth="2"
        />
        
        {/* Selection indicator */}
        {isSelected && (
          <circle
            cx="40"
            cy="40"
            r="38"
            fill="none"
            stroke={compound.stripColor}
            strokeWidth="2"
            strokeDasharray="5,5"
            className="animate-spin"
            style={{ animationDuration: '3s' }}
          />
        )}
      </svg>
      
      {/* Tire info */}
      <div className="text-center mt-2">
        <div className="text-xs font-bold tracking-wider" style={{ color: compound.stripColor }}>
          {compound.name}
        </div>
        <div className="text-xs text-muted-foreground">
          {compound.duration}min
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-bold tracking-wider mb-2">SELECT TIRE COMPOUND</h3>
        <p className="text-sm text-muted-foreground">Choose your race strategy</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-6">
        {tireCompounds.map((compound) => (
          <div
            key={compound.id}
            onClick={() => onTireSelect(compound.id)}
            className="flex flex-col items-center"
          >
            <TireIcon compound={compound} isSelected={selectedTire === compound.id} />
            <div className="text-xs text-center mt-1 max-w-20">
              {compound.description}
            </div>
          </div>
        ))}
      </div>
      
      {selectedTire && (
        <div className="text-center">
          <Badge variant="secondary" className="bg-red-100 text-red-800 border-red-300">
            {tireCompounds.find(t => t.id === selectedTire)?.name} COMPOUND SELECTED
          </Badge>
        </div>
      )}
    </div>
  );
}