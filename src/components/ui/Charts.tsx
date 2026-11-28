"use client";

import React, { useState } from "react";

export interface DataPoint {
  label: string;
  value: number;
  secondaryValue?: number;
}

export interface AreaTrendChartProps {
  data: DataPoint[];
  height?: number;
  primaryColor?: string;
  secondaryColor?: string;
  valuePrefix?: string;
  valueSuffix?: string;
}

export const AreaTrendChart: React.FC<AreaTrendChartProps> = ({
  data,
  height = 220,
  primaryColor = "#A22C2A",
  secondaryColor = "#2D6A4F",
  valuePrefix = "",
  valueSuffix = "",
}) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  if (!data || data.length === 0) return null;

  const maxVal = Math.max(...data.map((d) => d.value), 10);
  const paddingX = 40;
  const paddingY = 24;
  const chartWidth = 600;
  const chartHeight = height;

  const availableWidth = chartWidth - paddingX * 2;
  const availableHeight = chartHeight - paddingY * 2;
  const stepX = availableWidth / (data.length - 1);

  // Generate SVG points
  const points = data.map((d, i) => {
    const x = paddingX + i * stepX;
    const y = chartHeight - paddingY - (d.value / maxVal) * availableHeight;
    return { x, y, ...d };
  });

  const pathD = points.reduce((acc, pt, i) => {
    return i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, "");

  const areaD = `${pathD} L ${points[points.length - 1].x} ${
    chartHeight - paddingY
  } L ${points[0].x} ${chartHeight - paddingY} Z`;

  return (
    <div className="w-full relative select-none">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.25" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Horizontal Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
          const y = chartHeight - paddingY - pct * availableHeight;
          return (
            <g key={i}>
              <line
                x1={paddingX}
                y1={y}
                x2={chartWidth - paddingX}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.07"
                strokeDasharray="4 4"
              />
              <text
                x={paddingX - 10}
                y={y + 3}
                textAnchor="end"
                className="text-[10px] fill-[#8C8478] dark:fill-[#7D776E]"
              >
                {Math.round(pct * maxVal).toLocaleString()}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaD} fill="url(#areaGradient)" />

        {/* Primary Line */}
        <path
          d={pathD}
          fill="none"
          stroke={primaryColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive Dots and Labels */}
        {points.map((pt, i) => {
          const isHovered = hoverIndex === i;
          return (
            <g
              key={i}
              className="cursor-pointer"
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
            >
              {/* Invisible touch area */}
              <rect
                x={pt.x - stepX / 2}
                y={0}
                width={stepX}
                height={chartHeight}
                fill="transparent"
              />

              {/* Vertical Guide Line on Hover */}
              {isHovered && (
                <line
                  x1={pt.x}
                  y1={paddingY}
                  x2={pt.x}
                  y2={chartHeight - paddingY}
                  stroke={primaryColor}
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  strokeOpacity="0.5"
                />
              )}

              {/* Dot */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 5 : 3.5}
                fill="#FFFFFF"
                stroke={primaryColor}
                strokeWidth={isHovered ? 3 : 2}
                className="transition-all duration-150"
              />

              {/* X-axis Label */}
              <text
                x={pt.x}
                y={chartHeight - 6}
                textAnchor="middle"
                className={`text-[11px] transition-colors ${
                  isHovered
                    ? "fill-[#1C1B19] dark:fill-white font-medium"
                    : "fill-[#8C8478] dark:fill-[#7D776E]"
                }`}
              >
                {pt.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Floating Tooltip */}
      {hoverIndex !== null && (
        <div
          className="absolute pointer-events-none transform -translate-x-1/2 -translate-y-full px-3 py-1.5 rounded-xl bg-[#21201E] text-white text-xs shadow-xl border border-white/10 z-20 whitespace-nowrap animate-fade-in"
          style={{
            left: `${((points[hoverIndex].x) / chartWidth) * 100}%`,
            top: `${((points[hoverIndex].y) / chartHeight) * 100}%`,
            marginTop: "-12px",
          }}
        >
          <div className="font-semibold">
            {valuePrefix}
            {points[hoverIndex].value.toLocaleString("en-IN")}
            {valueSuffix}
          </div>
          <div className="text-[10px] text-white/70">{points[hoverIndex].label}</div>
        </div>
      )}
    </div>
  );
};

export interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  height?: number;
  valuePrefix?: string;
}

export const BarChart: React.FC<BarChartProps> = ({
  data,
  height = 180,
  valuePrefix = "",
}) => {
  const maxVal = Math.max(...data.map((d) => d.value), 1);

  return (
    <div
      className="flex items-end justify-between gap-3 pt-6 pb-2"
      style={{ height: `${height}px` }}
    >
      {data.map((item, idx) => {
        const heightPct = Math.max((item.value / maxVal) * 100, 6);
        return (
          <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
            <span className="text-[11px] font-semibold text-[#1C1B19] dark:text-[#F7F5F2] opacity-0 group-hover:opacity-100 transition-opacity">
              {valuePrefix}
              {item.value.toLocaleString("en-IN")}
            </span>
            <div className="w-full bg-[#21201E]/5 dark:bg-white/5 rounded-t-xl overflow-hidden h-full flex items-end">
              <div
                style={{ height: `${heightPct}%` }}
                className={`w-full rounded-t-lg transition-all duration-500 ${
                  item.color || "bg-[#A22C2A] group-hover:bg-[#8E2321]"
                }`}
              />
            </div>
            <span className="text-[10px] font-medium text-[#8C8478] dark:text-[#7D776E] text-center line-clamp-1">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
