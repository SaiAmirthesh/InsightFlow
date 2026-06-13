import React, { useState, useEffect, useMemo } from 'react';
import Header from '../components/Header';
import KpiCards from '../components/KpiCards';
import { useAnalyticsSummary, useStatusDistribution } from '../services/hooks';
import LeadsPerDayChart from '../components/LeadsPerDayChart';
import {
  Loader2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import ConversionRadialChart from '../components/ConversionRadialChart';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const { 
    data: summary, 
    isLoading: isSummaryLoading, 
    isError: isSummaryError, 
    refetch: refetchSummary 
  } = useAnalyticsSummary();

  const { 
    data: statusDist, 
    isLoading: isStatusLoading, 
    isError: isStatusError, 
    refetch: refetchStatus 
  } = useStatusDistribution();

  const loading = isSummaryLoading || isStatusLoading;
  const error = isSummaryError || isStatusError;

  const loadDashboardData = () => {
    refetchSummary();
    refetchStatus();
  };

  const getStatusCount = (statusName) => {
    if (!statusDist) return 0;
    const item = statusDist.find(s => s.status === statusName || s.status === (statusName === 'CONVERTED' ? 'CUSTOMER' : statusName));
    return item ? item.count : 0;
  };

  const newLeads = getStatusCount('NEW');
  const contactedLeads = getStatusCount('CONTACTED');
  const qualifiedLeads = getStatusCount('QUALIFIED');
  const convertedLeads = getStatusCount('CONVERTED'); // Matches CUSTOMER or CONVERTED
  const lostLeads = getStatusCount('LOST');

  // Conversion rates (percentages) calculated if summary is missing these exact percentages
  const total = summary?.totalLeads || 0;
  const conversionRate = summary?.conversionRate?.toFixed(1) || (total > 0 ? ((convertedLeads / total) * 100).toFixed(1) : '0.0');
  const qualifiedRate = total > 0 ? ((qualifiedLeads / total) * 100).toFixed(1) : '0.0';
  const lostRate = total > 0 ? ((lostLeads / total) * 100).toFixed(1) : '0.0';

  // Dynamic color retrieval for Chart.js
  const [colors, setColors] = useState({
    backgrounds: [
      'rgba(135, 155, 145, 0.85)',
      'rgba(118, 155, 136, 0.85)',
      'rgba(102, 107, 94, 0.85)',
      'rgba(85, 91, 78, 0.85)',
      'rgba(71, 59, 70, 0.85)'
    ],
    border: 'rgba(0, 0, 0, 0.1)',
    text: '#111111'
  });

  useEffect(() => {
    if (loading || error) return;
    const getStyleColor = (varName) => {
      const tempDiv = document.createElement('div');
      tempDiv.style.color = `var(${varName})`;
      document.body.appendChild(tempDiv);
      const computedColor = getComputedStyle(tempDiv).color;
      document.body.removeChild(tempDiv);
      return computedColor;
    };

    try {
      const chart1 = getStyleColor('--chart-1');
      const chart2 = getStyleColor('--chart-2');
      const chart3 = getStyleColor('--chart-3');
      const chart4 = getStyleColor('--chart-4');
      const chart5 = getStyleColor('--chart-5');
      const border = getStyleColor('--border');
      const foreground = getStyleColor('--foreground');

      setColors({
        backgrounds: [
          chart1 || 'rgba(135, 155, 145, 0.85)',
          chart2 || 'rgba(118, 155, 136, 0.85)',
          chart3 || 'rgba(102, 107, 94, 0.85)',
          chart4 || 'rgba(85, 91, 78, 0.85)',
          chart5 || 'rgba(71, 59, 70, 0.85)'
        ],
        border: border || 'rgba(0, 0, 0, 0.1)',
        text: foreground || '#111111'
      });
    } catch (e) {
      console.warn("Failed to get theme colors dynamically", e);
    }
  }, [loading, error, statusDist]);

  const chartData = useMemo(() => {
    return {
      labels: ['NEW', 'CONTACTED', 'QUALIFIED', 'CONVERTED', 'LOST'],
      datasets: [
        {
          data: [newLeads, contactedLeads, qualifiedLeads, convertedLeads, lostLeads],
          backgroundColor: colors.backgrounds,
          borderColor: colors.border,
          borderWidth: 1,
          hoverOffset: 12,
        },
      ],
    };
  }, [newLeads, contactedLeads, qualifiedLeads, convertedLeads, lostLeads, colors]);

  const chartOptions = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'right',
          labels: {
            color: colors.text,
            font: {
              family: 'Nunito Sans',
              size: 11,
              weight: 'bold'
            },
            padding: 12,
            usePointStyle: true,
            pointStyle: 'circle'
          }
        },
        tooltip: {
          titleFont: {
            family: 'Nunito Sans',
            size: 11,
            weight: 'bold'
          },
          bodyFont: {
            family: 'Nunito Sans',
            size: 10
          },
          padding: 8,
          cornerRadius: 4
        }
      }
    };
  }, [colors]);

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-2 bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Loading Analytics...
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-6 bg-background">
        <AlertCircle className="w-10 h-10 text-destructive mb-2" />
        <h3 className="text-sm font-semibold text-foreground mb-1">Analytics Sync Failure</h3>
        <p className="text-xs text-muted-foreground text-center max-w-xs mb-4">Could not sync analytics data. Server might be offline.</p>
        <button
          onClick={loadDashboardData}
          className="flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded cursor-pointer hover:opacity-90 transition-opacity"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Loading</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-background text-foreground">
      <Header title="Analytics Overview" />

      <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin">

        {/* KPI Cards Row */}
        <KpiCards leads={[]} summary={summary} />

        {/* Analytics Section: Distribution Chart & Ratios */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Status Distribution Doughnut Chart */}
          <div className="lg:col-span-2 border border-border bg-card text-card-foreground rounded-lg p-5 flex flex-col justify-between">
            <div className="border-b border-border pb-2.5 mb-3.5">
              <h3 className="text-sm font-bold text-foreground">Lead Status Distribution</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Prospect counts mapped across lifecycle stages</p>
            </div>

            <div className="w-full h-56 flex items-center justify-center relative">
              <Doughnut data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Conversion Rates Column */}
          <div className="lg:col-span-1">
            <ConversionRadialChart
              conversionRate={conversionRate}
              qualifiedRate={qualifiedRate}
              lostRate={lostRate}
            />
          </div>
        </div>

        {/* Lead Pipeline Funnel */}
        <div className="border border-border bg-card text-card-foreground rounded-lg p-5">
          <div className="border-b border-border pb-2.5 mb-5">
            <h3 className="text-sm font-bold text-foreground">Lead Conversion Pipeline</h3>
            <p className="text-[10px] text-muted-foreground mt-0.5">Prospect transition stage summaries</p>
          </div>

          <div className="relative flex flex-col md:flex-row items-center justify-around gap-6 py-4">
            {/* Connecting horizontal line behind circles */}
            <div className="absolute top-[56px] left-[12%] right-[12%] h-[2px] bg-border hidden md:block z-0" />

            {[
              { label: 'New', count: newLeads, color: 'var(--chart-1)' },
              { label: 'Contacted', count: contactedLeads, color: 'var(--chart-2)' },
              { label: 'Qualified', count: qualifiedLeads, color: 'var(--chart-3)' },
              { label: 'Converted', count: convertedLeads, color: 'var(--chart-4)' }
            ].map((stage) => (
              <div key={stage.label} className="relative flex flex-col items-center z-10 w-24">
                {/* State Name on top */}
                <span className="text-[10px] font-bold uppercase tracking-wider mb-2.5 text-muted-foreground text-center">
                  {stage.label}
                </span>

                {/* Double Circle Design */}
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center border border-dashed p-1 bg-card transition-transform duration-200 hover:scale-105"
                  style={{ borderColor: stage.color }}
                >
                  <div
                    className="w-full h-full rounded-full flex items-center justify-center shadow-2xs border border-solid"
                    style={{
                      borderColor: stage.color,
                      backgroundColor: `color-mix(in srgb, ${stage.color} 8%, var(--card))`
                    }}
                  >
                    <span
                      className="text-lg font-extrabold tracking-tight"
                      style={{ color: stage.color }}
                    >
                      {stage.count}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leads Per Day Chart */}
        <LeadsPerDayChart />

      </div>
    </div>
  );
}
