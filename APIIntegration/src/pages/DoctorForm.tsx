import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import type { PostDoctorDto } from "../types/Doctor";
import { CreateDoctor, UpdateDoctor, GetDoctorById } from "../api/Doctor.api";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Paper,
  Stack,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

const DoctorForm = () => {
  const [doctorName, setDoctorName] = useState("");
  const [doctorSpecialization, setDoctorSpecialization] = useState("");
  const [hospital, setHospital] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });
  const [isEditMode, setIsEditMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const queryParams = new URLSearchParams(location.search);
  const doctorId = queryParams.get("id");

  useEffect(() => {
    const fetchDoctor = async () => {
      if (doctorId) {
        setIsEditMode(true);
        setLoading(true);
        try {
          const doctor = await GetDoctorById(doctorId);
          setDoctorName(doctor.name);
          setDoctorSpecialization(doctor.specialization);
          setHospital(doctor.hospitalId);
        } catch (error) {
          console.error("Failed to fetch doctor:", error);
          setSnackbar({
            open: true,
            message: "Error loading doctor details",
            severity: "error",
          });
        } finally {
          setLoading(false);
        }
      }
    };
    fetchDoctor();
  }, [doctorId]);

  const handleSubmit = async () => {
    if (!doctorName || !doctorSpecialization || !hospital) {
      setSnackbar({
        open: true,
        message: "Please fill all fields",
        severity: "error",
      });
      return;
    }

    const payload: PostDoctorDto = {
      name: doctorName,
      specialization: doctorSpecialization,
      hospitalId: hospital,
    };

    try {
      if (isEditMode && doctorId) {
        await UpdateDoctor(doctorId, payload);
        setSnackbar({
          open: true,
          message: "Doctor updated successfully!",
          severity: "success",
        });
      } else {
        await CreateDoctor(payload);
        setSnackbar({
          open: true,
          message: "Doctor added successfully!",
          severity: "success",
        });
      }
      setTimeout(() => {
        navigate("/doctors");
      }, 1500);
    } catch (error) {
      console.error("Error saving doctor:", error);
      setSnackbar({
        open: true,
        message: "Error saving doctor",
        severity: "error",
      });
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="50vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box display="flex" justifyContent="center" alignItems="center" mt={5}>
      <Paper
        elevation={4}
        sx={{ p: 4, borderRadius: 3, width: "100%", maxWidth: 500 }}
      >
        <Typography
          variant="h5"
          fontWeight="bold"
          textAlign="center"
          gutterBottom
        >
          {isEditMode ? "✏️ Edit Doctor" : "➕ Add Doctor"}
        </Typography>

        <Stack spacing={3} mt={2}>
          <TextField
            label="Doctor Name"
            fullWidth
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
          />

          <TextField
            label="Specialization"
            fullWidth
            value={doctorSpecialization}
            onChange={(e) => setDoctorSpecialization(e.target.value)}
          />

          <TextField
            select
            label="Select Hospital"
            fullWidth
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
          >
            <MenuItem value="">Select Hospital</MenuItem>
            <MenuItem value="HOS001">City Hospital</MenuItem>
            <MenuItem value="HOS002">Green Valley Hospital</MenuItem>
          </TextField>

          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleSubmit}
            sx={{ borderRadius: 2 }}
          >
            {isEditMode ? "Update Doctor" : "Add Doctor"}
          </Button>
        </Stack>
      </Paper>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{ width: "100%" }}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DoctorForm;
