import React, { useState } from 'react';
import axios from 'axios';
import { Container, Box, Typography, Paper, Stack, TextField, Button, Alert, Chip, Stepper, Step, StepLabel, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({ palette: { mode: 'dark', primary: { main: '#c81ed8' }, background: { paper: '#1a0b33' } } });
const pageStyle = { minHeight: '100vh', py: 3, color: 'white', background: 'radial-gradient(circle at top, #3b0a6b, #0d0620 70%)' };
const cardStyle = { p: 3, border: '1px solid #6d28a8', borderRadius: 3, boxShadow: '0 0 15px #7e22ce66' };
const steps = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

const Ordertracking = () => {
  const [orderId, setOrderId] = useState('');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const searchOrder = async (e) => {
    e.preventDefault();
    setOrder(null);
    setError('');
    try {
      const res = await axios.get(`http://localhost:5000/api/orders/${orderId.trim()}`);
      setOrder(res.data);
    } catch (err) {
      setError(err.response?.status === 404 ? 'Order not found. Check your order ID.' : 'Could not reach the server.');
    }
  };

  return (
    <ThemeProvider theme={theme}>
    <Box sx={pageStyle}>
    <Container maxWidth={false}>
      <Typography variant="h4" align="center" fontWeight="bold" sx={{ mb: 3 }}>Track Your Order</Typography>

      <Stack component="form" onSubmit={searchOrder} direction="row" spacing={2} sx={{ mb: 3 }}>
        <TextField label="Enter Order ID (e.g. ORD8389)" value={orderId} onChange={(e) => setOrderId(e.target.value)} fullWidth required />
        <Button type="submit" variant="contained">Search</Button>
      </Stack>

      {error && <Alert severity="error">{error}</Alert>}

      {order && (
        <Paper sx={cardStyle}>
          <Typography variant="h6">Order ID: <Box component="span" color="#e040fb">{order.orderId}</Box></Typography>
          <Typography>Customer: {order.customerName}</Typography>
          <Typography>Product: {order.productName}</Typography>
          <Typography>Price: ₹{order.price}</Typography>
          <Typography>Address: {order.address}</Typography>
          <Chip label={order.status} color="success" sx={{ my: 2 }} />

          <Stepper activeStep={order.status === 'Delivered' ? steps.length : steps.indexOf(order.status)} alternativeLabel>
            {steps.map((s) => (
              <Step key={s}><StepLabel>{s}</StepLabel></Step>
            ))}
          </Stepper>
        </Paper>
      )}
    </Container>
    </Box>
    </ThemeProvider>
  );
};
export default Ordertracking;