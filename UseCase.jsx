import React from "react";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import HabitCard from "../components/HabitCard";

const habits = [
  { id: 1, title: "Drink Water", detail: "Carry a bottle and sip through the day." },
  { id: 2, title: "Eat the Rainbow", detail: "Add colorful veggies and fruits to plates." },
  { id: 3, title: "Slow Chewing", detail: "Chew 20+ times to help digestion." }
];

const UseCase = () => {
  const handlePick = (name) => {
    alert(`Great! You picked: ${name}`); // event management demo
  };

  return (
    <Container className="page">
      <Typography variant="h4" gutterBottom className="center">
        Use Case: Food & Feelings for Autism
      </Typography>

      <Typography variant="body1" sx={{ maxWidth: 800, mx: "auto", mb: 3 }} className="center">
      This application serves as an innovative and interactive platform designed to promote healthy food habits among individuals of all age groups. In today’s fast-paced world, people often struggle to maintain a balanced diet due to busy schedules, lack of awareness, and easy access to processed foods. The primary goal of this application is to educate users about the importance of nutritious eating and help them make informed choices. It provides personalized meal recommendations based on age, lifestyle, and health goals, ensuring a diet rich in essential nutrients. The app features tools to track daily calorie intake, monitor hydration levels, and suggest healthier alternatives to commonly consumed junk foods. It also integrates engaging content such as quizzes, tips, and visual guides that make learning about nutrition fun and easy. For parents, it offers guidance on preparing wholesome meals for children, while fitness enthusiasts can explore specialized diet plans tailored to their workout routines. By combining technology with practical knowledge, this application empowers users to build long-term healthy eating habits, reduce the risk of lifestyle diseases, and enhance overall well-being.
      </Typography>

      <Grid container spacing={2}>
        {habits.map((h) => (
          <Grid item xs={12} sm={6} md={4} key={h.id}>
            <HabitCard
              title={h.title}
              detail={h.detail}
              onPick={() => handlePick(h.title)}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default UseCase;
