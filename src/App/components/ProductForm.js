import React, { useState, useEffect } from 'react';
import {
TextField, Button, Typography, Paper,
FormControl, InputLabel, Select, MenuItem
} from '@mui/material';
import { getCategories } from '../utilities/APIS';

const ProductForm = ({ initialData, onSubmit,onClose }) => {
const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    rating: '',
    category_id: ''
});
const [categories, setCategories] = useState([]);

useEffect(() => {
    if (initialData) {
    setFormData(initialData);
    }

    const fetchCategories = async () => {
    try {
        const response = await getCategories();
        setCategories(response.data);
    } catch (error) {
        console.error('Error fetching categories:', error);
    }
    };

    fetchCategories();
}, [initialData]);

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
    ...prev,
    [name]: value
    }));
};

const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
};

return (
    <Paper style={{ padding: '20px', marginTop: '20px' }}>
    <Typography variant="h6" gutterBottom>
        {initialData ? 'Edit Product' : 'Add New Product'}
    </Typography>
    <form onSubmit={handleSubmit}>
        <TextField
        name="name"
        label="Name"
        value={formData.name}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        />
        <TextField
        name="description"
        label="Description"
        value={formData.description}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        multiline
        rows={3}
        />
        <TextField
        name="price"
        label="Price"
        type="number"
        value={formData.price}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        InputProps={{ inputProps: { min: 0, step: 0.01 } }}
        />
        <TextField
        name="image"
        label="Image File Name"
        value={formData.image}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        />
        <TextField
        name="rating"
        label="Rating (1-5)"
        type="number"
        value={formData.rating}
        onChange={handleChange}
        fullWidth
        margin="normal"
        InputProps={{ inputProps: { min: 1, max: 5, step: 0.1 } }}
        />
        <FormControl fullWidth margin="normal">
        <InputLabel>Category</InputLabel>
        <Select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            required
        >
            {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
                {category.name}
            </MenuItem>
            ))}
        </Select>
        </FormControl>
        <Button 
        type="submit" 
        variant="contained" 
        color="primary" 
        style={{ marginTop: '20px' }}
        >
        {initialData ? 'Update' : 'Create'}
        </Button>
    </form>
     <Button
        variant="contained"
        color="error"
        style={{ marginTop: '20px' }}
        onClick={onClose}
        >
        Close
    </Button>
    </Paper>
);
};

export default ProductForm;