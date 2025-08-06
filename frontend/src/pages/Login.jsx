import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { loginUser, signInWithGoogle } from "../api";
import backgroundImage from "../assets/login-bg.jpg"; // 🎯 görseli import ettik

export default function Login({ onLoginSuccess, onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      await loginUser(email, password);
      alert("✅ Giriş başarılı!");
      onLoginSuccess();
    } catch (err) {
      console.error(err);
      setError("❌ Giriş başarısız! Lütfen bilgilerinizi kontrol edin.");
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      alert("✅ Google ile giriş başarılı!");
      onLoginSuccess();
    } catch (err) {
      console.error(err);
      setError("❌ Google ile giriş başarısız!");
    }
  };

  return (
   <Box
  sx={{
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "flex-start", // 👈 sola
    alignItems: "flex-end",       // 👇 alta
    pl:38,                       // sol boşluk
    pb: 6,                        // alt boşluk
  }}
>

      <Box
        sx={{
          width: 350,
          p: 4,
          borderRadius: 3,
          boxShadow: 10,
          textAlign: "center",
          bgcolor: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <Typography variant="h5" mb={2}>
          🔑 Giriş Yap
        </Typography>
        <TextField
          label="E-posta"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Şifre"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <Typography color="error" fontSize={14} mt={1}>
            {error}
          </Typography>
        )}

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2, py: 1 }}
          onClick={handleLogin}
        >
          Giriş Yap
        </Button>

        <Button
          variant="outlined"
          fullWidth
          sx={{ mt: 2, py: 1 }}
          onClick={handleGoogleLogin}
        >
          Google ile Giriş Yap
        </Button>

        <Typography mt={2} fontSize={14}>
          Hesabın yok mu?{" "}
          <Button variant="text" onClick={onSwitchToRegister}>
            Kayıt Ol
          </Button>
        </Typography>
      </Box>
    </Box>
  );
}
