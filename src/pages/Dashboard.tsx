import { Header } from '../components/layout/Header';
import { KpiCard } from '../components/common/KpiCard';
import { FunnelChartComponent } from '../components/charts/FunnelChart';
import { DonutChartComponent } from '../components/charts/DonutChart';
import { LineChartComponent } from '../components/charts/LineChart';
import { Badge } from '../components/common/Badge';
import { kpis, conversionFunnelData, leadSourceData, monthlyTrendData, leads } from '../data/mockData';
import { Users, TrendingUp, DollarSign, Clock, ArrowRight } from 'lucide-react';
import { clsx } from 'clsx';
import { Link } from 'react-router-dom';

const iconMap: Record<string, React.ReactNode> = {
  'kpi1': <Users className="w-5 h-5" />,
  'kpi2': <TrendingUp className="w-5 h-5" />,
  'kpi3': <DollarSign className="w-5 h-5" />,
  'kpi4': <Clock className="w-5 h-5" />,
};

export function Dashboard() {
  const recentLeads = leads.slice(0, 5);

  return (
    <div className="min-h-screen">
      <Header title="Executive Dashboard" subtitle="Real-time insights and KPIs" />
      
      <div className="p-6 space-y-6">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.slice(0, 4).map((kpi) => (
            <KpiCard
              key={kpi.id}
              title={kpi.label}
              value={kpi.value}
              change={kpi.change}
              trend={kpi.trend}
              icon={iconMap[kpi.id]}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
            />
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FunnelChartComponent 
            data={conversionFunnelData} 
            title="Conversion Funnel" 
          />
          <DonutChartComponent 
            data={leadSourceData} 
            title="Lead Sources" 
            centerValue="156"
            centerLabel="Total Leads"
          />
        </div>

        {/* Trend Chart */}
        <LineChartComponent
          data={monthlyTrendData}
          lines={[
            { dataKey: 'leads', color: '#3B82F6', name: 'New Leads' },
            { dataKey: 'conversions', color: '#10B981', name: 'Conversions' },
          ]}
          title="Monthly Trend"
        />

        {/* Recent Leads Table */}
        <div className="glass rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider">
              Recent Leads
            </h3>
            <Link 
              to="/leads"
              className="flex items-center gap-1 text-sm text-primary hover:text-primary-light transition-colors"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Company</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Stage</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">SLA</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-text-muted uppercase tracking-wider">Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-surface-800/50 transition-colors">
                    <td className="py-3 px-4">
                      <Link to={`/lead/${lead.id}`} className="text-text-primary hover:text-primary transition-colors font-medium">
                        {lead.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-text-secondary text-sm">{lead.company}</td>
                    <td className="py-3 px-4">
                      <Badge 
                        variant={
                          lead.stage === 'closed_won' ? 'success' :
                          lead.stage === 'closed_lost' ? 'danger' :
                          lead.stage === 'negotiation' || lead.stage === 'proposal' ? 'warning' :
                          'primary'
                        }
                        size="sm"
                      >
                        {lead.stage.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <span className={clsx(
                        'inline-flex items-center gap-1.5',
                        lead.slaStatus === 'safe' && 'text-success',
                        lead.slaStatus === 'at_risk' && 'text-warning',
                        lead.slaStatus === 'breached' && 'text-danger',
                      )}>
                        <span className={clsx(
                          'w-2 h-2 rounded-full',
                          lead.slaStatus === 'safe' && 'bg-success',
                          lead.slaStatus === 'at_risk' && 'bg-warning',
                          lead.slaStatus === 'breached' && 'bg-danger',
                        )} />
                        {lead.slaStatus.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-text-primary font-medium">
                      ₹{lead.value.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
