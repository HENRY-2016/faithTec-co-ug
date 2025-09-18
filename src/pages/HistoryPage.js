import React, { useEffect, useState } from 'react';
import { 
Container, 
Typography, 
Table, 
TableBody, 
TableCell, 
TableContainer, 
TableHead, 
TableRow, 
Paper,
TextField,
Button,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
Box,
Divider,
Chip,
Avatar,
IconButton,
useTheme,
CircularProgress,
TablePagination
} from '@mui/material';
import { 
Search, 
Receipt, 
Close, 
Person, 
Phone, 
CalendarToday,
Print 
} from '@mui/icons-material';
import { format } from 'date-fns';
import PrintReceipt from './PrintReceipt';
import useCustomToast from '../hooks/useToast';
import { headers } from '../services/authHelpers';
import { APICategoriesList, APIOrdersList } from '../services/APIs';
import axios from 'axios';
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../services/Text';
import { formatCreatedAtDate, formatNumberWithComma, getCategoriesNameById, recordsPerPage } from '../utils/helpers';

const HistoryPage = () => {
    const theme = useTheme();
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(recordsPerPage);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const [pageState, setPageState] = useState({
        ordersData:[],
        categoriesData:[]
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
            // Fetch both APIs in parallel
            const [pageRes,catsRes] = await Promise.all([
                axios.get(APIOrdersList, { headers }),
                axios.get(APICategoriesList, { headers }),
            ]);

            // Process data
            const prods = Array.isArray(pageRes.data.data) ? pageRes.data.data.reverse() : [];
            const cats = Array.isArray(catsRes.data.data) ? catsRes.data.data.reverse() : [];


            setPageState(prev => ({
                ...prev,
                ordersData: prods,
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


    const filteredOrders = pageState.ordersData.filter(order =>
        order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer_phone.includes(searchTerm)
    );

    const handleOpenDialog = (order) => {
        setSelectedOrder(order);
        console.log("order"+JSON.stringify(order))
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    // Pagination handlers
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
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
    <Box sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        mb: 4,
        justifyContent: 'space-between'
    }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Receipt color="primary" sx={{ fontSize: 40, mr: 2 }} />
        <Typography variant="h4" sx={{ 
            fontWeight: 'bold', 
            color: theme.palette.primary.main 
        }}>
            Order History
        </Typography>
        </Box>
        
        <TextField
        variant="outlined"
        placeholder="Search orders..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        InputProps={{
            startAdornment: <Search sx={{ color: 'action.active', mr: 1 }} />,
            sx: {
            backgroundColor: 'background.paper',
            borderRadius: 2,
            width: 300
            }
        }}
        size="small"
        />
    </Box>

    <Paper elevation={2} sx={{ 
        borderRadius: 3,
        overflow: 'hidden'
    }}>
        <TableContainer>
        <Table>
            <TableHead>
            <TableRow sx={{ 
                backgroundColor: theme.palette.primary.main,
                '& th': { 
                color: 'common.white',
                fontWeight: 'bold',
                fontSize: '0.95rem'
                }
            }}>
                <TableCell>#</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell align="right">Total</TableCell>
                <TableCell align="right">Cash Given</TableCell>
                <TableCell align="right">Balance</TableCell>
                <TableCell align="center">Actions</TableCell>
            </TableRow>
            </TableHead>
            <TableBody>
            {filteredOrders.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((order,index) => (
                <TableRow
                key={index}
                hover
                sx={{
                    '&:nth-of-type(odd)': {
                    backgroundColor: theme.palette.action.hover
                    },
                    '&:last-child td': { borderBottom: 0 }
                }}
                >
                <TableCell>
                    <Chip
                    label={page * rowsPerPage + index + 1}
                    color="primary"
                    size="small"
                    />
                </TableCell>
                <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <CalendarToday color="action" sx={{ mr: 1, fontSize: 16 }} />
                        {formatCreatedAtDate(order.created_at)}
                    </Box>
                </TableCell>
                <TableCell>{order.customer_name}</TableCell>
                <TableCell>{order.customer_phone}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                    <Chip
                        label={formatNumberWithComma(order.total_amount)}
                        color="primary"
                        variant="outlined"
                        size="small"
                    />
                </TableCell>
                <TableCell align="right">{formatNumberWithComma(order.customer_given_cash)}</TableCell>
                <TableCell align="right">{formatNumberWithComma(order.balance)}</TableCell>
                <TableCell align="center">
                    <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleOpenDialog(order)}
                    startIcon={<Search />}
                    sx={{
                        textTransform: 'none',
                        borderRadius: 2
                    }}
                    >
                    Details
                    </Button>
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
            count={filteredOrders.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ mt: 2 }}
        />

        {filteredOrders.length === 0 && (
        <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            py: 8,
            color: 'text.secondary'
        }}>
            <Search sx={{ fontSize: 60, mb: 2 }} />
            <Typography variant="h6">No orders found</Typography>
            <Typography variant="body2">Try adjusting your search query</Typography>
        </Box>
        )}
    </Paper>
    
    <Dialog 
        open={openDialog} 
        onClose={handleCloseDialog} 
        maxWidth="md" 
        fullWidth
        PaperProps={{
        sx: {
            borderRadius: 3
        }
        }}
    >
        <DialogTitle sx={{ 
        backgroundColor: theme.palette.primary.main,
        color: 'common.white',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
        }}>
        <Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Order Details - #{selectedOrder?.id}
            </Typography>
            <Typography variant="body2">
            {selectedOrder && formatCreatedAtDate(selectedOrder.created_at)}
            </Typography>
        </Box>
        <IconButton onClick={handleCloseDialog} sx={{ color: 'common.white' }}>
            <Close />
        </IconButton>
        </DialogTitle>
        
        <DialogContent sx={{ p: 3 }}>
        {selectedOrder && (
            <>
            <br></br>
            <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                mb: 3,
                p: 2,
                backgroundColor: theme.palette.grey[100],
                borderRadius: 2
            }}>
                <Avatar sx={{ 
                backgroundColor: theme.palette.primary.light,
                color: theme.palette.primary.main,
                mr: 2
                }}>
                <Person />
                </Avatar>
                <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                        {selectedOrder.customer_name}
                    </Typography>
                    <Typography variant="body2">
                        <Phone sx={{ 
                        verticalAlign: 'middle', 
                        fontSize: 16, 
                        mr: 0.5 
                        }} />
                        {selectedOrder.customer_phone}
                    </Typography>
                </Box>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                Purchased Items
            </Typography>
            
            <TableContainer component={Paper} elevation={0}>
                <Table size="small">
                <TableHead>
                    <TableRow sx={{ 
                    backgroundColor: theme.palette.grey[200],
                    '& th': { fontWeight: 'bold' }
                    }}>
                    <TableCell>Product</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Total</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {JSON.parse(selectedOrder.items).map((item) => (
                    <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>{getCategoriesNameById(item.category,pageState.categoriesData)}</TableCell>
                        <TableCell align="right">{formatNumberWithComma(item.price)}</TableCell>
                        <TableCell align="right">{formatNumberWithComma(item.quantity)}</TableCell>
                        <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                        {formatNumberWithComma((item.price * item.quantity))}
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </TableContainer>            
            <Divider sx={{ my: 3 }} />

            <Box sx={{ 
                display: 'flex', 
                justifyContent: 'flex-end',
                alignItems: 'center'
            }}>
                <Typography variant="h6" sx={{ mr: 2 }}>
                Order Total:
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
                {formatNumberWithComma(selectedOrder.total_amount)}
                </Typography>
            </Box>
            </>
        )}
        </DialogContent>

        <DialogActions sx={{
        p: 2,
        borderTop: `1px solid ${theme.palette.divider}`
        }}>
        {selectedOrder && (
            <PrintReceipt 
                orderData={{
                    date: new Date().toISOString(),
                    customerName:selectedOrder.customer_name,
                    customerPhone:selectedOrder.customer_phone,
                    customerGivenCash:selectedOrder.customer_given_cash,
                    customerBalance:selectedOrder.balance,
                    items: JSON.parse(selectedOrder.items),
                    total:selectedOrder.total_amount,
                }}
                size="large"
                sx={{ 
                mr: 1,
                px: 3,
                py: 1
                }}
            />
        )}
        <Button
            onClick={handleCloseDialog}
            color="error"
            variant="contained"
            size="large"
            sx={{
            px: 3,
            py: 1,
            borderRadius: 2
            }}
        >
            Close
        </Button>
        </DialogActions>
    </Dialog>
    </Container>
);
};

export default HistoryPage;