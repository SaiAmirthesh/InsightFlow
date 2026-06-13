import React from 'react';
import { TrendingUp } from "lucide-react";
import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer
} from "recharts";

export default function ConversionRadialChart({ conversionRate, qualifiedRate, lostRate }) {
  const rateValue = parseFloat(conversionRate) || 0;
  
  // Recharts RadialBar expects an array of objects
  const chartData = [
    {
      name: "Conversion",
      value: rateValue,
      fill: "var(--primary)"
    }
  ];

  return (
    <div className="border border-border bg-card text-card-foreground rounded-lg p-5 flex flex-col justify-between h-full">
      <div className="border-b border-border pb-2.5 mb-3">
        <h3 className="text-sm font-bold text-foreground">Conversion Performance</h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">Overall conversion rate and key indicators</p>
      </div>

      {/* Radial Chart Container */}
      <div className="flex-1 flex flex-col items-center justify-center my-2">
        <div className="w-full h-40 flex items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              data={chartData}
              startAngle={180}
              endAngle={180 - (rateValue * 1.8)}
              innerRadius={58}
              outerRadius={78}
              barSize={10}
            >
              <PolarGrid
                gridType="circle"
                radialLines={false}
                stroke="none"
                polarRadius={[68, 58]}
                style={{
                  fill: 'var(--muted)',
                  opacity: 0.15
                }}
              />
              <RadialBar 
                dataKey="value" 
                background={{ fill: 'var(--muted)', opacity: 0.3 }} 
                cornerRadius={5}
              />
              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-2xl font-extrabold tracking-tight"
                            style={{ fill: 'var(--foreground)' }}
                          >
                            {rateValue}%
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 16}
                            className="fill-muted-foreground text-[9px] font-bold uppercase tracking-wider"
                            style={{ fill: 'var(--muted-foreground)' }}
                          >
                            Converted
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Small Stats List underneath */}
      <div className="space-y-2.5 mt-2">
        <div className="flex items-center justify-between text-xs border-t border-border pt-2.5">
          <span className="text-muted-foreground font-semibold">Qualified Rate</span>
          <span className="font-bold text-foreground">{qualifiedRate}%</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground font-semibold">Lost Rate</span>
          <span className="font-bold text-destructive">{lostRate}%</span>
        </div>
      </div>
    </div>
  );
}
