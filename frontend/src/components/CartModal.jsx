import {
    Box,
    Button,
    Divider,
    List,
    ListItem,
    ListItemText,
    Modal,
    Typography,
} from "@mui/material";

export default function CartModal({ open, onClose, cartItems, onCheckout }) {
  const total = cartItems.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          bgcolor: "background.paper",
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
          minWidth: 300,
        }}
      >
        <Typography variant="h6" gutterBottom>
          🛒 Sepetiniz
        </Typography>

        <Divider sx={{ mb: 2 }} />

        {cartItems.length === 0 ? (
          <Typography>Sepetiniz boş.</Typography>
        ) : (
          <>
            <List>
              {cartItems.map((item, i) => (
                <ListItem key={i} disablePadding>
                  <ListItemText
                    primary={item.name}
                    secondary={`${item.price} TL`}
                  />
                </ListItem>
              ))}
            </List>

            <Divider sx={{ my: 2 }} />

            <Typography variant="subtitle1">
              Toplam: <strong>{total} TL</strong>
            </Typography>

            <Box display="flex" justifyContent="flex-end" gap={1} mt={3}>
              <Button variant="outlined" onClick={onClose}>
                Kapat
              </Button>
              <Button variant="contained" color="primary" onClick={onCheckout}>
                Ödemeyi Tamamla
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Modal>
  );
}
