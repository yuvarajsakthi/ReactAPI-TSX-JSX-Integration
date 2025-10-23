import { Link as RouterLink, Outlet, useNavigate } from "react-router-dom";
import { tokenstore } from "../auth/tokenstore";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Stack,
  IconButton,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const Navbar = () => {
  const navigate = useNavigate();
  const userRole = tokenstore.getRole();

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      tokenstore.clearToken();
      navigate("/login", { replace: true });
    }
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "#1976d2" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Left side (Logo / App Name) */}
          <Box display="flex" alignItems="center" gap={1}>
            <LocalHospitalIcon sx={{ fontSize: 28 }} />
            <Typography variant="h6" fontWeight="bold">
              Doctor Management
            </Typography>
          </Box>

          {/* Center (Navigation Links) */}
          <Stack direction="row" spacing={2}>
            <Button
              color="inherit"
              component={RouterLink}
              to="/doctors"
              sx={{
                textTransform: "none",
                fontWeight: 500,
              }}
            >
              Doctors
            </Button>
            {userRole?.toLowerCase() === "admin" && (
              <Button
                color="inherit"
                component={RouterLink}
                to="/create-doctor"
                sx={{ textTransform: "none", fontWeight: 500 }}
              >
                Create Doctor
              </Button>
            )}
          </Stack>

          {/* Right side (Logout) */}
          <IconButton
            color="inherit"
            onClick={handleLogout}
            sx={{
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
            }}
          >
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box sx={{ p: 3 }}>
        <Outlet />
      </Box>
    </>
  );
};

export default Navbar;
