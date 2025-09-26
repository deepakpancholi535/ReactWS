import React from "react";
import { TextField, Button, CircularProgress, Stack } from "@mui/material";

function WeatherForm({ city, setCity, getWeather, loading }) {
  return (
    <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 3 }}>
      <TextField
        label="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        variant="outlined"
        size="small"
        onKeyPress={(e) => e.key === "Enter" && getWeather()}
      />
      <Button
        variant="contained"
        color="primary"
        onClick={getWeather}
        disabled={loading}
      >
        {loading ? <CircularProgress size={20} /> : "Search"}
      </Button>
    </Stack>
  );
}

export default WeatherForm;
