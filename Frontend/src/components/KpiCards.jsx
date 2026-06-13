import React from 'react';
import { Users, UserPlus, PhoneCall, CheckSquare, Award, AlertCircle, TrendingUp } from 'lucide-react';

export default function KpiCards({ leads = [], summary = null }) {
  // Use summary from API if provided, fallback to calculating from leads array
  const totalLeads = summary?.totalLeads ?? leads.length;

  const countByStatus = (status) => {
    return leads.filter(lead => lead.status === status).length;
  };

  const newLeads = summary?.newLeads ?? countByStatus('NEW');
  const contactedLeads = summary?.contactedLeads ?? countByStatus('CONTACTED');
  const qualifiedLeads = summary?.qualifiedLeads ?? countByStatus('QUALIFIED');
  // Handle both possible api fields for converted
  const convertedLeads = summary?.customerLeads ?? summary?.convertedLeads ?? countByStatus('CONVERTED');
  const lostLeads = summary?.lostLeads ?? countByStatus('LOST');

  const conversionRate = summary?.conversionRate 
    ? summary.conversionRate.toFixed(1)
    : (totalLeads > 0
      ? ((convertedLeads / totalLeads) * 100).toFixed(1)
      : '0.0');

  const cards = [
    {
      label: 'Total Leads',
      value: totalLeads,
      icon: Users,
      colorClass: 'text-primary bg-primary/10 border-primary/20',
    },
    {
      label: 'New Leads',
      value: newLeads,
      icon: UserPlus,
      colorClass: 'text-foreground/75 bg-muted/60 border-border',
    },
    {
      label: 'Contacted',
      value: contactedLeads,
      icon: PhoneCall,
      colorClass: 'text-primary bg-primary/10 border-primary/20',
    },
    {
      label: 'Qualified',
      value: qualifiedLeads,
      icon: CheckSquare,
      colorClass: 'text-primary bg-primary/15 border-primary/25',
    },
    {
      label: 'Converted',
      value: convertedLeads,
      icon: Award,
      colorClass: 'text-primary bg-primary/20 border-primary/30',
    },
    {
      label: 'Lost',
      value: lostLeads,
      icon: AlertCircle,
      colorClass: 'text-destructive bg-destructive/10 border-destructive/20',
    },
    {
      label: 'Conversion Rate',
      value: `${conversionRate}%`,
      icon: TrendingUp,
      colorClass: 'text-primary bg-primary/25 border-primary/35',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-5">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-card text-card-foreground border border-border rounded-md p-3.5 flex flex-col justify-between shadow-2xs hover:border-muted-foreground/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-1.5 w-full">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                {card.label}
              </span>
              <span className={`p-1 rounded border ${card.colorClass} shrink-0`}>
                <Icon className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <span className="text-xl font-extrabold text-foreground tracking-tight leading-none">
                {card.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
