import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { registerUser, signInWithGoogle } from "../api";
import backgroundImage from "../assets/login-bg.jpg";

export default function Register({ onRegisterSuccess, onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async () => {
    try {
      await registerUser(email, password, name);
      alert("✅ Kayıt başarılı! Artık giriş yapabilirsiniz.");
      onRegisterSuccess();
    } catch (err) {
      console.error(err);
      setError("❌ Kayıt başarısız! Bu e-posta zaten kayıtlı olabilir.");
    }
  };

  const handleGoogleRegister = async () => {
    try {
      await signInWithGoogle();
      alert("✅ Google ile giriş başarılı!");
      onRegisterSuccess();
    } catch (err) {
      console.error(err);
      setError("❌ Google ile kayıt başarısız!");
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
        justifyContent: "flex-start",
        alignItems: "flex-end",
        pl: 33,
        pb: 15,
      }}
    >
      <Box
        sx={{
          width: 420,         // enine genişletildi
          p: 2.5,             // iç boşluk biraz daraltıldı
          borderRadius: 2,
          boxShadow: 3,
          textAlign: "center",
          bgcolor: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <Typography variant="h6" mb={1}>
          📝 Kayıt Ol
        </Typography>

        <Box display="flex" gap={1}>
          <TextField
            label="İsim"
            fullWidth
            size="small"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label="E-posta"
            fullWidth
            size="small"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Box>

        <TextField
          label="Şifre"
          type="password"
          fullWidth
          size="small"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <Typography color="error" fontSize={13} mt={1}>
            {error}
          </Typography>
        )}

        <Button
          variant="contained"
          fullWidth
          size="small"
          sx={{ mt: 2, py: 1 }}
          onClick={handleRegister}
        >
          Kayıt Ol
        </Button>

        <Button
          variant="outlined"
          fullWidth
          size="small"
          sx={{ mt: 1.5, py: 1 }}
          onClick={handleGoogleRegister}
        >
          Google ile Kayıt Ol
        </Button>

        <Typography mt={2} fontSize={13}>
          Zaten hesabın var mı?{" "}
          <Button variant="text" size="small" onClick={onSwitchToLogin}>
            Giriş Yap
          </Button>
        </Typography>
      </Box>
    </Box>
  );
}
