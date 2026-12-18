import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Grid, Typography, Paper, Stack, TextField, Button, Table, TableContainer, TableHead, TableBody, TableRow, TableCell, Chip, Select, MenuItem, Box, ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({ palette: { mode: 'dark', primary: { main: '#c81ed8' }, background: { paper: '#1a0b33' } } });
const pageStyle = { minHeight: '100vh', py: 3, color: 'white', background: 'radial-gradient(circle at top, #3b0a6b, #0d0620 70%)' };
const cardStyle = { p: 2, border: '1px solid #6d28a8', borderRadius: 3, boxShadow: '0 0 15px #7e22ce66' };

const statusColor = { 'Order Placed': 'info', Processing: 'warning', Shipped: 'success', 'Out for Delivery': 'secondary', Delivered: 'primary' };

const AdminPage=()=>{
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', image: '' });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    const prodRes = await axios.get('http://localhost:5000/api/products');
    setProducts(prodRes.data);
    const ordRes = await axios.get('http://localhost:5000/api/orders');
    setOrders(ordRes.data);
  };

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:5000/api/products/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post('http://localhost:5000/api/products', form);
    }
    setForm({ name: '', price: '', description: '', image: '' });
    fetchData();
  };

  const handleEdit = (p) => {
    setEditId(p._id);
    setForm({ name: p.name, price: p.price, description: p.description, image: p.image });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchData();
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    await axios.put(`http://localhost:5000/api/orders/${orderId}`, { status: newStatus });
    fetchData();
  };

  return (
    <ThemeProvider theme={theme}>
    <Box sx={pageStyle}>
    <Container maxWidth={false}>
      <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 4 }}>
      <Paper sx={cardStyle}>
        <Typography variant="h5" sx={{ mb: 2 }}>Add New Product</Typography>
        <Stack component="form" onSubmit={handleSubmit} spacing={2}>
          <TextField label="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <TextField label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <TextField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <TextField label="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} required />
          <Button type="submit" variant="contained">{editId ? "Update Product" : "Add Product"}</Button>
        </Stack>
      </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 8 }}>
      <TableContainer component={Paper} sx={cardStyle}>
        <Typography variant="h5" sx={{ mb: 2 }}>All Products</Typography>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell><TableCell>Name</TableCell><TableCell>Price</TableCell><TableCell>Description</TableCell><TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p._id}>
                <TableCell><img src={p.image} alt={p.name} width="50" /></TableCell>
                <TableCell>{p.name}</TableCell>
                <TableCell>₹{p.price}</TableCell>
                <TableCell>{p.description}</TableCell>
                <TableCell>
                  <Button variant="outlined" sx={{ mr: 1 }} onClick={() => handleEdit(p)}>Edit</Button>
                  <Button variant="contained" color="error" onClick={() => handleDelete(p._id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      </Grid>
      </Grid>

      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}>Manage Customer Orders</Typography>
      <TableContainer component={Paper} sx={cardStyle}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order ID</TableCell><TableCell>Customer</TableCell><TableCell>Product</TableCell><TableCell>Price</TableCell><TableCell>Status</TableCell><TableCell>Update Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((o) => (
              <TableRow key={o._id}>
                <TableCell><b>{o.orderId}</b></TableCell>
                <TableCell>{o.customerName}</TableCell>
                <TableCell>{o.productName}</TableCell>
                <TableCell>₹{o.price}</TableCell>
                <TableCell><Chip label={o.status} color={statusColor[o.status]} /></TableCell>
                <TableCell>
                  <Select size="small" value={o.status} onChange={(e) => updateOrderStatus(o.orderId, e.target.value)}>
                    {Object.keys(statusColor).map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
    </Box>
    </ThemeProvider>
  );
}
export default AdminPage;