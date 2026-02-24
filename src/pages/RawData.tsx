import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import apiClient from "../api/apiClient";
import type { SensorData } from "../types/sensor";

export default function RawData() {
  const [data, setData] = useState<SensorData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        const res = await apiClient.get("/sensors");
        if (isMounted) {
          setData(res.data);
        }
      } catch (error) {
        console.error("Error fetching raw sensor data:", error);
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

  if (loading) {
    return (
      <Container>
        <Typography variant="h6">Loading sensor data...</Typography>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Raw Sensor Data
      </Typography>

      <Grid container spacing={3}>
        {data.length === 0 ? (
          <Typography>No sensor data available</Typography>
        ) : (
          data.map((item) => (
            <Grid key={item.id} size={{ xs: 12, md: 6 }}>
              <Card elevation={3}>
                <CardContent>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Sensor ID: {item.id}
                    </Typography>

                    <Typography variant="body2">
                      Temperature: {item.temperature}
                    </Typography>

                    <Typography variant="body2">
                      Humidity: {item.humidity}
                    </Typography>

                    <Typography variant="body2">
                      Voltage: {item.voltage}
                    </Typography>

                    <Typography variant="body2">
                      Current: {item.current}
                    </Typography>

                    <Typography variant="body2">
                      Pressure: {item.pressure}
                    </Typography>

                    <Typography variant="caption" color="text.secondary">
                     {item.created_at}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Container>
  );
}