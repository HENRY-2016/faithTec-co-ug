import React, { useState, useEffect } from 'react';
import { 
TextField, Button, Typography, Paper, 
FormControl, InputLabel, Select, MenuItem 
} from '@mui/material';

const CategoryForm = ({ initialData, onSubmit, onClose }) => {
const [formData, setFormData] = useState({
    code: '',
    name: ''
});

useEffect(() => {
    if (initialData) {
    setFormData(initialData);
    }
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
        {initialData ? 'Edit Category' : 'Add New Category'}
    </Typography>

    <form onSubmit={handleSubmit}>
        <TextField
        name="code"
        label="Code"
        value={formData.code}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        />

        <TextField
        name="name"
        label="Name"
        value={formData.name}
        onChange={handleChange}
        fullWidth
        required
        margin="normal"
        />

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

export default CategoryForm;