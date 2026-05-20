"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function SpendTrend({ data }: { data: { day: string; total: number }[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FFB7B2" stopOpacity={0.36} />
              <stop offset="95%" stopColor="#FFB7B2" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#78716C", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#78716C", fontSize: 12 }} />
          <Tooltip
            contentStyle={{ background: "#fff", border: "1px solid #E7E5E4", borderRadius: 20, boxShadow: "0 4px 20px -2px rgba(0,0,0,0.05)" }}
            labelStyle={{ color: "#292524" }}
          />
          <Area type="monotone" dataKey="total" stroke="#FFB7B2" fill="url(#goldFill)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
