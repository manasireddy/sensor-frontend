import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
 // Box,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import apiClient from "../api/apiClient";
import SensorChart from "../components/ChartTemp";
import type { SensorData } from "../types/sensor";
import type { Alert } from "../types/alert";

export default function Dashboard() {
  const [latest, setLatest] = useState<SensorData | null>(null);
  const [history, setHistory] = useState<SensorData[]>([]);
  const [count, setCount] = useState<number>(0);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const [latestRes, historyRes, countRes, alertsRes] =
          await Promise.all([
            apiClient.get("/sensors/latest"),
            apiClient.get("/sensors"),
            apiClient.get("/sensors/count"),
            apiClient.get("/alerts"),
          ]);

        if (isMounted) {
          setLatest(latestRes.data);
          setHistory(historyRes.data);
          setCount(countRes.data.count);
          setAlerts(alertsRes.data);
        }
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();
    const interval = setInterval(loadData, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
  const ws = new WebSocket("ws://127.0.0.1:8000/ws/sensors");

  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);

    if (message.type === "sensor") {
      setLatest(message.data);
      setHistory((prev) => [...prev, message.data]);
      setCount((prev) => prev + 1);
    }

    if (message.type === "alert") {
      setAlerts((prev) => [message.data, ...prev]);
    }
  };

  ws.onerror = (err) => {
    console.error("WebSocket error:", err);
  };

  return () => {
    ws.close();
  };
}, []);

  if (loading) {
    return (
      <Container>
        <Typography variant="h6">Loading dashboard...</Typography>
      </Container>
    );
  }

  <Typography
  variant="h6"
  sx={{
    mb: 3,
    fontWeight: "bold",
    color: alerts.length > 0 ? "error.main" : "success.main",
  }}
>
  System Status: {alerts.length > 0 ? "CRITICAL 🚨" : "NORMAL ✅"}
</Typography>

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Sensor Dashboard
      </Typography>

      {/* Top Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <StatCard title="Total Messages" value={count} />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <StatCard title="Active Alerts" value={alerts.length} />
        </Grid>
      </Grid>

      {/* Latest Reading */}
      {latest && (
        <>
          <Typography variant="h6" gutterBottom>
            Latest Sensor Reading
          </Typography>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid size={{ xs: 6, md: 2 }}>
              <StatCard title="Temperature" value={latest.temperature} />
            </Grid>
            <Grid size={{ xs: 6, md: 2 }}>
              <StatCard title="Humidity" value={latest.humidity} />
            </Grid>
            <Grid size={{ xs: 6, md: 2 }}>
              <StatCard title="Voltage" value={latest.voltage} />
            </Grid>
            <Grid size={{ xs: 6, md: 2 }}>
              <StatCard title="Current" value={latest.current} />
            </Grid>
            <Grid size={{ xs: 6, md: 2 }}>
              <StatCard title="Pressure" value={latest.pressure} />
            </Grid>
          </Grid>
        </>
      )}

      {/* Temperature Chart */}
      {history.length > 0 && (
        <>
          <Typography variant="h6" sx={{ mt: 4 }}>
            Temperature Trend
          </Typography>

          <SensorChart
            data={history}
            dataKey="temperature"
            title="Temperature Over Time"
          />
        </>
      )}
    </Container>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  highlight?: boolean;
}

function StatCard({ title, value, highlight }: StatCardProps) {
  return (
    <Card
      elevation={3}
      sx={{
        border: highlight ? "2px solid red" : "none",
        animation: highlight ? "pulse 1s infinite" : "none",
      }}
    >
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          {title}
        </Typography>

        <Typography variant="h5" fontWeight="bold">
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}