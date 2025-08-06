import { useState } from "react";
import ChatApp from "./components/ChatApp";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  // Kullanıcı giriş yaptıysa ChatApp, yapmadıysa Login/Register ekranı gösterilecek
  return (
    <>
      {!isLoggedIn ? (
        showRegister ? (
          <Register
            onRegisterSuccess={() => setShowRegister(false)}
            onSwitchToLogin={() => setShowRegister(false)}
          />
        ) : (
          <Login
            onLoginSuccess={() => setIsLoggedIn(true)}
            onSwitchToRegister={() => setShowRegister(true)}
          />
        )
      ) : (
        <ChatApp />
      )}
    </>
  );
}

export default App;
