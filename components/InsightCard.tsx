
import React from 'react';
import { MarketInsight } from '../types';

interface InsightCardProps {
  insight: MarketInsight;
}

const MetricRow: React.FC<{ 
  label: string; 
  count?: number; 
  subtext?: string;
  badgeLabel?: string;
  badgeColor: 'red' | 'orange' | 'green';
}> = ({ label, count, subtext, badgeLabel, badgeColor }) => {
  
  const badgeStyles = {
    red: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    orange: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    green: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  };

  return (
    <div className="flex items-center justify-between py-3 border-b border-zinc-100/5 last:border-0">
      <div className="flex flex-col">
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
          {label} {count !== undefined && `(${count})`}
        </span>
        {subtext && <span className="text-xs text-zinc-400 font-medium mt-0.5">{subtext}</span>}
      </div>
      {badgeLabel && (
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${badgeStyles[badgeColor]}`}>
          {badgeLabel}
        </span>
      )}
    </div>
  );
};

const InsightCard: React.FC<InsightCardProps> = ({ insight }) => {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition-all duration-300 group flex flex-col h-full">
      {/* Image Header */}
      <div className="h-40 w-full bg-zinc-800 relative overflow-hidden">
        {insight.imageUrl ? (
          <img 
            src={insight.imageUrl} 
            alt={insight.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-600 bg-zinc-900">
             Generating Visual...
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent" />
        
        <div className="absolute bottom-4 left-4 right-4">
           <h3 className="text-xl font-serif font-medium text-white leading-tight drop-shadow-md">
            {insight.title}
          </h3>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
          {insight.description}
        </p>

        {/* Clone of the screenshot metrics grid */}
        <div className="mt-auto bg-zinc-900/50 rounded-lg p-4 border border-white/5 space-y-1">
          <MetricRow 
            label="Pain Points" 
            count={insight.painPoints.value} 
            badgeLabel={insight.painPoints.label} 
            badgeColor="red" 
          />
          <MetricRow 
            label="Solution Gaps" 
            count={insight.solutionGaps.value} 
            badgeLabel={insight.solutionGaps.label} 
            badgeColor="orange" 
          />
          <MetricRow 
            label="Communities" 
            subtext={`${insight.communities.count} across ${insight.communities.platformCount} platforms`}
            badgeColor="green" // Fallback, unused
          />
          <MetricRow 
            label="Revenue Potential" 
            badgeLabel={insight.revenuePotential.label} 
            badgeColor="green" 
          />
        </div>
      </div>
    </div>
  );
};

export default InsightCard;
