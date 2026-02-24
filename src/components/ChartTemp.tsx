import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { SensorData } from "../types/sensor";

interface Props {
  data: SensorData[];
  dataKey: keyof SensorData;
  title: string;
}

export default function ChartTemp({ data, dataKey, title }: Props) {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <h3>{title}</h3>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="created_at" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey={dataKey} stroke="#1976d2" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}