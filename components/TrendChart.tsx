
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { TrendMetric } from '../types';

interface TrendChartProps {
  data: TrendMetric[];
}

const TrendChart: React.FC<TrendChartProps> = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="w-full h-[320px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
          <defs>
            <linearGradient id="trendGradient" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#818cf8" stopOpacity={0.9}/>
              <stop offset="100%" stopColor="#c084fc" stopOpacity={0.9}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis 
            dataKey="topic" 
            type="category" 
            width={130} 
            tick={{ fill: '#d4d4d8', fontSize: 11, fontWeight: 500 }} 
            axisLine={false}
            tickLine={false}
          />
          <Tooltip 
            cursor={{fill: 'rgba(255,255,255,0.05)'}}
            contentStyle={{ 
              backgroundColor: 'rgba(24, 24, 27, 0.9)', 
              backdropFilter: 'blur(12px)',
              borderColor: 'rgba(255,255,255,0.1)', 
              color: '#fff',
              borderRadius: '12px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
              padding: '12px'
            }}
            itemStyle={{ color: '#e4e4e7', fontSize: '12px' }}
            labelStyle={{ color: '#a1a1aa', marginBottom: '4px', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}
          />
          <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={24}>
            {data.map((entry, index) => (
               <Cell key={`cell-${index}`} fill="url(#trendGradient)" />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendChart;
