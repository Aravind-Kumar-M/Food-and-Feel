import React, { useEffect, useState } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Alert from "@mui/material/Alert";
import Skeleton from "@mui/material/Skeleton";
import PaginationBar from "../components/PaginationBar";

const PAGE_SIZE = 4;

const Info = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  // lifecycle with hooks + HTTP fetch
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch("/foods.json")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) { 
          setFoods(data.foods || []);
          setLoading(false);
        }
      })
      .catch(() => setLoading(false));
    return () => { cancelled = true; }; // cleanup
  }, []);

  const start = (page - 1) * PAGE_SIZE;
  const pageItems = foods.slice(start, start + PAGE_SIZE);
  const count = Math.max(1, Math.ceil(foods.length / PAGE_SIZE));

  return (
    <Container className="page">
      <Typography variant="h4" gutterBottom className="center">
        Info: Why Healthy Eating Matters
      </Typography>

      <Typography variant="body1" sx={{ maxWidth: 800, mx: "auto", mb: 3 }} className="center">
        Healthy foods provide energy for play and learning. This page fetches food
        examples (client-side HTTP) and paginates them.
      </Typography>

      {loading ? (
        <Grid container spacing={2}>
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <Grid item xs={12} sm={6} key={i}>
              <Skeleton variant="rounded" height={72} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <>
          {pageItems.length === 0 ? (
            <Alert severity="info">No foods found.</Alert> // conditional rendering
          ) : (
            <Grid container spacing={2}>
              {pageItems.map((f) => (
                <Grid item xs={12} sm={6} key={f.id}> {/* keys */}
                  <Alert severity={f.isHealthy ? "success" : "warning"}>
                    <strong>{f.name}</strong> — {f.type} • {f.isHealthy ? "Healthy" : "Not so healthy"}
                  </Alert>
                </Grid>
              ))}
            </Grid>
          )}
          <PaginationBar page={page} count={count} onChange={setPage} />
          <Chip label={`Total: ${foods.length}`} sx={{ mt: 1 }} />
        </>
      )}
    </Container>
  );
};

export default Info;
