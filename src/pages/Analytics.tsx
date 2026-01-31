import { useState } from 'react';
import { Header } from '../components/layout/Header';
import { Button } from '../components/common/Modal';
import { BarChartComponent } from '../components/charts/BarChart';
import { LineChartComponent } from '../components/charts/LineChart';
import { DonutChartComponent } from '../components/charts/DonutChart';
import { FunnelChartComponent } from '../components/charts/FunnelChart';
import { 
  conversionFunnelData, 
  leadSourceData, 
  monthlyTrendData, 
  teamPerformanceData 
} from '../data/mockData';
import { Calendar, Download, Filter } from 'lucide-react';
import { clsx } from 'clsx';

export function Analytics() {
  const [dateRange, setDateRange] = useState('This Month');

  return (
    <div className="min-h-screen">
      <Header title="Analytics & Reporting" subtitle="Deep dive into performance metrics" />
      
      <div className="p-6 space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-surface-800 p-1 rounded-lg border border-border">
            {['This Week', 'This Month', 'This Quarter', 'Year to Date'].map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={clsx(
                  'px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                  dateRange === range
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-700'
                )}
              >
                {range}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" size="md">
              <Calendar className="w-4 h-4" />
              Custom Date
            </Button>
            <Button variant="secondary" size="md">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            <Button variant="primary" size="md">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Trend */}
          <div className="lg:col-span-2">
            <LineChartComponent
              data={monthlyTrendData}
              lines={[
                { dataKey: 'value', color: '#8B5CF6', name: 'Revenue (₹)' },
              ]}
              title="Revenue Growth Trend"
            />
          </div>

          {/* Conversion Funnel */}
          <FunnelChartComponent
            data={conversionFunnelData}
            title="Pipeline Conversion Funnel"
          />

          {/* Lead Sources */}
          <DonutChartComponent
            data={leadSourceData}
            title="Lead Acquisition Sources"
            centerValue="100%"
            centerLabel="Distribution"
          />

          {/* Team Performance */}
          <div className="lg:col-span-2">
            <BarChartComponent
              data={teamPerformanceData}
              dataKey="revenue"
              title="Team Revenue Performance"
              color="#10B981"
            />
          </div>
        </div>

        {/* Key Insights Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass rounded-xl p-6 border-l-4 border-l-success">
            <h3 className="font-semibold text-text-primary mb-2">Highest Conversion</h3>
            <p className="text-3xl font-bold text-success mb-1">Website</p>
            <p className="text-sm text-text-muted">24% conversion rate (vs 18% avg)</p>
          </div>

          <div className="glass rounded-xl p-6 border-l-4 border-l-warning">
            <h3 className="font-semibold text-text-primary mb-2">Bottleneck</h3>
            <p className="text-3xl font-bold text-warning mb-1">Proposal</p>
            <p className="text-sm text-text-muted">High drop-off rate (35%) at this stage</p>
          </div>

          <div className="glass rounded-xl p-6 border-l-4 border-l-primary">
            <h3 className="font-semibold text-text-primary mb-2">Top Performer</h3>
            <p className="text-3xl font-bold text-primary mb-1">Sarah Johnson</p>
            <p className="text-sm text-text-muted">₹8.9L revenue generated this month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
