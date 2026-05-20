"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function SpendTrend({ data }: { data: { day: string; total: number }[] }) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
          <defs>
            <linearGradient id="prismaticFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff007a" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#4d3dff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "rgba(250,250,250,0.45)", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "rgba(250,250,250,0.45)", fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              background: "rgba(26,26,27,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 20,
              boxShadow: "0 40px 100px rgba(0,0,0,0.5)",
            }}
            labelStyle={{ color: "#fafafa" }}
          />
          <Area type="monotone" dataKey="total" stroke="#00d2ff" fill="url(#prismaticFill)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
