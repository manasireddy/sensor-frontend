import { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, Box } from "@mui/material";
import apiClient from "../../api/apiClient";

export default function Navbar() {
  const [totalMessages, setTotalMessages] = useState<number>(0);

  useEffect(() => {
    let isMounted = true;

    const loadCount = async () => {
      try {
        const res = await apiClient.get("/sensors/count");
        if (isMounted) {
          setTotalMessages(res.data.count);
        }
      } catch (error) {
        console.error("Navbar fetch error:", error);
      }
    };

    loadCount();

    const interval = setInterval(loadCount, 5000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Sensor Monitoring System
        </Typography>

        <Box>
          <Typography variant="body1">
            Total Messages: {totalMessages}
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}