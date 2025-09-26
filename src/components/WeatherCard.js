import React from "react";
import { Paper, Typography, Stack } from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import AcUnitIcon from "@mui/icons-material/AcUnit";

function WeatherCard({ weather }) {
  const getConditionIcon = (main) => {
    switch (main.toLowerCase()) {
      case "clear":
        return <WbSunnyIcon color="warning" sx={{ fontSize: 60 }} />;
      case "clouds":
        return <CloudIcon color="action" sx={{ fontSize: 60 }} />;
      case "snow":
        return <AcUnitIcon color="info" sx={{ fontSize: 60 }} />;
      default:
        return <CloudIcon color="disabled" sx={{ fontSize: 60 }} />;
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, textAlign: "center" }}>
      {getConditionIcon(weather.weather[0].main)}
      <Typography variant="h5" gutterBottom>
        {weather.name}, {weather.sys.country}
      </Typography>
      <Typography variant="h6">{Math.round(weather.main.temp)}°C</Typography>
      <Typography variant="body1" color="text.secondary">
        {weather.weather[0].description}
      </Typography>
      <Stack direction="row" spacing={3} justifyContent="center" sx={{ mt: 2 }}>
        <Typography variant="body2">💧 Humidity: {weather.main.humidity}%</Typography>
        <Typography variant="body2">🌬️ Wind: {Math.round(weather.wind.speed)} m/s</Typography>
      </Stack>
    </Paper>
  );
}

export default WeatherCard;
