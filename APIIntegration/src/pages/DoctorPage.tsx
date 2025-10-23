import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GetDoctors, DeleteDoctor } from "../api/Doctor.api";
import { tokenstore } from "../auth/tokenstore";
import type { DoctorDto } from "../types/Doctor";
import {
  Box,
  Button,
  CircularProgress,
  Typography,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Avatar,
  Stack,
  Paper,
} from "@mui/material";
import Grid from "@mui/material/Grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const DoctorPage = () => {
  const [doctors, setDoctors] = useState<DoctorDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const data = await GetDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
      alert("Failed to load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
    const role = tokenstore.getRole();
    if (role) setUserRole(role);
  }, []);

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );
    if (!confirmDelete) return;

    try {
      await DeleteDoctor(id);
      alert("Doctor deleted successfully");
      fetchDoctors();
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Error deleting doctor");
    }
  };

  const handleEdit = (doctor: DoctorDto) => {
    if (userRole?.toLowerCase() === "admin") {
      navigate(`/update-doctor?id=${doctor.doctorId}`);
    } else {
      alert("Only admins can edit doctor details");
    }
  };

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        👨‍⚕️ Doctors Directory
      </Typography>

      {userRole?.toLowerCase() === "admin" && (
        <Box textAlign="right" mt={4}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ borderRadius: 2 }}
            onClick={() => navigate("/create-doctor")}
          >
            Add New Doctor
          </Button>
        </Box>
      )}
      
      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress />
        </Box>
      ) : doctors.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: "center", mt: 4 }}>
          <Typography variant="h6">No doctors found</Typography>
        </Paper>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {doctors.map((doctor) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={doctor.doctorId}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 4,
                  p: 2,
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-5px)",
                    boxShadow: 6,
                  },
                }}
              >
                <Stack alignItems="center" spacing={2}>
                  <Avatar
                    sx={{
                      width: 72,
                      height: 72,
                      bgcolor: "#1976d2",
                    }}
                  >
                    <LocalHospitalIcon sx={{ fontSize: 40 }} />
                  </Avatar>

                  <CardContent sx={{ textAlign: "center", pt: 0 }}>
                    <Typography variant="h6" fontWeight="bold">
                      {doctor.name}
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {doctor.specialization}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={0.5}>
                      🏥 Hospital ID: {doctor.hospitalId}
                    </Typography>
                  </CardContent>

                  {userRole?.toLowerCase() === "admin" && (
                    <CardActions sx={{ gap: 1 }}>
                      <IconButton
                        color="primary"
                        onClick={() => handleEdit(doctor)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => handleDelete(doctor.doctorId)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </CardActions>
                  )}
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}


    </Box>
  );
};

export default DoctorPage;
