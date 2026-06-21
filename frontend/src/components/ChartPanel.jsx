import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function ChartPanel({ title, data, dataKey = 'y', xLabel = 'x', yLabel, color = '#10b981' }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
      <h3 className="mb-2 text-sm font-semibold text-gray-500 dark:text-gray-400">{title}</h3>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-200 dark:text-gray-800" />
          <XAxis
            dataKey="x"
            label={{ value: xLabel, position: 'insideBottom', offset: -5 }}
            tick={{ fontSize: 12 }}
            stroke="currentColor"
            className="text-gray-500 dark:text-gray-400"
          />
          <YAxis
            label={{ value: yLabel, angle: -90, position: 'insideLeft' }}
            tick={{ fontSize: 12 }}
            stroke="currentColor"
            className="text-gray-500 dark:text-gray-400"
          />
          <Tooltip
            contentStyle={{ fontSize: 12 }}
            formatter={(value) => (typeof value === 'number' ? value.toPrecision(4) : value)}
          />
          <Line type="monotone" dataKey={dataKey} stroke={color} dot={false} strokeWidth={2} isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
