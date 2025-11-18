import React from 'react';
import { GroundingChunk } from '../types';
import { ExternalLink } from 'lucide-react';

interface GroundingSourcesProps {
  sources: GroundingChunk[];
}

const GroundingSources: React.FC<GroundingSourcesProps> = ({ sources }) => {
  if (!sources || sources.length === 0) return null;

  // Filter out duplicate URIs and limit to 4
  const uniqueSources: GroundingChunk[] = [];
  const seenUris = new Set<string>();

  for (const source of sources) {
    const uri = source.web?.uri;
    const title = source.web?.title;
    
    if (uri && title && !seenUris.has(uri)) {
      seenUris.add(uri);
      uniqueSources.push(source);
    }
    
    if (uniqueSources.length >= 4) break;
  }

  if (uniqueSources.length === 0) return null;

  return (
    <div className="mt-6 pt-6 border-t border-white/10">
      <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></span>
        Verified Sources
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {uniqueSources.map((source, idx) => (
          <a
            key={idx}
            href={source.web?.uri}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 rounded-lg bg-zinc-800/30 border border-zinc-700/30 hover:bg-zinc-800/80 hover:border-zinc-600 transition-all group"
          >
            <div className="bg-zinc-700/50 p-1.5 rounded-md group-hover:bg-zinc-600 transition-colors shrink-0">
               <ExternalLink size={12} className="text-zinc-400 group-hover:text-zinc-200" />
            </div>
            <span className="text-xs text-zinc-300 truncate font-medium group-hover:text-white">
              {source.web?.title || 'Source'}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default GroundingSources;