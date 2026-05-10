import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', bpm: 72 },
  { time: '04:00', bpm: 68 },
  { time: '08:00', bpm: 75 },
  { time: '12:00', bpm: 82 },
  { time: '16:00', bpm: 78 },
  { time: '20:00', bpm: 71 },
  { time: '23:59', bpm: 70 },
];

export default function HeartRateChart() {
  return (
    <div className="h-32">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#6b7280' }}
            stroke="#d1d5db"
          />
          <YAxis
            tick={{ fontSize: 10, fill: '#6b7280' }}
            stroke="#d1d5db"
            domain={[60, 90]}
          />
          <Line
            type="monotone"
            dataKey="bpm"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ fill: '#ef4444', r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
