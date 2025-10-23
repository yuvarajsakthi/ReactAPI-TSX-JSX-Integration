import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GetDoctors, DeleteDoctor } from "../api/Doctor.api";
import { tokenstore } from "../auth/tokenstore";
import {
  Box,
  Button,
  CircularProgress,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const DoctorPage = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  const fetchDoctors = async () => {
    setLoading(true);
    try {
      const data = await GetDoctors();
      setDoctors(Array.isArray(data) ? data : data.doctors || []);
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

  const handleDelete = async (id) => {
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

  const handleEdit = (doctor) => {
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
        <Box textAlign="right" mb={2}>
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
        <TableContainer component={Paper} sx={{ mt: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#1976d2" }}>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Name
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Specialization
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Hospital ID
                </TableCell>
                {userRole?.toLowerCase() === "admin" && (
                  <TableCell
                    align="center"
                    sx={{ color: "white", fontWeight: "bold" }}
                  >
                    Actions
                  </TableCell>
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {doctors.map((doctor) => (
                <TableRow key={doctor.doctorId} hover>
                  <TableCell>{doctor.name}</TableCell>
                  <TableCell>{doctor.specialization}</TableCell>
                  <TableCell>{doctor.hospitalId}</TableCell>
                  {userRole?.toLowerCase() === "admin" && (
                    <TableCell align="center">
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
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default DoctorPage;
