import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { RefreshCw, TrendingUp } from 'lucide-react';
import { useLeadsPerDay } from '../services/hooks';

export default function LeadsPerDayChart() {
  const [timeRange, setTimeRange] = useState("90d");

  // We can fetch 90 days of data and filter it on the frontend just like the interactive example
  const { data: leadsPerDay, isLoading, isError, refetch } = useLeadsPerDay(90);

  if (isLoading) {
    return (
      <div className="border border-border bg-card text-card-foreground rounded-lg p-5 flex flex-col w-full h-[400px]">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-border pb-2.5 mb-3.5 gap-2">
          <div>
            <div className="h-5 w-48 bg-muted rounded animate-pulse mb-2"></div>
            <div className="h-3 w-32 bg-muted rounded animate-pulse"></div>
          </div>
          <div className="h-8 w-32 bg-muted rounded animate-pulse"></div>
        </div>
        <div className="flex-1 flex items-center justify-center bg-muted/20 rounded animate-pulse"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="border border-border bg-card text-card-foreground rounded-lg p-5 flex flex-col w-full h-[400px]">
        <div className="border-b border-border pb-2.5 mb-3.5">
          <h3 className="text-sm font-bold text-foreground">Area Chart - Interactive</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">Error loading data</p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center gap-4">
          <p className="text-sm text-muted-foreground">Failed to fetch leads data.</p>
          <button
            className="flex items-center gap-2 border border-border px-4 py-2 rounded text-sm hover:bg-muted transition-colors"
            onClick={() => refetch()}
          >
            <RefreshCw className="h-4 w-4" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  const allData = leadsPerDay?.map((item) => ({
    date: item.date,
    count: item.count,
  })) || [];

  const filteredData = allData.filter((item) => {
    const date = new Date(item.date);
    const referenceDate = new Date(); // Or the latest date in your data
    let daysToSubtract = 90;
    if (timeRange === "30d") {
      daysToSubtract = 30;
    } else if (timeRange === "7d") {
      daysToSubtract = 7;
    }
    const startDate = new Date(referenceDate);
    startDate.setDate(startDate.getDate() - daysToSubtract);
    return date >= startDate;
  });

  return (
    <div className="border border-border bg-card text-card-foreground rounded-lg p-5 flex flex-col w-full h-[400px]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-border pb-2.5 mb-3.5 gap-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-bold text-foreground">Area Chart - Interactive</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">
            Showing leads created for the last {timeRange === '90d' ? '3 months' : timeRange === '30d' ? '30 days' : '7 days'}
          </p>
        </div>

        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="border border-border bg-background text-foreground text-xs rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          <option value="90d">Last 3 months</option>
          <option value="30d">Last 30 days</option>
          <option value="7d">Last 7 days</option>
        </select>
      </div>

      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filteredData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" vertical={false} />
            <XAxis
              dataKey="date"
              className="text-muted-foreground text-xs"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
              }}
              tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            />
            <YAxis
              className="text-muted-foreground text-xs"
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            />
            <Tooltip
              cursor={false}
              contentStyle={{ backgroundColor: 'var(--card)', borderRadius: '8px', border: '1px solid var(--border)' }}
              itemStyle={{ color: 'var(--card-foreground)' }}
              labelFormatter={(value) => {
                return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" });
              }}
              labelStyle={{ color: 'var(--muted-foreground)', marginBottom: '4px' }}
            />
            <Area
              type="monotone" // changed from natural to monotone for standard look
              dataKey="count"
              stroke="hsl(var(--primary))"
              fillOpacity={1}
              fill="url(#colorCount)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="pt-4 border-t border-border mt-3 flex w-full items-start gap-2 text-sm">
        <div className="grid gap-1">
          <div className="flex items-center gap-2 font-medium leading-none text-xs text-foreground">
            Showing leads created over time <TrendingUp className="h-3.5 w-3.5" />
          </div>
          <div className="flex items-center gap-2 leading-none text-[10px] text-muted-foreground">
            Based on available historical data
          </div>
        </div>
      </div>
    </div>
  );
}
