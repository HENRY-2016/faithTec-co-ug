import React, { useState, useEffect } from 'react';
import {
Table, TableBody, TableCell, TableContainer, TableHead,
TableRow, Paper, Button, IconButton, Typography
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Link } from 'react-router-dom';
import { getCategories ,deleteCategory} from '../utilities/APIS';
import CategoryForm from './CategoryForm';

const CategoryList = () => {
    const [categories, setCategories] = useState([]);
    const [currentView,setCurrentView] = useState("LISTING");

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
        const response = await getCategories ();
        setCategories(response.data);
        } catch (error) {
        console.error('Error fetching categories:', error);
        }
    };

    const handleDelete = async (id) => {
        try {
        await deleteCategory(id);
        fetchCategories();
        } catch (error) {
        console.error('Error deleting category:', error);
        }
    };

    const handleListing = ()=>{
        setCurrentView("LISTING")
    }
    const handleAdding = ()=>{
        setCurrentView("ADDING")
    }

return (
    <div>
        <Typography variant="h4" gutterBottom>
            Categories
        </Typography>

        <Button
            variant="contained"
            color="primary"
            component={Link}
            to="/categories/new"
            style={{ marginBottom: '20px' }}
        >
            Add New Category
        </Button>

        <TableContainer component={Paper}>
            <Table>
            <TableHead>
                <TableRow>
                <TableCell>Code</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Products Count</TableCell>
                <TableCell>Actions</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {categories.map((category) => (
                <TableRow key={category.id}>
                    <TableCell>{category.code}</TableCell>
                    <TableCell>{category.name}</TableCell>
                    <TableCell>{category.products ? category.products.length : 0}</TableCell>
                    <TableCell>
                    <IconButton 
                        component={Link} 
                        to={`/categories/${category.id}/edit`} 
                        color="primary"
                    >
                        <EditIcon />
                    </IconButton>
                    <IconButton 
                        onClick={() => handleDelete(category.id)} 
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

export default CategoryList;