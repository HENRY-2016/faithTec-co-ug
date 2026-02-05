import React, { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../utilities/APIS';
import {
Table, TableBody, TableCell, TableContainer, TableHead,
TableRow, Paper, Button, IconButton, Typography, Avatar
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Link } from 'react-router-dom';

const ProductList = () => {
const [products, setProducts] = useState([]);

useEffect(() => {
    fetchProducts();
}, []);

const fetchProducts = async () => {
    try {
    const response = await getProducts();
    setProducts(response.data);
    } catch (error) {
    console.error('Error fetching products:', error);
    }
};

const handleDelete = async (id) => {
    try {
    await deleteProduct(id);
    fetchProducts();
    } catch (error) {
    console.error('Error deleting product:', error);
    }
};

return (
    <div>
    <Typography variant="h4" gutterBottom>
        Products
    </Typography>
    <Button 
        variant="contained" 
        color="primary" 
        component={Link} 
        to="/products/new"
        style={{ marginBottom: '20px' }}
    >
        Add New Product
    </Button>
    
    <TableContainer component={Paper}>
        <Table>
        <TableHead>
            <TableRow>
            <TableCell>Image</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Description</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Rating</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Actions</TableCell>
            </TableRow>
        </TableHead>
        <TableBody>
            {products.map((product) => (
            <TableRow key={product.id}>
                <TableCell>
                <Avatar 
                    alt={product.name} 
                    src={`/images/${product.image}`} 
                    variant="square"
                />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.description}</TableCell>
                <TableCell>${product.price.toFixed(2)}</TableCell>
                <TableCell>{product.rating}</TableCell>
                <TableCell>{product.category?.name}</TableCell>
                <TableCell>
                <IconButton 
                    component={Link} 
                    to={`/products/${product.id}/edit`} 
                    color="primary"
                >
                    <EditIcon />
                </IconButton>
                <IconButton 
                    onClick={() => handleDelete(product.id)} 
                    color="secondary"
                >
                    <DeleteIcon />
                </IconButton>
                </TableCell>
            </TableRow>
            ))}
        </TableBody>
        </Table>
    </TableContainer>
    </div>
);
};

export default ProductList;