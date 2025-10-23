import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { getToken } from "../api/auth.api";
import { tokenstore } from "../auth/tokenstore";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const nav = useNavigate();

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { token, role } = await getToken({ username, password });

      tokenstore.setToken(token);
      tokenstore.setRole(role.roleName ?? null);

      console.log("Token:", tokenstore.getToken());
      console.log("Role:", tokenstore.getRole());

      // if (role.roleName === "Admin") {
      //   nav("/create-doctor", { replace: true });
      // } else {
      //   nav("/doctors", { replace: true });
      // }

      nav("/doctors", { replace: true });
    } catch (err) {
      console.error("Login failed:", err);
      alert("Invalid username or password!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
      }}
    >
      <Card
        sx={{
          width: 360,
          borderRadius: 3,
          boxShadow: 5,
          backgroundColor: "white",
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            align="center"
            fontWeight="bold"
            gutterBottom
          >
            Login
          </Typography>
          <Box
            component="form"
            onSubmit={onSubmit}
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              mt: 2,
            }}
          >
            <TextField
              label="Username"
              variant="outlined"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              fullWidth
              required
            />
            <TextField
              label="Password"
              variant="outlined"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              required
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              disabled={loading}
              sx={{
                mt: 1,
                py: 1.2,
                borderRadius: 2,
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: 600,
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
