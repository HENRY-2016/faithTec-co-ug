import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getCategory } from '../utilities/APIS';
import CategoryForm from './CategoryForm';

const CategoryWrapper = ({ onSubmit }) => {
const { id } = useParams();
const [category, setCategory] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchCategory = async () => {
    try {
        const response = await getCategory(id);
        setCategory(response.data);
    } catch (error) {
        console.error('Error fetching category:', error);
    } finally {
        setLoading(false);
    }
    };
    fetchCategory();
}, [id]);

if (loading) return <div>Loading...</div>;
if (!category) return <div>Category not found</div>;

return <CategoryForm initialData={category} onSubmit={(data) => onSubmit(id, data)} />;
};

export default CategoryWrapper;