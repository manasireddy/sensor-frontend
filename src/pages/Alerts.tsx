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
import type { Alert } from "../types/alert";

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    let isMounted = true;

    const loadAlerts = async () => {
      try {
        const res = await apiClient.get("/alerts");
        if (isMounted) {
          setAlerts(res.data);
        }
      } catch (error) {
        console.error("Error fetching alerts:", error);
      }
    };

    loadAlerts();

    const interval = setInterval(loadAlerts, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Alerts
      </Typography>

      <Grid container spacing={3}>
        {alerts.length === 0 ? (
          <Typography>No active alerts</Typography>
        ) : (
          alerts.map((alert) => (
            <Grid key={alert.id} size={{ xs: 12, md: 6 }}>
              <Card elevation={3}>
                <CardContent>
                  <Box>
                    <Typography variant="h6" color="error">
                      Alert ID: {alert.id}
                    </Typography>
                    <Typography variant="body2">
                      {JSON.stringify(alert)}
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