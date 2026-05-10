import { ComposedChart, Scatter, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Line } from 'recharts';

const data = [
  { actual: 72, predicted: 71, trend: 72 },
  { actual: 85, predicted: 84, trend: 85 },
  { actual: 68, predicted: 70, trend: 68 },
  { actual: 91, predicted: 90, trend: 91 },
  { actual: 78, predicted: 77, trend: 78 },
  { actual: 82, predicted: 84, trend: 82 },
  { actual: 76, predicted: 75, trend: 76 },
  { actual: 88, predicted: 89, trend: 88 },
  { actual: 65, predicted: 67, trend: 65 },
  { actual: 94, predicted: 93, trend: 94 },
  { actual: 71, predicted: 72, trend: 71 },
  { actual: 86, predicted: 85, trend: 86 },
  { actual: 79, predicted: 80, trend: 79 },
  { actual: 83, predicted: 82, trend: 83 },
  { actual: 90, predicted: 91, trend: 90 },
];

export default function ScatterPlot() {
  return (
    <div className="h-40">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            dataKey="actual"
            name="Actual"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            stroke="#d1d5db"
            domain={[60, 100]}
            label={{ value: 'Actual Score', position: 'bottom', fontSize: 10, fill: '#6b7280' }}
          />
          <YAxis
            type="number"
            dataKey="predicted"
            name="Predicted"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            stroke="#d1d5db"
            domain={[60, 100]}
          />
          <Scatter
            dataKey="predicted"
            fill="#00A6B2"
            opacity={0.6}
          />
          <Line
            type="monotone"
            dataKey="trend"
            stroke="#005088"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={false}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
