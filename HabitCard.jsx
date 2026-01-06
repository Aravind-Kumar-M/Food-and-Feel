import React from "react";
import { Card, CardContent, Typography, Button, Stack } from "@mui/material";

const HabitCard = ({ habit, onRemove }) => {
  if (!habit) return null; // Safety check

  return (
    <Card variant="outlined" sx={{ p: 1 }}>
      <CardContent>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography>{habit.text}</Typography>
          <Button size="small" color="error" onClick={onRemove}>
            Remove
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default HabitCard;
