import React, { useState, useEffect } from 'react';
import { 
Container, 
Typography, 
Button, 
Grid, 
Paper, 
Table, 
TableBody, 
TableCell, 
TableContainer, 
TableHead, 
TableRow,
TextField,
IconButton,
Box,
Divider,
Chip,
Card,
CardMedia,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
CircularProgress
} from '@mui/material';
import { Add, Remove, Delete, ShoppingCart, Search, Person,
    Phone, Money, MoneyOffRounded, Close } from '@mui/icons-material';
import useCustomToast from '../hooks/useToast';
import axios from 'axios';
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../services/Text';
import { APIOrdersStore, APICategoriesList, APIProductsList, BASE_URL } from '../services/APIs';
import { headers } from '../services/authHelpers';
import { formatNumberWithComma} from '../utils/helpers';
import PrintReceipt from './PrintReceipt';

const SalesPage = () => {
    const [loading, setLoading] = useState(false);
    const [processingOrder, setProcessingOrder] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const [pageState, setPageState] = useState({
        productsData:[],
        categoriesData:[]
    });
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [errors, setErrors] = useState({
        customerName: false,
        customerPhone: false,
        customerGivenCash: false
    });
    const [formData, setFormData] = useState({
        customerName:'',customerPhone:'',customerGivenCash:'',
    });
    const [imageDialog, setImageDialog] = useState({
        open: false,
        imageUrl: ''
    });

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
                axios.get(APICategoriesList, { headers }),
            ]);

            // Process data
            const prods = Array.isArray(pageRes.data.data) ? pageRes.data.data.reverse() : [];
            const cats = Array.isArray(catsRes.data.data) ? catsRes.data.data.reverse() : [];

            setPageState(prev => ({
                ...prev,
                productsData: prods,
                categoriesData: cats
            }));

            showToast("Success", TEXT_DATA_LOADED, "success");
        } catch (error) {
            let errorMessage = "Failed to load data";

            if (error.response) {
                errorMessage = error.response.data.message || error.message;
            }
            else if (error.code === "ERR_NETWORK") {
                errorMessage = TEXT_CONNECTION_ERROR;
            }

            setError(errorMessage);
            console.log(errorMessage)
            showToast("Error", errorMessage, "error");
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = pageState.productsData.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        product.stock > 0
    );

    // Form handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Reset error for this field
        setErrors(prev => ({
            ...prev,
            [name]: false
        }));

        // Field-specific validation
        if (name === 'customerGivenCash' || name === 'customerPhone') {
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
                showToast("Numeric Error","Please enter numbers only", "error");
                return;
            }
        } else if (name === 'customerName') {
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
                showToast("Letters Error","Please enter letters only", "error");
                return;
            }
        } else {
            // For other fields
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            if (existingItem.quantity < product.stock) {
                setCart(cart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                ));
            } else {
                showToast("Stock Limit", "Cannot add more than available stock", "warning");
            }
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const removeFromCart = (productId) => {
        setCart(cart.filter(item => item.id !== productId));
    };

    const adjustQuantity = (productId, adjustment) => {
        setCart(cart.map(item => {
            if (item.id === productId) {
                const newQuantity = item.quantity + adjustment;
                const product = pageState.productsData.find(p => p.id === productId);
                if (newQuantity > 0 && newQuantity <= product.stock) {
                    return { ...item, quantity: newQuantity };
                } else if (newQuantity > product.stock) {
                    showToast("Stock Limit", "Cannot add more than available stock", "warning");
                }
            }
            return item;
        }));
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    };


    const handleCheckout = async () => {
        if (cart.length === 0) return;
        if (!formData.customerName.trim()) {
            showToast("Validation Error", "Customer name is required", "warning");
            return;
        }
        if (parseFloat(formData.customerGivenCash) < calculateTotal()) {
            showToast("Payment Error", "Customer given amount is less than total", "warning");
            return;
        }

        setProcessingOrder(true);

        // Create new order
        // const orderDetails = cart.map(item => ({
        //     category: item.category,
        //     name: item.name,
        //     quantity: item.quantity,
        //     price: item.price,
        // }));
        const orderDetails = JSON.stringify(cart.map(item => ({
            name: item.name,
            price: item.price,
            category: item.category,
            quantity: item.quantity
        })));

        const orderData = {
            orderDetails:orderDetails,
            customer_name: formData.customerName,
            customer_phone: formData.customerPhone,
            customer_given_cash: parseFloat(formData.customerGivenCash || 0),
            total_amount: calculateTotal(),
            items: cart.map(item => ({
                product_id: item.id,
                quantity: item.quantity,
                price: item.price,
                total: item.price * item.quantity
            }))
        };

        try {

            // Send order to API
            const response = await axios.post(APIOrdersStore, orderData, { headers });

            if (response.data.status === "success") {
                // Update local product stock
                const updatedProducts = pageState.productsData.map(product => {
                    const cartItem = cart.find(item => item.id === product.id);
                    if (cartItem) {
                        return {
                            ...product,
                            stock: product.stock - cartItem.quantity
                        };
                    }
                    return product;
                });

                setPageState(prev => ({
                    ...prev,
                    productsData: updatedProducts
                }));

                // Reset cart and form
                setCart([]);
                setFormData({
                    customerName: '',
                    customerPhone: '',
                    customerGivenCash: ''
                });

                showToast("Success", "Order completed successfully!", "success");
            } else {
                showToast("Error", response.data.message || "Failed to complete order", "error");
            }
        } catch (error) {
            console.error("Checkout error:", error);
            let errorMessage = "Failed to complete order";
            if (error.response) {
                errorMessage = error.response.data.message || error.message;
            } else if (error.code === "ERR_NETWORK") {
                errorMessage = TEXT_CONNECTION_ERROR;
            }
            showToast("Error", errorMessage, "error");
        } finally {
            setProcessingOrder(false);
        }
    };

    const openImageDialog = (imageUrl) => {
        setImageDialog({
            open: true,
            imageUrl: BASE_URL+imageUrl
        });
    };

    const closeImageDialog = () => {
        setImageDialog({
            open: false,
            imageUrl: ''
        });
    };

    if (loading) return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
            <CircularProgress />
        </Box>
    );

    if (error) return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
            <Typography color="error">Error: {error}</Typography>
        </Box>
    );

    return (
        <Container maxWidth="xl" sx={{ py: 3 }}>
            {/* Image Preview Dialog */}
            <Dialog open={imageDialog.open} onClose={closeImageDialog} maxWidth="md">
                <DialogTitle>
                    Product Image
                    <IconButton
                        aria-label="close"
                        onClick={closeImageDialog}
                        sx={{ position: 'absolute', right: 8, top: 8 }}
                    >
                        <Close />
                    </IconButton>
                </DialogTitle>
                <DialogContent>
                    <img
                        src={imageDialog.imageUrl}
                        alt="Product"
                        style={{ width: '100%', height: 'auto' }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button
                        color="error"
                        onClick={closeImageDialog}
                        variant="contained"
                    >
                        Cancel
                    </Button>
                </DialogActions>
            </Dialog>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <ShoppingCart color="primary" sx={{ fontSize: 40, mr: 2 }} />
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                    Point of Sale System
                </Typography>
            </Box>

            <Grid container spacing={3}>
                {/* Products List */}
                <Grid item xs={12} md={8}>
                    <Paper elevation={2} sx={{ p: 3, borderRadius: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                            <Search color="action" sx={{ mr: 1 }} />
                            <TextField
                                fullWidth
                                label="Search Products"
                                variant="outlined"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                size="small"
                            />
                        </Box>

                        <Grid container spacing={2}>
                            {filteredProducts.map((product) => (
                                <Grid item xs={6} sm={4} md={3} key={product.id}>
                                    <Card
                                        elevation={1}
                                        sx={{
                                            cursor: 'pointer',
                                            borderRadius: 2,
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                backgroundColor: 'primary.light',
                                                color:'white',
                                                transform: 'translateY(-2px)',
                                                boxShadow: 3
                                            }
                                        }}
                                        onClick={() => addToCart(product)}
                                    >
                                        <Card sx={{ maxWidth: 150 }}>
                                        {product.image && (
                                            <CardMedia
                                                component="img"
                                                height="140"
                                                image={BASE_URL+product.image}
                                                alt={product.name}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openImageDialog(product.image);
                                                }}
                                                sx={{ objectFit: 'cover' }}
                                            />
                                        )}
                                        </Card>
                                        <Box sx={{ p: 2 }}>
                                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                                                {product.name}
                                            </Typography>
                                            <Typography variant="body2" sx={{  fontWeight: 'bold' }}>
                                                {formatNumberWithComma(product.price)}
                                            </Typography>
                                            <Chip
                                                label={`Stock: ${product.stock}`}
                                                size="small"
                                                sx={{
                                                    mt: 1,
                                                    backgroundColor: product.stock > 5 ? 'success.light' : 'warning.light',
                                                    color: 'white'
                                                }}
                                            />
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Grid>

                {/* Shopping Cart */}
                <Grid item xs={12} md={4}>
                    <Paper elevation={2} sx={{ p: 3, borderRadius: 3, height: '100%' }}>
                        <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main' }}>
                            <ShoppingCart sx={{ verticalAlign: 'middle', mr: 1 }} />
                            Order Summary
                        </Typography>

                        <Box sx={{ mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Person color="action" sx={{ mr: 1 }} />
                                <TextField
                                    fullWidth
                                    label="Customer Name"
                                    variant="outlined"
                                    value={formData.customerName}
                                    name='customerName'
                                    onChange={handleInputChange}
                                    error={errors.customerName}
                                    helperText={errors.customerName ? "Letters only" : ""}
                                    size="small"
                                    required
                                />
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <Phone color="action" sx={{ mr: 1 }} />
                                <TextField
                                    fullWidth
                                    label="Customer Phone"
                                    variant="outlined"
                                    value={formData.customerPhone}
                                    name='customerPhone'
                                    onChange={handleInputChange}
                                    error={errors.customerPhone}
                                    helperText={errors.customerPhone ? "Numbers only" : ""}
                                    size="small"
                                />
                            </Box>
                        </Box>
                        <Divider sx={{ my: 2 }} />

                        <TableContainer>
                            <Table size="small">
                                <TableHead>
                                    <TableRow sx={{ backgroundColor: 'primary.main' }}>
                                        <TableCell sx={{ color: 'white' }}>Item</TableCell>
                                        <TableCell align="right" sx={{ color: 'white' }}>Qty</TableCell>
                                        <TableCell align="right" sx={{ color: 'white' }}>Price</TableCell>
                                        <TableCell align="right" sx={{ color: 'white' }}>Total</TableCell>
                                        <TableCell align="right" sx={{ color: 'white' }}>Action</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {cart.map((item) => (
                                        <TableRow key={item.id} hover>
                                            <TableCell>{item.name}</TableCell>
                                            <TableCell align="right">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => adjustQuantity(item.id, -1)}
                                                    disabled={item.quantity <= 1}
                                                    color="secondary"
                                                >
                                                    <Remove fontSize="small" />
                                                </IconButton>
                                                <span style={{ minWidth: '20px', display: 'inline-block' }}>{item.quantity}</span>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => adjustQuantity(item.id, 1)}
                                                    disabled={item.quantity >= pageState.productsData.find(p => p.id === item.id)?.stock}
                                                    color="secondary"
                                                >
                                                    <Add fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                            <TableCell align="right">{formatNumberWithComma(item.price)}</TableCell>
                                            <TableCell align="right">{formatNumberWithComma((item.price * item.quantity))}</TableCell>
                                            <TableCell align="right">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => removeFromCart(item.id)}
                                                    color="error"
                                                >
                                                    <Delete fontSize="small" />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                        {cart.length === 0 && (
                            <Box sx={{ textAlign: 'center', py: 3 }}>
                                <Typography variant="body2" color="textSecondary">
                                    Your cart is empty. Add products to continue.
                                </Typography>
                            </Box>
                        )}

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{
                            backgroundColor: 'primary.light',
                            p: 2,
                            borderRadius: 2,
                            mb: 2
                        }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold',color:'white' }}>Total:</Typography>
                                <Typography variant="h6" sx={{ fontWeight: 'bold',color:'white'  }}>
                                    {formatNumberWithComma(calculateTotal())}
                                </Typography>
                            </Box>
                        </Box>
                        <Divider sx={{ my: 2 }} />
                        <Box sx={{ mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <MoneyOffRounded color="action" sx={{ mr: 1 }} />
                                <TextField
                                    fullWidth
                                    label="Customer Given Amount"
                                    variant="outlined"
                                    name='customerGivenCash'
                                    value={formData.customerGivenCash}
                                    onChange={handleInputChange}
                                    error={errors.customerGivenCash}
                                    helperText={errors.customerGivenCash ? "Numbers only" : ""}
                                    size="small"
                                    required
                                />
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Money color="action" sx={{ mr: 1 }} />
                                <TextField
                                    fullWidth
                                    label="Customer Balance"
                                    disabled
                                    variant="outlined"
                                    value={formatNumberWithComma(parseFloat(formData.customerGivenCash || 0) - calculateTotal())}
                                    size="small"
                                />
                            </Box>
                        </Box>
                        <Divider sx={{ my: 2 }} />
                        <Button
                            fullWidth
                            variant="contained"
                            color="primary"
                            size="large"
                            onClick={handleCheckout}
                            disabled={cart.length === 0 || processingOrder}
                            sx={{
                                mt: 1,
                                py: 1.5,
                                fontWeight: 'bold',
                                fontSize: '1rem'
                            }}
                        >
                            {processingOrder ? <CircularProgress size={24} /> : 'Save Order'}
                        </Button>

                        <PrintReceipt
                            orderData={{
                                date: new Date().toISOString(),
                                customerName:formData.customerName,
                                customerPhone:formData.customerPhone,
                                customerGivenCash:formData.customerGivenCash,
                                customerBalance:formatNumberWithComma(formData.customerGivenCash-calculateTotal()),
                                items: cart,
                                total: calculateTotal()
                            }}
                            disabled={cart.length === 0}
                            sx={{ mt: 1 }}
                            />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    );
};

export default SalesPage;