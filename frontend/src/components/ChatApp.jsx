import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import SendIcon from "@mui/icons-material/Send";
import {
  Alert,
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Snackbar,
  TextField,
  Toolbar,
  Typography
} from "@mui/material";
import { useEffect, useState } from "react";
import { auth, logoutUser } from "../api";
import CartModal from "../components/CartModal";
import CombinationScene from "../components/CombinationScene";
import ProductCard from "../components/ProductCard";
import useSpeechRecognition from "../hooks/useSpeechRecognition"; // ✅ Eklenen kısım
import {
  createConversation,
  getConversations,
  listenToMessages, saveMessage, searchProduct
} from "../utils/chatService";

export default function ChatApp() {
  const currentUser = auth.currentUser;
  const userName = currentUser?.displayName || currentUser?.email;

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [conversations, setConversations] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [showCombination, setShowCombination] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [showCartModal, setShowCartModal] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const { transcript, listening, startListening } = useSpeechRecognition(); // ✅ Hook'tan değerleri al

  useEffect(() => {
    if (!auth.currentUser) return;

    getConversations().then(async (convs) => {
      if (convs.length === 0) {
        const newId = await createConversation();
        const newConv = { id: newId, title: "Sohbet 1" };
        setConversations([newConv]);
        setActiveChat(newId);
        await saveMessage(newId, `👋 Hoş geldin ${userName}! Size nasıl yardımcı olabilirim?`, "bot");
        return;
      }

      const updated = convs.map((c, index) => ({
        ...c,
        title: c.title || `Sohbet ${index + 1}`,
      }));

      setConversations(updated);
      setActiveChat(updated[0].id);
    });
  }, []);

  useEffect(() => {
    if (!activeChat) return;
    const unsub = listenToMessages(activeChat, setMessages);
    return () => unsub();
  }, [activeChat]);

  useEffect(() => {
    if (transcript) {
      setInput(transcript);
      handleSend(transcript); // ✅ Konuşma bitince mesaj gönder
    }
  }, [transcript]);

  const handleAddToCombination = (product) => {
    const modelName = getModelName(product.name);
    if (!modelName) {
      showSnackbar("Bu ürün için model bulunamadı.", "warning");
      return;
    }
    const modelPath = `/models/${modelName}.glb`;
    if (!selectedProducts.find((p) => p.modelPath === modelPath)) {
      setSelectedProducts((prev) => [...prev, { ...product, modelPath }]);
      showSnackbar("Ürün kombineye eklendi.", "success");
    }
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => [...prev, product]);
    showSnackbar("Ürün sepete eklendi.", "success");
  };

  const handleCheckout = () => {
    showSnackbar("✅ Ödeme alındı. Siparişiniz hazırlanıyor!", "success");
    setCartItems([]);
    setShowCartModal(false);
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const getModelName = (productName) => {
    const mapping = {
      "Jordan": "air_jordan",
      "beyaz pantolon": "beyaz_pant",
      "çizgili tişört": "cizgili_tisort",
      "bluz": "crop",
      "siyah": "dsd",
      "prada": "prada_canta",
      "beyaz": "skirt_9",
    };

    const lower = productName.toLowerCase();
    for (const key in mapping) {
      if (lower.includes(key)) {
        return mapping[key];
      }
    }
    return null;
  };

  const handleSend = async (msg = input) => {
    if (!msg.trim() || !activeChat) return;

    const userMessage = msg.trim();
    await saveMessage(activeChat, userMessage, "user");
    setInput("");

    const products = await searchProduct(userMessage);
    if (products.length === 0) {
      await saveMessage(activeChat, "Üzgünüm, uygun ürün bulamadım. 🥲", "bot");
      return;
    }

    await saveMessage(activeChat, "Ürünler bulundu:", "bot");
    await saveMessage(activeChat, JSON.stringify(products), "product");
  };

  const handleNewChat = async () => {
    const newId = await createConversation();
    if (!newId) return;

    const title = `Sohbet ${conversations.length + 1}`;
    const newConv = { id: newId, title };

    setConversations((prev) => [newConv, ...prev]);
    setActiveChat(newId);
    setMessages([]);
    setSelectedProducts([]);
    setShowCombination(false);

    await saveMessage(newId, `👋 Hoş geldin ${userName}! Sana nasıl yardımcı olabilirim?`, "bot");
  };

  const handleLogout = async () => {
    await logoutUser();
    showSnackbar("Çıkış yapıldı.", "info");
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  return (
    <Box display="flex" height="100vh" bgcolor="#f5f7fb">
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box display="flex" alignItems="center">
            <IconButton
              color="inherit"
              edge="start"
              onClick={() => setDrawerOpen(!drawerOpen)}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" noWrap>
              🛍️ VIRA
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap={2}>
            {currentUser && (
              <Typography variant="body1">
                👤 {userName}
              </Typography>
            )}

            <Button
              variant="outlined"
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={handleLogout}
            >
              Çıkış
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="persistent"
        open={drawerOpen}
        sx={{
          width: 250,
          flexShrink: 0,
          "& .MuiDrawer-paper": { width: 250, boxSizing: "border-box" },
        }}
      >
        <Toolbar />
        <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
          <Typography variant="h6">💬 Sohbetler</Typography>
          <IconButton color="primary" onClick={handleNewChat}>
            <AddIcon />
          </IconButton>
        </Box>
        <Divider />
        <List>
          {conversations.map((chat, index) => (
            <ListItem
              key={chat.id}
              button
              selected={activeChat === chat.id}
              onClick={() => setActiveChat(chat.id)}
            >
              <ListItemText primary={chat.title || `Sohbet ${index + 1}`} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box
        flex={1}
        display="flex"
        flexDirection="column"
        ml={drawerOpen ? "250px" : "0"}
        maxWidth="1000px"
        mx="auto"
      >
        <Toolbar />
        <Box flex={1} p={3} overflow="auto">
                {messages.map((msg, i) => {
            if (msg.sender === "user" || msg.sender === "bot") {
              return (
                <Box
                  key={i}
                  display="flex"
                  justifyContent={msg.sender === "user" ? "flex-end" : "flex-start"}
                  mb={1.5}
                >
                  <Box
                    p={1.5}
                    borderRadius={2}
                    maxWidth="60%"
                    bgcolor={msg.sender === "user" ? "#1976d2" : "#e0e0e0"}
                    color={msg.sender === "user" ? "white" : "black"}
                    boxShadow={2}
                  >
                    {msg.text}
                  </Box>
                </Box>
              );
            } else if (msg.sender === "product") {
              const parsed = JSON.parse(msg.text);
              return (
                <Box key={i} mt={1.5}>
                  {parsed.map((product, j) => (
                    <ProductCard
                      key={`${i}-${j}`}
                      product={product}
                      onAddToCombination={handleAddToCombination}
                      onAddToCart={handleAddToCart}
                    />
                  ))}
                </Box>
              );
            }
          })}

          {(selectedProducts.length > 0 || cartItems.length > 0) && (
            <Box display="flex" gap={2} mt={3}>
              {selectedProducts.length > 0 && (
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() => setShowCombination(true)}
                >
                  Manken Üzerinde Gör
                </Button>
              )}
              {cartItems.length > 0 && (
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => setShowCartModal(true)}
                >
                  Sepeti Görüntüle
                </Button>
              )}
            </Box>
          )}

          {showCombination && (
            <CombinationScene
              products={selectedProducts}
              onClose={() => setShowCombination(false)}
            />
          )}
        </Box>

        <Divider />
        <Box display="flex" p={2} gap={1}>
  <TextField
    variant="outlined"
    fullWidth
    placeholder="Mesajınızı yazın..."
    value={input}
    onChange={(e) => setInput(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && handleSend()}
  />

  {/* 📷 Kamera Butonu */}
  <Button
    variant="outlined"
    sx={{
      borderRadius: 2,
      minWidth: "56px",
      minHeight: "56px",
      color: "#9c27b0",
      borderColor: "#9c27b0",
      "&:hover": {
        backgroundColor: "#f3e5f5",
        borderColor: "#8e24aa",
        color: "#8e24aa",
      },
    }}
    onClick={() => alert("📷 Görsel arama yakında")}
  >
    <span style={{ fontSize: "24px" }}>📷</span>
  </Button>

  {/* 🎙 Mikrofon Butonu */}
  <Button
    variant="outlined"
    onClick={startListening}
    sx={{
      borderRadius: 2,
      minWidth: "56px",
      minHeight: "56px",
      color: listening ? "#ab47bc" : "#9c27b0",
      borderColor: listening ? "#ab47bc" : "#9c27b0",
      "&:hover": {
        backgroundColor: "#f3e5f5",
        borderColor: "#8e24aa",
        color: "#8e24aa",
      },
    }}
  >
    <span style={{ fontSize: "24px" }}>🎙</span>
  </Button>

  {/* ➤ Gönder Butonu */}
  <Button
    variant="contained"
    color="primary"
    onClick={handleSend}
    sx={{
      borderRadius: 2,
      minWidth: "56px",
      minHeight: "56px",
    }}
  >
    <SendIcon sx={{ fontSize: 24 }} />
  </Button>
</Box>



      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <CartModal
        open={showCartModal}
        onClose={() => setShowCartModal(false)}
        cartItems={cartItems}
        onCheckout={handleCheckout}
      />
    </Box>
  );
}

