import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Grid, Card, CardMedia, CardContent, Typography, Button, TextField, Paper, Alert, Stack, Box, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({ palette: { mode: 'dark', primary: { main: '#c81ed8' }, background: { paper: '#1a0b33' } } });
const pageStyle = { minHeight: '100vh', py: 3, color: 'white', background: 'radial-gradient(circle at top, #3b0a6b, #0d0620 70%)' };
const cardStyle = { p: 2, border: '1px solid #6d28a8', borderRadius: 3, boxShadow: '0 0 15px #7e22ce66' };

const UserPage=()=>{
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [orderSuccess, setOrderSuccess] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const placeOrder = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:5000/api/orders', {
      customerName,
      address,
      productName: selectedProduct.name,
      price: selectedProduct.price
    });
    setOrderSuccess(res.data);
    setSelectedProduct(null);
    setCustomerName('');
    setAddress('');
  };

  return (
    <ThemeProvider theme={theme}>
    <Box sx={pageStyle}>
    <Container maxWidth={false}>
      <Typography variant="h4" align="center" fontWeight="bold">Shop <Box component="span" color="#e040fb">Products</Box></Typography>
      <Typography align="center" sx={{ mb: 3 }}>Discover the best products at great prices!</Typography>

      {orderSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Order Placed Successfully! Your Order ID is: <b>{orderSuccess.orderId}</b>
        </Alert>
      )}

      {selectedProduct && (
        <Paper sx={{ ...cardStyle, mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Ordering: {selectedProduct.name} (₹{selectedProduct.price})</Typography>
          <Stack component="form" onSubmit={placeOrder} direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField label="Your Name" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required />
            <TextField label="Delivery Address" value={address} onChange={(e) => setAddress(e.target.value)} required />
            <Button type="submit" variant="contained" color="success">Confirm Order</Button>
            <Button variant="outlined" onClick={() => setSelectedProduct(null)}>Cancel</Button>
          </Stack>
        </Paper>
      )}

      <Grid container spacing={3}>
        {products.map((p) => (
          <Grid key={p._id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card sx={{ ...cardStyle, height: '100%', textAlign: 'center' }}>
              <CardMedia component="img" height="180" image={p.image} alt={p.name} sx={{ objectFit: 'contain' }} />
              <CardContent>
                <Typography variant="h6">{p.name}</Typography>
                <Typography color="text.secondary">{p.description}</Typography>
                <Typography variant="h6" color="#e040fb" sx={{ my: 1 }}>₹{p.price}</Typography>
                <Button variant="contained" fullWidth onClick={() => setSelectedProduct(p)}>Order Now</Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
    </Box>
    </ThemeProvider>
  );
}
export default UserPage;