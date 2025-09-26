import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";
import { Container, Typography, Stack, Button } from "@mui/material";

// Import components
import Stopwatch from "./components/Stopwatch";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import WeatherForm from "./components/WeatherForm";
import WeatherCard from "./components/WeatherCard";

// ---- Task Page Wrapper ----
const TaskPage = () => {
  // Initial state with some example tasks to show the functionality
  const [tasks, setTasks] = React.useState([
    { id: 1, text: "Finish the project report", completed: false },
    { id: 2, text: "Go for a run", completed: false },
    { id: 3, text: "Buy groceries", completed: true },
  ]);

  const addTask = (text) => {
    if (text.trim()) {
      setTasks([
        ...tasks,
        { id: Date.now(), text: text.trim(), completed: false },
      ]);
    }
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  };

  // Filter tasks into two separate lists
  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        My To-Do List 📝
      </Typography>
      <TaskInput onAdd={addTask} />

      {/* Render the list of pending tasks */}
      <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
        Tasks
      </Typography>
      <TaskList
        tasks={pendingTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />

      {/* Render the list of completed tasks only if there are any */}
      {completedTasks.length > 0 && (
        <>
          <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
            Completed ✔️
          </Typography>
          <TaskList
            tasks={completedTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        </>
      )}
    </Container>
  );
};

// ---- Weather Page ----
const WeatherPage = () => {
  const [city, setCity] = React.useState("");
  const [weather, setWeather] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  
  // IMPORTANT: Remember to create a .env file for your API key
  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

  const getWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    setWeather(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city.trim()}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) {
        throw new Error(res.status === 404 ? "City not found" : "Failed to fetch");
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Weather App
      </Typography>
      <WeatherForm
        city={city}
        setCity={setCity}
        getWeather={getWeather}
        loading={loading}
      />
      {error && <Typography color="error">{error}</Typography>}
      {weather && <WeatherCard weather={weather} />}
    </Container>
  );
};

// ---- Home Page ----
const Home = () => (
  <Container maxWidth="sm" sx={{ mt: 6, textAlign: "center" }}>
    <Typography variant="h4" gutterBottom color="primary">
      Deepak Pancholi
    </Typography>
    <Stack spacing={2}>
      <Button component={Link} to="/stopwatch" variant="contained">
        Stopwatch
      </Button>
      <Button component={Link} to="/tasks" variant="contained">
        Task List
      </Button>
      <Button component={Link} to="/weather" variant="contained">
        Weather App
      </Button>
      {/*<Button component={Link} to="/" variant="outlined" color="secondary">
        Back to Home
      </Button>*/}
    </Stack>
  </Container>
);

// ---- Not Found Page ----
const NotFound = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => navigate("/"), 5000);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <Container maxWidth="sm" sx={{ mt: 6, textAlign: "center" }}>
      <Typography variant="h4" color="error" gutterBottom>
        404 - Page Not Found
      </Typography>
      <Typography variant="body1">
        Redirecting to Home in 5 seconds...
      </Typography>
    </Container>
  );
};

// ---- Main App ----
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stopwatch" element={<Stopwatch />} />
        <Route path="/tasks" element={<TaskPage />} />
        <Route path="/weather" element={<WeatherPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;