import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Box,
  Paper,
  Button,
  TextField,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Stack,
  CssBaseline,
} from "@mui/material";

const BMI_TABLE = [
  { range: "Lower than 18.5", category: "Underweight", bg: "#8E7CC3" },
  { range: "18.5 up to 25", category: "Optimal", bg: "#6AA84F" },
  { range: "25 up to 30", category: "Overweight", bg: "#FF9900" },
  { range: "30 upwards", category: "Obese", bg: "#CC0000" },
];

const BmiTrackPage = () => {
  const [unit, setUnit] = useState("metric");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalculate = (e) => {
    e.preventDefault();
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight.");
      setResult(null);
      return;
    }

    setError("");
    const bmiValue =
      unit === "metric" ? w / ((h / 100) * (h / 100)) : (w / (h * h)) * 703;

    let category = "Obese";
    let color = "#CC0000";

    if (bmiValue < 18.5) {
      category = "Underweight";
      color = "#8E7CC3";
    } else if (bmiValue < 25) {
      category = "Optimal";
      color = "#6AA84F";
    } else if (bmiValue < 30) {
      category = "Overweight";
      color = "#FF9900";
    }

    setResult({
      bmi: bmiValue.toFixed(1),
      category,
      color,
    });
  };

  const handleReset = () => {
    setHeight("");
    setWeight("");
    setResult(null);
    setError("");
  };

  const scrollToCalculator = () => {
    const el = document.getElementById("bmi-calculator-box");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Box sx={{ backgroundColor: "#F4F7F6", minHeight: "100vh", pb: 6 }}>
      <CssBaseline />

      <AppBar position="static" elevation={0} sx={{ backgroundColor: "#111111" }}>
        <Toolbar>
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            BMI Track
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Paper
          elevation={0}
          sx={{
            backgroundColor: "#117A65",
            color: "#FFFFFF",
            borderRadius: 2,
            py: 5,
            px: 3,
            textAlign: "center",
            mb: 5,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            Welcome to BMI Track
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, color: "#E6F4F1" }}>
            Track your Body Mass Index and understand your health category.
          </Typography>
          <Button
            variant="contained"
            onClick={scrollToCalculator}
            sx={{
              backgroundColor: "#111111",
              color: "#FFFFFF",
              textTransform: "none",
              px: 3,
              py: 1,
              "&:hover": { backgroundColor: "#222222" },
            }}
          >
            Check Your BMI
          </Button>
        </Paper>

        <Box sx={{ mb: 5 }}>
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              color: "#115E59",
              mb: 1.5,
            }}
          >
            What is BMI?
          </Typography>
          <Typography variant="body1" color="#374151" sx={{ mb: 1.5 }}>
            BMI stands for Body Mass Index. It is a simple measurement that uses
            your weight and height to estimate whether your weight is within a
            healthy range.
          </Typography>
          <Typography variant="body1" color="#374151">
            BMI helps you understand your weight in relation to your height.
          </Typography>
        </Box>

        <Paper
          id="bmi-calculator-box"
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: 2,
            border: "1px solid #D5E0DC",
            backgroundColor: "#FFFFFF",
            mb: 5,
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontFamily: 'Georgia, "Times New Roman", serif',
              fontWeight: 700,
              color: "#115E59",
              mb: 3,
            }}
          >
            BMI Calculator
          </Typography>

          <Box component="form" onSubmit={handleCalculate}>
            <Stack spacing={2.5}>
              <TextField
                select
                label="Select Unit"
                value={unit}
                onChange={(e) => {
                  setUnit(e.target.value);
                  setResult(null);
                }}
                fullWidth
              >
                <MenuItem value="metric">Metric (cm & kg)</MenuItem>
                <MenuItem value="imperial">Imperial (inches & lbs)</MenuItem>
              </TextField>

              <TextField
                type="number"
                label={unit === "metric" ? "Height (cm)" : "Height (inches)"}
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                fullWidth
              />

              <TextField
                type="number"
                label={unit === "metric" ? "Weight (kg)" : "Weight (lbs)"}
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                fullWidth
              />

              {error && <Alert severity="error">{error}</Alert>}

              <Stack direction="row" spacing={2}>
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    backgroundColor: "#117A65",
                    textTransform: "none",
                    px: 3,
                    "&:hover": { backgroundColor: "#0E6655" },
                  }}
                >
                  Calculate
                </Button>
                <Button
                  type="button"
                  variant="outlined"
                  onClick={handleReset}
                  sx={{
                    borderColor: "#117A65",
                    color: "#117A65",
                    textTransform: "none",
                  }}
                >
                  Clear
                </Button>
              </Stack>
            </Stack>
          </Box>

          {result && (
            <Box
              sx={{
                mt: 3,
                p: 2.5,
                borderRadius: 2,
                backgroundColor: "#F4F7F6",
                borderLeft: `6px solid ${result.color}`,
              }}
            >
              <Typography variant="h6" fontWeight={700} color="#111827">
                Your BMI: {result.bmi}
              </Typography>
              <Typography
                variant="subtitle1"
                fontWeight={700}
                sx={{ color: result.color }}
              >
                Category: {result.category}
              </Typography>
            </Box>
          )}
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 2,
            border: "1px solid #D5E0DC",
            backgroundColor: "#FFFFFF",
          }}
        >
          <Typography
            variant="h6"
            fontWeight={700}
            align="center"
            color="#1F2937"
            sx={{ mb: 2 }}
          >
            BMI Classification
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#E5E7EB" }}>
                  <TableCell sx={{ fontWeight: 700 }}>BMI</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {BMI_TABLE.map((item) => (
                  <TableRow key={item.category}>
                    <TableCell
                      sx={{
                        backgroundColor: item.bg,
                        color: "#FFFFFF",
                        fontWeight: 600,
                        borderBottom: "2px solid #FFFFFF",
                      }}
                    >
                      {item.range}
                    </TableCell>
                    <TableCell
                      sx={{
                        backgroundColor: item.bg,
                        color: "#FFFFFF",
                        fontWeight: 600,
                        borderBottom: "2px solid #FFFFFF",
                      }}
                    >
                      {item.category}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>
    </Box>
  );
};

export default BmiTrackPage;