import React, { Component, createRef } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Stack,
  Snackbar,
  Alert,
  Switch,
  FormControlLabel,
  Divider,
  Paper
} from "@mui/material";
import HabitCard from "../components/HabitCard";

class HealthyEatingClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      habits: [],
      newHabit: "",
      snack: "",
      showTips: true,
      randomTip: ""
    };

    this.refUncontrolled = createRef();

    this.tips = [
      "Drink water before meals 💧",
      "Add one veggie to your plate 🥦",
      "Swap soda for fruit-infused water 🍊",
      "Eat breakfast within an hour of waking 🍳",
      "Chew slowly and enjoy each bite 😋"
    ];
  }

  componentDidMount() {
    document.title = "Healthy Eating | Good Habits";
    const saved = JSON.parse(localStorage.getItem("habits") || "[]");
    this.setState({ habits: saved });
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.habits !== this.state.habits) {
      localStorage.setItem("habits", JSON.stringify(this.state.habits));
    }
  }

  addHabit = (text) => {
    if (!text.trim()) return;
    this.setState((prev) => ({
      habits: [...prev.habits, { id: Date.now(), text: text.trim() }],
      snack: "Habit added!",
      newHabit: ""
    }));
  };

  removeHabit = (id) => {
    this.setState((prev) => ({
      habits: prev.habits.filter((h) => h.id !== id)
    }));
  };

  handleRandomTip = () => {
    const t = this.tips[Math.floor(Math.random() * this.tips.length)];
    this.setState({ randomTip: t });
  };

  render() {
    const { habits, newHabit, snack, showTips, randomTip } = this.state;

    return (
      <Container className="page">
        <Typography variant="h4" gutterBottom className="center">
          Healthy Eating — Class Component Version
        </Typography>

        {/* Add Habit Section */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
          >
            <TextField
              label="Add a healthy habit (controlled)"
              value={newHabit}
              onChange={(e) => this.setState({ newHabit: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === "Enter") this.addHabit(newHabit);
              }}
              fullWidth
            />
            <Button variant="contained" onClick={() => this.addHabit(newHabit)}>
              Add
            </Button>
          </Stack>

          {/* Uncontrolled input */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems="center"
            sx={{ mt: 2 }}
          >
            <TextField inputRef={this.refUncontrolled} label="Quick habit" fullWidth />
            <Button
              variant="outlined"
              onClick={() => {
                const v = this.refUncontrolled.current?.value?.trim();
                if (v) {
                  this.addHabit(v);
                  this.refUncontrolled.current.value = "";
                }
              }}
            >
              Add Uncontrolled
            </Button>
          </Stack>

          <FormControlLabel
            sx={{ mt: 1 }}
            control={
              <Switch
                checked={showTips}
                onChange={(_, checked) => this.setState({ showTips: checked })}
              />
            }
            label="Show random tips section"
          />
        </Paper>

        {/* Random Tips Section */}
        {showTips && (
          <Paper sx={{ p: 2, mb: 3 }}>
            <Stack spacing={2} alignItems="center">
              <Button variant="contained" color="secondary" onClick={this.handleRandomTip}>
                Show a Random Healthy Tip
              </Button>
              {randomTip ? (
                <Alert severity="success">
                  <strong>{randomTip}</strong>
                </Alert>
              ) : (
                <Alert severity="info">Click the button to see a tip!</Alert>
              )}
            </Stack>
          </Paper>
        )}

        {/* Habits List */}
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            My Habits (List + Keys)
          </Typography>
          {habits.length === 0 ? (
            <Alert severity="warning">No habits yet. Add one above.</Alert>
          ) : (
            <Stack spacing={2}>
              {habits.map((h) => (
                <HabitCard key={h.id} habit={h} onRemove={() => this.removeHabit(h.id)} />
              ))}
            </Stack>
          )}
        </Paper>

        <Divider sx={{ my: 3 }} />

        {/* Snackbar */}
        <Snackbar
          open={!!snack}
          autoHideDuration={2000}
          onClose={() => this.setState({ snack: "" })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert severity="success" onClose={() => this.setState({ snack: "" })}>
            {snack}
          </Alert>
        </Snackbar>
      </Container>
    );
  }
}

export default HealthyEatingClass;
