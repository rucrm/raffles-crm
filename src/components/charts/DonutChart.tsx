import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { ChartDataPoint } from '../../types';

interface DonutChartProps {
  data: ChartDataPoint[];
  title: string;
  centerLabel?: string;
  centerValue?: string | number;
}

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#EC4899'];

export function DonutChartComponent({ data, title, centerLabel, centerValue }: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="glass rounded-xl p-6">
      <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">
        {title}
      </h3>
      <div className="h-64 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E293B',
                border: '1px solid #334155',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
              }}
              labelStyle={{ color: '#F8FAFC' }}
              formatter={(value: number | undefined) => [`${value || 0} (${(((value || 0) / total) * 100).toFixed(1)}%)`, 'Count']}
            />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              iconSize={8}
              formatter={(value) => <span className="text-text-secondary text-sm">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
        {centerLabel && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none" style={{ marginLeft: '-40px' }}>
            <p className="text-2xl font-bold text-text-primary">{centerValue}</p>
            <p className="text-xs text-text-muted">{centerLabel}</p>
          </div>
        )}
      </div>
    </div>
  );
}
