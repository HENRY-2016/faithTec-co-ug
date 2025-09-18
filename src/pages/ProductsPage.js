import React, { useState, useEffect } from 'react';
import { 
Container, 
Typography, 
Button, 
Paper, 
TextField,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
IconButton,
Box,
Chip,
Grid,
Slide,
MenuItem,
InputLabel,
FormControl,
Select,
TableContainer,
Table,
TableHead,
TableRow,
TableCell,
TableBody,
TablePagination,
Card,
CardMedia,
CardActions,
Divider,
useTheme
} from '@mui/material';
import { 
Delete, 
Category, 
Search,
Add as AddIcon,
Remove as RemoveIcon,
CloudUpload,
Close as CloseIcon,
FilterList as FilterIcon,
Refresh as RefreshIcon,
Today as TodayIcon,
Edit as EditIcon,
Visibility as ViewIcon,
Storage
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';
import useCustomToast from '../hooks/useToast';
import { APICategoriesNames, APIProductsDelete, APIProductsList, APIProductsStore, APIProductsUpdate, BASE_URL } from '../services/APIs';
import { headers } from '../services/authHelpers';
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../services/Text';
import { formatCreatedAtDate, formatNumberWithComma, getCategoriesNameById, getStatusById, recordsPerPage, statusData } from '../utils/helpers';

const ProductsPage = () => {
    const theme = useTheme();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const [updateId, setUpdateId] = useState('');
    const [postStatus, setPostStatus] = useState('ADD');
    const [pageState, setPageState] = useState({
        pageData: [],
        categoriesData: [],
    });
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(recordsPerPage);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
        name: '',rating: '',price: '',
        originalPrice: '',status: '',
        category: '',description: '',
        longDescription: '',stock: '',
        specifications: [{ key: '', value: '' }],
        productColors: [{ key: '', value: '' }],
        features: [{ data: '' }],
        image: null,
        image1: null,
        image2: null,
        image3: null,
    });
    const [imagePreviews, setImagePreviews] = useState({
        image: null,
        image1: null,
        image2: null,
        image3: null
    });
    const [filters, setFilters] = useState({
        name: '',
        price: '', 
        originalPrice: '',
        status: '',
        category: '',
        dateFrom: '',
        dateTo: ''
    });
    const [errors, setErrors] = useState({
        name: false, 
        rating: false,
        price: false, 
        originalPrice: false,
        status: false,
        category: false,
        description: false,
        longDescription: false,
        stock: false,
    });
    // State for dialogs
    const [filterOptions, setFilterOptions] = useState(false);
    const [openAdd, setOpenAdd] = useState(false);
    const [openView, setOpenView] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
        // Fetch both APIs in parallel
        const [pageRes, catsRes] = await Promise.all([
            axios.get(APIProductsList, { headers }),
            axios.get(APICategoriesNames, { headers }),
        ]);

        // Process locations data
        const prods = Array.isArray(pageRes.data.data) ? pageRes.data.data.reverse() : [];
        const cats = Array.isArray(catsRes.data.data) ? catsRes.data.data.reverse() : [];

        setPageState(prev => ({
            ...prev,
            pageData: prods,
            categoriesData: cats
        }));

        showToast("Success", TEXT_DATA_LOADED, "success");
        } catch (error) {
        let errorMessage = "Failed to load data";

        if (error.response) {
            errorMessage = error.response.data.message || error.message;
        } else if (error.code === "ERR_NETWORK") {
            errorMessage = TEXT_CONNECTION_ERROR;
        }

        setError(errorMessage);
        console.log(errorMessage)
        showToast("Error", errorMessage, "error");
        } finally {
        setLoading(false);
        }
    };

    // Filter based on search term and filters
    const filteredData = pageState.pageData.filter(record => {
        const matchesSearch = searchTerm === '' ||
        record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.originalPrice.toString().includes(searchTerm) ||
        record.price.toString().includes(searchTerm) ||
        record.status.toString().includes(searchTerm) ||
        record.category.toString().includes(searchTerm) ||
        (record.features && record.features.some(f => f.data.toLowerCase().includes(searchTerm.toLowerCase()))) ||
        (record.specifications && Object.values(record.specifications).some(v => v && v.toString().toLowerCase().includes(searchTerm.toLowerCase())));

        // First name filter
        const matchesName = !filters.name ||
        record.name.toLowerCase().includes(filters.name.toLowerCase());
        const matchesOriginalPrice = !filters.originalPrice ||
        record.originalPrice.toString().includes(filters.originalPrice);
        const matchesPrice = !filters.price ||
        record.price.toString().includes(filters.price);
        const matchesStatus = !filters.status ||
        record.status.toString().includes(filters.status);
        const matchesCategory = !filters.category ||
        record.category.toString().includes(filters.category);

        // Date range filter
        let matchesDate = true;
        if (filters.dateFrom) {
        const crecordDate = new Date(record.created_at).toISOString().split('T')[0];
        const filterFromDate = new Date(filters.dateFrom).toISOString().split('T')[0];
        matchesDate = matchesDate && crecordDate >= filterFromDate;
        }

        if (filters.dateTo) {
        const crecordDate = new Date(record.created_at).toISOString().split('T')[0];
        const filterToDate = new Date(filters.dateTo).toISOString().split('T')[0];
        matchesDate = matchesDate && crecordDate <= filterToDate;
        }

        return matchesSearch && matchesName && matchesOriginalPrice &&
        matchesPrice && matchesDate && matchesStatus && matchesCategory;
    });

    // Pagination handlers
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    // Dialog handlers
    const handlefilterOptions = () => setFilterOptions(true);
    const handleCloseOptions = () => setFilterOptions(false);

    const handleOpenAdd = () => {
        setPostStatus("ADD")
        setFormData({
            name: '', rating: '',price: '', originalPrice: '',
            status: '', category: '',description: '',
            longDescription: '', stock: '',
            specifications: [{ key: '', value: '' }],
            productColors: [{ key: '', value: '' }],
            features: [{ data: '' }],
            image: null,image1: null,image2: null,image3: null,
        });
        setImagePreviews({
            image: null,image1: null,image2: null,image3: null,
        });
        setOpenAdd(true);
    }

    const handleCloseAdd = () => {
        setOpenAdd(false);
    };

    const handleOpenView = (record) => {
        setSelectedRecord(record);
        setOpenView(true);
    };

    const handleCloseView = () => setOpenView(false);

    const handleOpenEdit = (record) => {
        setSelectedRecord(record);
        setUpdateId(record.id)
        setPostStatus("UPDATE")
        // Parse specifications if it's a string
        let specificationsData = [{ key: '', value: '' }];
        if (record.specifications) {
            try {
            if (typeof record.specifications === 'string') {
                // Parse string to object and convert to array of key-value pairs
                const parsedSpecs = JSON.parse(record.specifications);
                specificationsData = Object.entries(parsedSpecs).map(([key, value]) => ({ key, value }));
            } else if (typeof record.specifications === 'object') {
                // Convert object to array of key-value pairs
                specificationsData = Object.entries(record.specifications).map(([key, value]) => ({ key, value }));
            }
            } catch (e) {
            console.error("Error parsing specifications:", e);
            specificationsData = [{ key: '', value: '' }];
            }
        }

        let productColorsData = [{ key: '', value: '' }];
        if (record.productColors) {
            try {
            if (typeof record.productColors === 'string') {
                // Parse string to object and convert to array of key-value pairs
                const parsedSpecs = JSON.parse(record.productColors);
                productColorsData = Object.entries(parsedSpecs).map(([key, value]) => ({ key, value }));
            } else if (typeof record.productColors === 'object') {
                // Convert object to array of key-value pairs
                productColorsData = Object.entries(record.productColors).map(([key, value]) => ({ key, value }));
            }
            } catch (e) {
            console.error("Error parsing productColors:", e);
            productColorsData = [{ key: '', value: '' }];
            }
        }
        // Parse features if it's a string
        let featuresData = [{ data: '' }];
        if (record.features) {
            try {
            featuresData = typeof record.features === 'string' 
                ? JSON.parse(record.features) 
                : record.features;
            } catch (e) {
            console.error("Error parsing features:", e);
            featuresData = [{ data: '' }];
            }
        }
        // Set form data
        setFormData({
            name: record.name,
            price: record.price,
            description: record.description,
            rating: record.rating,
            originalPrice: record.originalPrice,
            status: record.status,
            category: record.category,
            stock: record.stock,
            longDescription: record.longDescription || '',
            specifications: specificationsData,
            productColors:productColorsData,
            features: featuresData,
            image: null,image1: null,image2: null,image3: null,
        });
        // Set image previews if images exist
        const previews = {
            image: record.image ? `${BASE_URL+record.image}?${Date.now()}` : null,
            image1: record.image1 ? `${BASE_URL+record.image1}?${Date.now()}` : null,
            image2: record.image2 ? `${BASE_URL+record.image2}?${Date.now()}` : null,
            image3: record.image3 ? `${BASE_URL+record.image3}?${Date.now()}` : null
        };
        setImagePreviews(previews);
        setOpenAdd(true);
    };

    const handleOpenDelete = (record) => {
        setSelectedRecord(record);
        setUpdateId(record.id)
        setPostStatus("DELETE")
        setOpenDelete(true);
    };

    const handleCloseDelete = () => {
        setOpenDelete(false)
    };

    // Image handlers
    const handleImageChange = (e, imageField) => {
        const file = e.target.files[0];
        if (file) {
        setFormData(prev => ({
            ...prev,
            [imageField]: file
        }));
        // Create preview
        const reader = new FileReader();
        reader.onload = () => {
            setImagePreviews(prev => ({
            ...prev,
            [imageField]: reader.result
            }));
        };
        reader.readAsDataURL(file);
        }
    };

    const removeImage = (imageField) => {
        setFormData(prev => ({
        ...prev,
        [imageField]: null
        }));
        setImagePreviews(prev => ({
        ...prev,
        [imageField]: null
        }));
    };

    // Specifications handlers
    const handleSpecificationChange = (index, field, value) => {
        const updatedSpecifications = [...formData.specifications];
        updatedSpecifications[index][field] = value;
        setFormData(prev => ({
        ...prev,
        specifications: updatedSpecifications
        }));
    };

    const addSpecification = () => {
        setFormData(prev => ({
        ...prev,
        specifications: [...prev.specifications, { key: '', value: '' }]
        }));
    };

    const removeSpecification = (index) => {
        if (formData.specifications.length > 1) {
        const updatedSpecifications = [...formData.specifications];
        updatedSpecifications.splice(index, 1);
        setFormData(prev => ({
            ...prev,
            specifications: updatedSpecifications
        }));
        }
    };

    // product colors
    const handleProductColorsChange = (index, field, value) => {
        const updatedproductColors = [...formData.productColors];
        updatedproductColors[index][field] = value;
        setFormData(prev => ({
        ...prev,
        productColors: updatedproductColors
        }));
    };

    const addProductColors = () => {
        setFormData(prev => ({
        ...prev,
        productColors: [...prev.productColors, { key: '', value: '' }]
        }));
    };

    const removeProductColors = (index) => {
        if (formData.productColors.length > 1) {
        const updatedproductColors = [...formData.productColors];
        updatedproductColors.splice(index, 1);
        setFormData(prev => ({
            ...prev,
            productColors: updatedproductColors
        }));
        }
    };
    // Features handlers
    const handleFeatureChange = (index, value) => {
        const updatedFeatures = [...formData.features];
        updatedFeatures[index].data = value;
        setFormData(prev => ({
        ...prev,
        features: updatedFeatures
        }));
    };

    const addFeature = () => {
        setFormData(prev => ({
        ...prev,
        features: [...prev.features, { data: '' }]
        }));
    };

    const removeFeature = (index) => {
        if (formData.features.length > 1) {
        const updatedFeatures = [...formData.features];
        updatedFeatures.splice(index, 1);
        setFormData(prev => ({
            ...prev,
            features: updatedFeatures
        }));
        }
    };


    // Form handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Reset error for this field
        setErrors(prev => ({
        ...prev,
        [name]: false
        }));

        // Field-specific validation
        if (name === 'price' || name === 'originalPrice' || name === 'stock' || name === 'rating') {
        // Check if the input is numeric or empty
        if (value === '' || /^\d+$/.test(value)) {
            setFormData(prev => ({
            ...prev,
            [name]: value
            }));
        } else {
            // Show error and don't update the field with non-numeric value
            setErrors(prev => ({
            ...prev,
            [name]: true
            }));
            showToast("Numeric Error", "Please enter numbers only", "error");
            return;
        }
        } else if (name === 'name' || name === 'description' || name === 'longDescription') {
        // Allow letters, spaces, and common punctuation
        if (value === '' || /^[a-zA-Z\s.,!?'-]*$/.test(value)) {
            setFormData(prev => ({
            ...prev,
            [name]: value
            }));
        } else {
            setErrors(prev => ({
            ...prev,
            [name]: true
            }));
            showToast("Letters Error", "Please enter letters only", "error");
            return;
        }
        } else {
        // For Type field (select) or any other fields
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        }
    };

    // Filter handlers
    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({
        ...prev,
        [name]: value
        }));
    };

    const applyTodayFilter = () => {
        const today = new Date().toISOString().split('T')[0];
        setFilters({
        ...filters,
        dateFrom: today,
        dateTo: today
        });
        handleCloseOptions();
    };

    const clearFilters = () => {
        setFilters({
        name: '', 
        rating: '',
        price: '',
        originalPrice: '',
        status: '',
        category: '',
        stock: '',
        dateFrom: '', 
        dateTo: ''
        });
        setSearchTerm('');
        handleCloseOptions();
    };

    const validateForm = () => {
        const errors = [];
        if (!formData.name.trim()) errors.push('Name is required');
        if (!formData.description.trim()) errors.push('Short Description is required');
        if (!formData.longDescription.trim()) errors.push('Long Description is required');
        if (!String(formData.status || "").trim()) errors.push('Status is required');
        if (!String(formData.price || "").trim()) errors.push('Price is required');
        if (!String(formData.originalPrice || "").trim()) errors.push('Original Price is required');
        if (!String(formData.stock || "").trim()) errors.push('Stock is required');
        if (!String(formData.rating || "").trim()) errors.push('Rating is required');

        // Validate specifications / product colors
        for (let i = 0; i < formData.specifications.length; i++) {
            const spec = formData.specifications[i];
            if (spec.key.trim() && !spec.value.trim()) {
                errors.push(`Specification ${i + 1} has a key but no value`);
            } else if (!spec.key.trim() && spec.value.trim()) {
                errors.push(`Specification ${i + 1} has a value but no key`);
            }
        }

        for (let i = 0; i < formData.productColors.length; i++) {
            const spec = formData.productColors[i];
            if (spec.key.trim() && !spec.value.trim()) {
                errors.push(`Specification ${i + 1} has a key but no value`);
            } else if (!spec.key.trim() && spec.value.trim()) {
                errors.push(`Product Color ${i + 1} has a value but no key`);
            }
        }

        if (errors.length > 0) {
        showToast("Validation Error", errors.join('\n'), "warning");
        return false;
        }
        return true;
    };

    const handleDialogClose = () => {
        setOpenAdd(false);
        setOpenView(false);
        setOpenDelete(false);
        setFilterOptions(false)
    };

    const handleFormDataReset = () => {
        setFormData({
            name: '',rating: '',price: '',originalPrice: '',
            status: '',category: '',description: '',
            longDescription: '',stock: '',
            specifications: [{ key: '', value: '' }],
            productColors: [{ key: '', value: '' }],
            features: [{ data: '' }],
            image: null,image1: null,image2: null,image3: null,
        });
        setImagePreviews({
            image: null,image1: null,image2: null,image3: null
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (postStatus !== "DELETE") {
        if (!validateForm()) return;
        }

        const formDataToSend = new FormData();
        formDataToSend.append('name', formData.name);
        formDataToSend.append('stock', formData.stock);
        formDataToSend.append('status', formData.status);
        formDataToSend.append('price', formData.price);
        formDataToSend.append('description', formData.description);
        formDataToSend.append('longDescription', formData.longDescription);
        formDataToSend.append('rating', formData.rating);
        formDataToSend.append('category', formData.category);
        formDataToSend.append('originalPrice', formData.originalPrice);

        // Convert product colours / specifications array to object and append as JSON
        const specificationsObj = {};
        formData.specifications.forEach(spec => {
            if (spec.key.trim() && spec.value.trim()) {
                specificationsObj[spec.key] = spec.value;
            }
        });
        const productColorsObj = {};
        formData.productColors.forEach(spec => {
            if (spec.key.trim() && spec.value.trim()) {
                productColorsObj[spec.key] = spec.value;
            }
        });

        formDataToSend.append('specifications', JSON.stringify(specificationsObj));
        formDataToSend.append('productColors', JSON.stringify(productColorsObj));
        formDataToSend.append('features', JSON.stringify(formData.features));

        console.log("JSON.stringify(productColorsObj)"+JSON.stringify(productColorsObj))

        // Append all images if they exist
        if (formData.image) formDataToSend.append('image', formData.image);
        if (formData.image1) formDataToSend.append('image1', formData.image1);
        if (formData.image2) formDataToSend.append('image2', formData.image2);
        if (formData.image3) formDataToSend.append('image3', formData.image3);

        // Only append updateId for UPDATE/DELETE operations
        if (postStatus === "UPDATE" || postStatus === "DELETE") {
        formDataToSend.append('updateId', updateId);
        }

        try {
        let apiUrl, method;
        if (postStatus === "ADD") {
            apiUrl = APIProductsStore;
            method = 'post';
        } else if (postStatus === "UPDATE") {
            apiUrl = APIProductsUpdate;
            method = 'post';
        } else if (postStatus === "DELETE") {
            apiUrl = APIProductsDelete;
            method = 'post';
        }

        const response = await axios({
            method,
            url: apiUrl,
            data: formDataToSend,
            headers: {
            ...headers,
            'Content-Type': 'multipart/form-data'
            }
        });

        if (response.data.status === "success") {
            showToast("Success", response.data.message, "success");
            handleFormDataReset();
            handleDialogClose();
            fetchData();
        } else {
            // Handle unexpected success response without data
            showToast("Warning", response.data.message || "Operation completed with warnings", "warning");
        }
        } catch (error) {
        if (error.response) {
            // Server responded with a status code outside 2xx
            const { status, data } = error.response;
            if (status === 422) {
            // Validation errors
            const errors = data.errors || {};
            let errorMessages = [];
            // Format validation errors for display
            for (const field in errors) {
                errorMessages.push(`${field}: ${errors[field].join(', ')}`);
            }
            showToast(
                "Validation Error",
                errorMessages.join('\n') || "Please correct the form errors",
                "error"
            );
            } else if (status === 409) {
            // Conflict - duplicate entry
            showToast("Error", data.message || "This record already exists", "error");
            } else if (status >= 500) {
            // Server errors
            showToast("Server Error", data.message || "Internal server error", "error");
            } else {
            // Other 4xx errors
            showToast("Error", data.message || "Request failed", "error");
            }
        } else if (error.request) {
            // Request was made but no response received
            showToast("Network Error", "No response from server. Please check your connection.", "error");
        } else {
            // Something happened in setting up the request
            showToast("Error", error.message || "An unexpected error occurred", "error");
        }
        // Log full error for debugging
        console.error("API Error:", error);
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
        <Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Typography variant="h6" sx={{
                fontWeight: 'bold',
                color: theme.palette.primary.main
            }}>
                Products Management ( {formatNumberWithComma(pageState.pageData.length)} Total )
            </Typography>
            <Button
                variant="contained"
                color="secondary"
                startIcon={<FilterIcon />}
                onClick={handlefilterOptions}
                sx={{
                textTransform: 'none',
                borderRadius: '8px'
                }}
            >
                View Options
            </Button>
            <Button
                variant="contained"
                color="warning"
                startIcon={<AddIcon />}
                onClick={handleOpenAdd}
                sx={{
                textTransform: 'none',
                borderRadius: '8px'
                }}
            >
                Add New Product
            </Button>
            </Box>
            {/* Search Bar */}
            <Box sx={{ mb: 3, marginTop: 2 }}>
            <Paper sx={{ p: '2px 4px', display: 'flex', alignItems: 'center' }}>
                <TextField
                fullWidth
                variant="outlined"
                placeholder="Search Products by name, price, category, or specifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                    startAdornment: <Search color="action" sx={{ mr: 1 }} />,
                    sx: { border: 'none', '& fieldset': { border: 'none' } }
                }}
                sx={{
                    borderRadius: '50px'
                }}
                />
            </Paper>
            </Box>

            {/* Active Filters Display */}
            {(filters.price || filters.name || filters.dateFrom || filters.dateTo || filters.category || filters.status) && (
            <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {filters.price && (
                <Chip
                    label={`Price: ${filters.price}`}
                    onDelete={() => setFilters(prev => ({ ...prev, price: '' }))}
                    color="primary"
                    variant="outlined"
                />
                )}
                {filters.name && (
                <Chip
                    label={`Name: ${filters.name}`}
                    onDelete={() => setFilters(prev => ({ ...prev, name: '' }))}
                    color="primary"
                    variant="outlined"
                />
                )}
                {filters.category && (
                <Chip
                    label={`Category: ${getCategoriesNameById(filters.category, pageState.categoriesData)}`}
                    onDelete={() => setFilters(prev => ({ ...prev, category: '' }))}
                    color="primary"
                    variant="outlined"
                />
                )}
                {filters.status && (
                <Chip
                    label={`Status: ${getStatusById(filters.status)}`}
                    onDelete={() => setFilters(prev => ({ ...prev, status: '' }))}
                    color="primary"
                    variant="outlined"
                />
                )}
                {filters.dateFrom && (
                <Chip
                    label={`From: ${new Date(filters.dateFrom).toLocaleDateString()}`}
                    onDelete={() => setFilters(prev => ({ ...prev, dateFrom: '' }))}
                    color="primary"
                    variant="outlined"
                />
                )}
                {filters.dateTo && (
                <Chip
                    label={`To: ${new Date(filters.dateTo).toLocaleDateString()}`}
                    onDelete={() => setFilters(prev => ({ ...prev, dateTo: '' }))}
                    color="primary"
                    variant="outlined"
                />
                )}
                <Button
                size="small"
                onClick={clearFilters}
                startIcon={<CloseIcon />}
                sx={{ ml: 1 }}
                >
                Clear All
                </Button>
            </Box>
            )}
        </Paper>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <Paper elevation={2} sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <TableContainer>
                <Table>
                <TableHead>
                    <TableRow sx={{
                    backgroundColor: theme.palette.primary.main,
                    '& th': {
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '0.95rem'
                    }
                    }}>
                    <TableCell>#</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Product</TableCell>
                    <TableCell align="left">Original</TableCell>
                    <TableCell align="left">Price</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell align="center">Stock</TableCell>
                    <TableCell align="center">Actions</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((product, index) => (
                    <TableRow
                        key={index}
                        hover
                        sx={{
                        '&:nth-of-type(odd)': {
                            backgroundColor: theme.palette.action.hover
                        }
                        }}
                    >
                        <TableCell>
                        <Chip
                            label={page * rowsPerPage + index + 1}
                            color="primary"
                            size="small"
                        />
                        </TableCell>
                        <TableCell>{formatCreatedAtDate(product.created_at)}</TableCell>
                        <TableCell sx={{ fontWeight: 'medium' }}>
                        {product.name}
                        </TableCell>
                        <TableCell>
                        <Chip
                            label={formatNumberWithComma(product.originalPrice)}
                            color="success"
                            variant="outlined"
                            size="small"
                        />
                        </TableCell>
                        <TableCell>
                        <Chip
                            label={formatNumberWithComma(product.price)}
                            color="primary"
                            variant="outlined"
                            size="small"
                        />
                        </TableCell>
                        <TableCell>
                        <Chip
                            label={getCategoriesNameById(product.category, pageState.categoriesData)}
                            icon={<Category fontSize="small" />}
                            size="small"
                            color="primary"
                        />
                        </TableCell>
                        <TableCell align="center">
                        <Chip
                            label={formatNumberWithComma(product.stock)}
                            icon={<Storage fontSize="small" />}
                            size="small"
                            sx={{
                            backgroundColor: product.stock > 10 ? 'success.light' :
                                product.stock > 0 ? 'warning.light' : 'error.light',
                            color: 'white'
                            }}
                        />
                        </TableCell>
                        <TableCell align="center">
                        <IconButton
                            edge="end"
                            onClick={() => handleOpenView(product)}
                            color="primary"
                            sx={{
                            '&:hover': {
                                backgroundColor: theme.palette.info.light
                            }
                            }}
                        >
                            <ViewIcon />
                        </IconButton>
                        <IconButton
                            edge="end"
                            onClick={() => handleOpenEdit(product)}
                            color="secondary"
                            sx={{
                            '&:hover': {
                                backgroundColor: theme.palette.success.light
                            }
                            }}
                        >
                            <EditIcon />
                        </IconButton>

                        <IconButton
                            edge="end"
                            onClick={() => handleOpenDelete(product)}
                            color="error"
                            sx={{
                            '&:hover': {
                                backgroundColor: theme.palette.error.light
                            }
                            }}
                        >
                            <Delete />
                        </IconButton>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </TableContainer>
            {/* Pagination */}
            <TablePagination
                rowsPerPageOptions={[5, 10, 25, 50, 100]}
                component="div"
                count={filteredData.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{ mt: 2 }}
            />

            {filteredData.length === 0 && (
                <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                py: 8,
                color: 'text.secondary'
                }}>
                <Search sx={{ fontSize: 60, mb: 2 }} />
                <Typography variant="h6">No products found</Typography>
                <Typography variant="body2">Try adjusting your search query</Typography>
                </Box>
            )}
            </Paper>
        </motion.div>

        {/* Options Dialog */}
        <Dialog
            open={filterOptions}
            onClose={handleCloseOptions}
            TransitionComponent={Transition}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle sx={{ textAlign: 'center' }}>Filter Options</DialogTitle>
            <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, p: 2 }}>
                <Button
                variant="outlined"
                color="primary"
                startIcon={<RefreshIcon />}
                onClick={clearFilters}
                sx={{ textTransform: 'none' }}
                >
                Show All Products
                </Button>

                <Button
                variant="outlined"
                color="primary"
                startIcon={<TodayIcon />}
                onClick={applyTodayFilter}
                sx={{ textTransform: 'none' }}
                >
                Show Today's Products
                </Button>

                <Divider>OR</Divider>

                <Typography variant="subtitle1" sx={{ textAlign: 'center' }}>
                Filter by Categories / Name
                </Typography>

                <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                    name="category"
                    value={filters.category}
                    autoComplete="off"
                    onChange={handleFilterChange}
                    label="Category"
                    required
                >
                    {pageState.categoriesData.map((item, index) => (
                    <MenuItem key={index} value={item.id}>{item.name}</MenuItem>
                    ))}
                </Select>
                </FormControl>

                <TextField
                fullWidth
                label="Name"
                name="name"
                value={filters.name}
                onChange={handleFilterChange}
                />
                <Divider>OR</Divider>

                <Typography variant="subtitle1" sx={{ textAlign: 'center' }}>
                Filter by Prices
                </Typography>

                <TextField
                fullWidth
                label="Price"
                name="price"
                value={filters.price}
                onChange={handleFilterChange}
                />

                <TextField
                fullWidth
                label="Original Price"
                name="originalPrice"
                value={filters.originalPrice}
                onChange={handleFilterChange}
                />

                <Divider>OR</Divider>
                <Typography variant="subtitle1" sx={{ textAlign: 'center' }}>
                Filter by Status
                </Typography>

                <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                    name="status"
                    value={filters.status}
                    autoComplete="off"
                    onChange={handleFilterChange}
                    label="Status"
                    required
                >
                    {statusData.map((item, index) => (
                    <MenuItem key={index} value={item.id}>{item.name}</MenuItem>
                    ))}
                </Select>
                </FormControl>

                <Divider>OR</Divider>

                <Typography variant="subtitle1" sx={{ textAlign: 'center' }}>
                Filter by Date Range
                </Typography>

                <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="From Date"
                    type="date"
                    name="dateFrom"
                    value={filters.dateFrom}
                    onChange={handleFilterChange}
                    InputLabelProps={{ shrink: true }}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="To Date"
                    type="date"
                    name="dateTo"
                    value={filters.dateTo}
                    onChange={handleFilterChange}
                    InputLabelProps={{ shrink: true }}
                    />
                </Grid>
                </Grid>
            </Box>
            </DialogContent>
            <DialogActions>
            <Button
                color="error"
                onClick={handleCloseOptions}
                variant="contained"
            >
                Close
            </Button>
            <Button
                onClick={handleCloseOptions}
                color="primary"
                variant="contained"
            >
                Apply Filters
            </Button>
            </DialogActions>
        </Dialog>

        {/* Add/Edit Dialog */}
        <Dialog
            open={openAdd}
            onClose={handleCloseAdd}
            TransitionComponent={Transition}
            fullWidth
            maxWidth="md"
            scroll="paper"
        >
            <DialogTitle sx={{ textAlign: 'center' }}><b>{postStatus === "ADD" ? "Add New Product" : "Edit Product"}</b></DialogTitle>
            <DialogContent>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="Product Name"
                    name="name"
                    value={formData.name}
                    autoComplete="off"
                    onChange={handleInputChange}
                    error={errors.name}
                    helperText={errors.name ? "Letters only" : ""}
                    required
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="Price - Discount - No Comma "
                    name="price"
                    value={formData.price}
                    autoComplete="off"
                    onChange={handleInputChange}
                    error={errors.price}
                    helperText={errors.price ? "Numbers only" : ""}
                    required
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="Original Price - No Comma"
                    name="originalPrice"
                    value={formData.originalPrice}
                    autoComplete="off"
                    onChange={handleInputChange}
                    error={errors.originalPrice}
                    helperText={errors.originalPrice ? "Numbers only" : ""}
                    required
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="Rating"
                    name="rating"
                    value={formData.rating}
                    autoComplete="off"
                    onChange={handleInputChange}
                    error={errors.rating}
                    helperText={errors.rating ? "Numbers only" : ""}
                    required
                    />
                </Grid>

                <Grid item xs={12} sm={6}>
                    <TextField
                    fullWidth
                    label="Stock"
                    name="stock"
                    value={formData.stock}
                    autoComplete="off"
                    onChange={handleInputChange}
                    error={errors.stock}
                    helperText={errors.stock ? "Numbers only" : ""}
                    required
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                    <InputLabel>Category</InputLabel>
                    <Select
                        name="category"
                        value={formData.category}
                        autoComplete="off"
                        onChange={handleInputChange}
                        label="Category"
                        required
                    >
                        {pageState.categoriesData.map((item, index) => (
                        <MenuItem key={index} value={item.id}>{item.name}</MenuItem>
                        ))}
                    </Select>
                    </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                    <FormControl fullWidth>
                    <InputLabel>Status</InputLabel>
                    <Select
                        name="status"
                        value={formData.status}
                        autoComplete="off"
                        onChange={handleInputChange}
                        label="Status"
                        required
                    >
                        {statusData.map((item, index) => (
                        <MenuItem key={index} value={item.id}>{item.name}</MenuItem>
                        ))}
                    </Select>
                    </FormControl>
                </Grid>

                {/* productColors Section */}
                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                    <b>Product Colors</b>
                    </Typography>
                    {formData.productColors.map((spec, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                        <TextField
                        fullWidth
                        label="Key"
                        value={spec.key}
                        onChange={(e) => handleProductColorsChange(index, 'key', e.target.value)}
                        />
                        <TextField
                        fullWidth
                        label="Value"
                        value={spec.value}
                        onChange={(e) => handleProductColorsChange(index, 'value', e.target.value)}
                        />
                        <IconButton
                        color="error"
                        onClick={() => removeProductColors(index)}
                        disabled={formData.productColors.length === 1}
                        >
                        <RemoveIcon />
                        </IconButton>
                    </Box>
                    ))}
                    <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={addProductColors}
                    sx={{ mt: 1 }}
                    >
                    Add Product Colour
                    </Button>
                </Grid>

                {/* Features Section */}
                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                    <b>Product Features</b>
                    </Typography>
                    {formData.features.map((feature, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <TextField
                        fullWidth
                        label={`Feature ${index + 1}`}
                        value={feature.data}
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        sx={{ mr: 1 }}
                        />
                        <IconButton
                        color="error"
                        onClick={() => removeFeature(index)}
                        disabled={formData.features.length === 1}
                        >
                        <RemoveIcon />
                        </IconButton>
                    </Box>
                    ))}
                    <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={addFeature}
                    sx={{ mt: 1 }}
                    >
                    Add Feature
                    </Button>
                </Grid>


                {/* Image Upload Section */}
                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                    <b>Product Images</b>
                    </Typography>
                    <Grid container spacing={2}>
                    {['image', 'image1', 'image2', 'image3'].map((field, index) => (
                        <Grid item xs={12} sm={6} md={3} key={field}>
                        <Card sx={{ maxWidth: 200 }}>
                            {imagePreviews[field] ? (
                            <>
                                <CardMedia
                                component="img"
                                height="140"
                                image={imagePreviews[field]}
                                alt={`Product image ${index + 1}`}
                                />
                                <CardActions>
                                <Button
                                    size="small"
                                    color="error"
                                    onClick={() => removeImage(field)}
                                >
                                    Remove
                                </Button>
                                </CardActions>
                            </>
                            ) : (
                            <Box sx={{ p: 2, textAlign: 'center' }}>
                                <input
                                accept="image/*"
                                style={{ display: 'none' }}
                                id={`raised-button-file-${field}`}
                                type="file"
                                onChange={(e) => handleImageChange(e, field)}
                                />
                                <label htmlFor={`raised-button-file-${field}`}>
                                <Button
                                    variant="outlined"
                                    component="span"
                                    startIcon={<CloudUpload />}
                                    size="small"
                                >
                                    Upload Image {index + 1}
                                </Button>
                                </label>
                            </Box>
                            )}
                        </Card>
                        </Grid>
                    ))}
                    </Grid>
                </Grid>
                <br></br>
                {/* Specifications Section */}
                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                    <b>Specifications</b>
                    </Typography>
                    {formData.specifications.map((spec, index) => (
                    <Box key={index} sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                        <TextField
                        fullWidth
                        label="Key"
                        value={spec.key}
                        onChange={(e) => handleSpecificationChange(index, 'key', e.target.value)}
                        />
                        <TextField
                        fullWidth
                        label="Value"
                        value={spec.value}
                        onChange={(e) => handleSpecificationChange(index, 'value', e.target.value)}
                        />
                        <IconButton
                        color="error"
                        onClick={() => removeSpecification(index)}
                        disabled={formData.specifications.length === 1}
                        >
                        <RemoveIcon />
                        </IconButton>
                    </Box>
                    ))}
                    <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={addSpecification}
                    sx={{ mt: 1 }}
                    >
                    Add Specification
                    </Button>
                </Grid>
                </Grid>
                <br></br>
                <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom>
                    <b>Product Description</b>
                    </Typography>
                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Description"
                        name="description"
                        value={formData.description}
                        autoComplete="off"
                        onChange={handleInputChange}
                        error={errors.description}
                        helperText={errors.description ? "Letters only" : ""}
                        required
                    />
                    <br></br><br></br>
                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        label="Long Description"
                        name="longDescription"
                        value={formData.longDescription}
                        autoComplete="off"
                        onChange={handleInputChange}
                        error={errors.longDescription}
                        helperText={errors.longDescription ? "Letters only" : ""}
                        required
                    />
                </Grid>
                <DialogActions sx={{ mt: 3, px: 0 }}>
                <Button
                    color="error"
                    onClick={handleCloseAdd}
                    variant="contained"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    color="primary"
                    variant="contained"
                >
                    {postStatus === "ADD" ? "Add Product" : "Update Product"}
                </Button>
                </DialogActions>
            </Box>
            </DialogContent>
        </Dialog>

        {/* View Dialog */}
        <Dialog
        open={openView}
        onClose={handleCloseView}
        TransitionComponent={Transition}
        fullWidth
        maxWidth="md"
        >
        <DialogTitle sx={{ textAlign: 'center' }}><b>Product Details</b></DialogTitle>
        <DialogContent>
            {selectedRecord && (
            <Box sx={{ p: 2 }}>
                <Grid container spacing={4}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Name: </b><br />{selectedRecord.name}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Original Price: </b><br />
                        <Chip
                            label={formatNumberWithComma(selectedRecord.originalPrice)}
                            color="success"
                            variant="outlined"
                        />
                        </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Price: </b><br />
                        <Chip
                            label={formatNumberWithComma(selectedRecord.price)}
                            color="primary"
                            variant="outlined"
                        />
                        </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Category: </b><br />{getCategoriesNameById(selectedRecord.category, pageState.categoriesData)}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Stock: </b><br />{formatNumberWithComma(selectedRecord.stock)}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Rating: </b><br />{selectedRecord.rating}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2"><b>Status: </b><br />{getStatusById(selectedRecord.status)}</Typography>
                    </Grid>
                </Grid>

                <br></br>
                {/* Product Colors Display */}
                {selectedRecord.productColors && (
                    <Grid item xs={12}>
                    <Typography variant="subtitle2"><b>Product Colors: </b><br />
                        <Box component="ul" sx={{ pl: 2, mt: 0 }}>
                        {(() => {
                            try {
                            const specs = typeof selectedRecord.productColors === 'string'
                                ? JSON.parse(selectedRecord.productColors)
                                : selectedRecord.productColors;
                            return Object.entries(specs).map(([key, value], index) => (
                                <li key={index}><b>{key}:</b> {value}</li>
                            ));
                            } catch (e) {
                            return <li>Error parsing Product Colors</li>;
                            }
                        })()}
                        </Box>
                    </Typography>
                    </Grid>
                )}
                <br></br>
                {/* Features Display - Fixed with JSON.parse() */}
                {selectedRecord.features && typeof selectedRecord.features === 'string' && (
                    <Grid item xs={12}>
                    <Typography variant="subtitle2"><b>Features: </b><br />
                        <Box component="ul" sx={{ pl: 2, mt: 0 }}>
                        {JSON.parse(selectedRecord.features).map((feature, index) => (
                            <li key={index}>{feature.data}</li>
                        ))}
                        </Box>
                    </Typography>
                    </Grid>
                )}
                <br></br>
                {/* Images Display */}
                {[selectedRecord.image, selectedRecord.image1, selectedRecord.image2, selectedRecord.image3].filter(img => img).length > 0 && (
                    <Grid item xs={12}>
                    <Typography variant="subtitle2" gutterBottom><b>Product Images: </b></Typography>
                    <Grid container spacing={1}>
                        {[selectedRecord.image, selectedRecord.image1, selectedRecord.image2, selectedRecord.image3]
                        .filter(img => img)
                        .map((img, index) => (
                            <Grid item xs={6} sm={4} sx={{ maxWidth: 200 }} key={index}>
                                <Card>
                                    <CardMedia
                                    component="img"
                                    height="140"
                                    image={`${BASE_URL+img}?${Date.now()}`} // Add timestamp to prevent caching
                                    alt={`Product image ${index + 1}`}
                                    />
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                    </Grid>
                )}
                <br></br>
                 {/* Specifications Display */}
                {selectedRecord.specifications && (
                    <Grid item xs={12}>
                    <Typography variant="subtitle2"><b>Specifications: </b><br />
                        <Box component="ul" sx={{ pl: 2, mt: 0 }}>
                        {(() => {
                            try {
                            const specs = typeof selectedRecord.specifications === 'string'
                                ? JSON.parse(selectedRecord.specifications) 
                                : selectedRecord.specifications;
                            return Object.entries(specs).map(([key, value], index) => (
                                <li key={index}><b>{key}:</b> {value}</li>
                            ));
                            } catch (e) {
                            return <li>Error parsing specifications</li>;
                            }
                        })()}
                        </Box>
                    </Typography>
                    </Grid>
                )}
                <br></br>
                <Typography variant="subtitle2"><b>Description: </b><br />{selectedRecord.description} </Typography>
                <br></br>
                <Typography variant="subtitle2"><b>Long Description: </b><br />{selectedRecord.longDescription} </Typography>
                <br></br>
                <Typography variant="subtitle2"><b>Created Date: </b><br />{formatCreatedAtDate(selectedRecord.created_at)}</Typography>

            </Box>
            )}
        </DialogContent>
        <DialogActions>
            <Button
            color="error"
            onClick={handleCloseView}
            variant="contained"
            >
            Close
            </Button>
        </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
            open={openDelete}
            onClose={handleCloseDelete}
            TransitionComponent={Transition}
        >
            <DialogTitle sx={{ textAlign: 'center' }}>Delete Record</DialogTitle>
            <DialogContent>
            <Typography variant="body1" sx={{ textAlign: 'center', mb: 2 }}>
                Are you sure you want to delete this record?
            </Typography>
            {selectedRecord && (
                <Typography variant="h6" sx={{ textAlign: 'center', fontWeight: 'bold' }}>
                {selectedRecord.name} <br /> {selectedRecord.description}
                </Typography>
            )}
            </DialogContent>
            <DialogActions>
            <Button
                color="error"
                onClick={handleCloseDelete}
                variant="contained"
            >
                Cancel
            </Button>
            <Button
                onClick={handleSubmit}
                color="primary"
                variant="contained"
            >
                Confirm Delete
            </Button>
            </DialogActions>
        </Dialog>
        </Container>
    );
};

export default ProductsPage;

const Transition = React.forwardRef(function Transition(props, ref) {
return <Slide direction="up" ref={ref} {...props} />;
});