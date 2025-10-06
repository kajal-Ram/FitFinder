import React from "react";
import { useNavigate } from "react-router-dom";
import { Button, Container, Typography, Stack } from "@mui/material";
import DescriptionIcon from "@mui/icons-material/Description";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import BarChartIcon from "@mui/icons-material/BarChart";
import PersonIcon from "@mui/icons-material/Person";

function HomePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  };

  return (
    <Container
      maxWidth="sm"
      style={{
        textAlign: "center",
        marginTop: "60px",
        padding: "20px",
        borderRadius: "12px",
        background: "#f5f5f5",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      }}
    >
      <Typography variant="h4" gutterBottom style={{ fontWeight: "bold" }}>
        🚀 FitFinder Dashboard
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Choose an option to get started
      </Typography>

      <Stack spacing={2} mt={4}>
        <Button
          variant="contained"
          color="secondary"
          startIcon={<DescriptionIcon />}
          onClick={() => navigate("/jd")}
        >
          Job Description
        </Button>

        <Button
          variant="contained"
          style={{ backgroundColor: "#1976d2" }}
          startIcon={<UploadFileIcon />}
          onClick={() => navigate("/upload")}
        >
          Resume Upload
        </Button>

        <Button
          variant="contained"
          style={{ backgroundColor: "#2e7d32" }}
          startIcon={<BarChartIcon />}
          onClick={() => navigate("/results")}
        >
          Results / Ranking
        </Button>

        <Button
          variant="contained"
          style={{ backgroundColor: "#9c27b0" }}
          startIcon={<PersonIcon />}
          onClick={() => navigate("/candidate")}
        >
          Candidate Detail
        </Button>

        <Button
          variant="contained"
          style={{ backgroundColor: "#f44336" }}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Stack>
    </Container>
  );
}

export default HomePage;
