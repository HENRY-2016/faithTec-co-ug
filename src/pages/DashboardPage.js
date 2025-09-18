import React from 'react';
import {
Box,
Grid,
Typography,
Paper,
useTheme,
Divider,
LinearProgress,
TableContainer,
Table,
TableRow,
TableHead,
TableBody,
TableCell,
Chip,
Avatar,
IconButton,
Tooltip
} from '@mui/material';
import {
ShoppingCart,
Inventory,
Category,
AttachMoney,
TrendingUp,
People,
Star,
Receipt,
Info,
Refresh,
ArrowUpward,
ArrowDownward
} from '@mui/icons-material';
import { getProducts, getCategories, getOrders } from '../services/dataService';
import { formatNumberWithComma } from '../utils/helpers';

const StatCard = ({ icon, title, value, color, progress, trend, trendValue }) => {
const theme = useTheme();

return (
    <Paper elevation={3} sx={{ 
    p: 3, 
    borderRadius: 3,
    height: '100%',
    transition: 'transform 0.2s',
    '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: theme.shadows[6]
    }
    }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Avatar sx={{ 
            backgroundColor: theme.palette[color].light,
            color: theme.palette[color].main,
            mr: 2
        }}>
            {React.cloneElement(icon, { fontSize: 'medium' })}
        </Avatar>
        <Typography variant="h6" color="textSecondary">
            {title}
        </Typography>
        </Box>
        {trend && (
        <Chip 
            icon={trend > 0 ? <ArrowUpward /> : <ArrowDownward />}
            label={`${trendValue}%`}
            size="small"
            color={trend > 0 ? 'success' : 'error'}
            sx={{ ml: 1 }}
        />
        )}
    </Box>
    <Typography variant="h4" sx={{ 
        fontWeight: 'bold', 
        mb: 1,
        color: theme.palette[color].main
    }}>
        {value}
    </Typography>
    {progress && (
        <Box sx={{ mt: 2 }}>
        <LinearProgress 
            variant="determinate" 
            value={progress} 
            sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: theme.palette.grey[200],
            '& .MuiLinearProgress-bar': {
                backgroundColor: theme.palette[color].main
            }
            }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
            <Typography variant="caption" color="textSecondary">
            Target: {progress}%
            </Typography>
            <Typography variant="caption" color="textSecondary">
            {progress < 50 ? 'Low' : progress < 80 ? 'Good' : 'Excellent'}
            </Typography>
        </Box>
        </Box>
    )}
    </Paper>
);
};

const DashboardPage = () => {
const theme = useTheme();
const products = getProducts();
const categories = getCategories();
const orders = getOrders();

// Calculate statistics
const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
const avgOrderValue = orders.length > 0 ? totalSales / orders.length : 0;
const topCategory = categories.reduce((top, category) => {
    const count = products.filter(p => p.category === category).length;
    return count > top.count ? { category, count } : top;
}, { category: 'None', count: 0 });

// Stock calculations
const lowStockProducts = products.filter(p => p.stock < 5).length;
const outOfStockProducts = products.filter(p => p.stock === 0).length;
const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
const avgStockPerProduct = products.length > 0 ? totalStock / products.length : 0;

// Recent orders (last 5)
const recentOrders = [...orders].reverse().slice(0, 5);

// Calculate trends (example values - replace with real calculations)
const salesTrend = 12.5;
const ordersTrend = 8.3;
const customerTrend = -2.1;
const inventoryTrend = 5.7;

return (
    <Box sx={{ p: 3 }}>
    <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        mb: 4
    }}>
        <Typography variant="h4" sx={{ 
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center'
        }}>
        <TrendingUp sx={{ 
            mr: 2, 
            color: 'primary.main',
            fontSize: 40
        }} />
        Dashboard Overview
        </Typography>
        <Tooltip title="Refresh data">
        <IconButton color="primary" sx={{ p: 1.5 }}>
            <Refresh />
        </IconButton>
        </Tooltip>
    </Box>
    
    {/* Stats Cards */}
    <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<ShoppingCart />} 
            title="Total Orders" 
            value={orders.length} 
            color="primary"
            trend={ordersTrend}
            trendValue={ordersTrend}
        />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<AttachMoney />} 
            title="Total Sales" 
            value={`$${totalSales.toLocaleString()}`} 
            color="success"
            trend={salesTrend}
            trendValue={salesTrend}
        />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<Receipt />} 
            title="Avg. Order Value" 
            value={`$${avgOrderValue.toFixed(2)}`} 
            color="info"
        />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<Inventory />} 
            title="Total Products" 
            value={products.length} 
            color="warning"
            progress={(products.length / 150) * 100}
        />
        </Grid>
    </Grid>
    
    {/* Second Row */}
    <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<Category />} 
            title="Categories" 
            value={categories.length} 
            color="secondary"
        />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<Star />} 
            title="Top Category" 
            value={topCategory.category} 
            color="error"
        />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<Inventory />} 
            title="Low Stock" 
            value={`${lowStockProducts} (${outOfStockProducts} out)`} 
            color="warning"
            progress={100 - ((lowStockProducts / products.length) * 100)}
        />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
        <StatCard 
            icon={<People />} 
            title="Total Customers" 
            value={new Set(orders.map(o => o.customerPhone)).size} 
            color="info"
            trend={customerTrend}
            trendValue={customerTrend}
        />
        </Grid>
    </Grid>
    
    {/* Recent Orders */}
    <Paper elevation={3} sx={{ 
        p: 3, 
        mb: 3, 
        borderRadius: 3,
        background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[100]} 100%)`
    }}>
        <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 2
        }}>
        <Typography variant="h6" sx={{ 
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center'
        }}>
            <Receipt sx={{ 
            mr: 1, 
            color: 'primary.main',
            fontSize: 28
            }} />
            Recent Orders
        </Typography>
        <Chip 
            label={`Last ${recentOrders.length} orders`}
            color="primary"
            size="small"
            icon={<Info fontSize="small" />}
        />
        </Box>
        <Divider sx={{ mb: 2 }} />
        
        {recentOrders.length > 0 ? (
        <Box sx={{ overflowX: 'auto' }}>
            <TableContainer>
            <Table>
                <TableHead>
                <TableRow sx={{ 
                    backgroundColor: theme.palette.grey[200],
                    '& th': {
                    fontWeight: 'bold'
                    }
                }}>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell align="right">Items</TableCell>
                    <TableCell align="right">Total</TableCell>
                    <TableCell align="right">Status</TableCell>
                </TableRow>
                </TableHead>
                <TableBody>
                {recentOrders.map((order) => (
                    <TableRow 
                    key={order.id}
                    hover
                    sx={{ 
                        '&:last-child td': { borderBottom: 0 },
                        '&:hover': {
                        backgroundColor: theme.palette.action.hover
                        }
                    }}
                    >
                    <TableCell sx={{ fontWeight: 'medium' }}>#{order.id}</TableCell>
                    <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ 
                            width: 32, 
                            height: 32,
                            mr: 1,
                            backgroundColor: theme.palette.primary.light,
                            color: theme.palette.primary.main,
                            fontSize: 14
                        }}>
                            {order.customerName.charAt(0).toUpperCase()}
                        </Avatar>
                        {order.customerName}
                        </Box>
                    </TableCell>
                    <TableCell>
                        {new Date(order.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                        })}
                    </TableCell>
                    <TableCell align="right">{order.items.length}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                        {formatNumberWithComma(order.total)}
                    </TableCell>
                    <TableCell align="right">
                        <Chip 
                        label="Completed" 
                        size="small" 
                        color="success"
                        sx={{ 
                            borderRadius: 1,
                            fontWeight: 'medium'
                        }}
                        />
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </TableContainer>
        </Box>
        ) : (
        <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            py: 4,
            color: 'text.secondary'
        }}>
            <Receipt sx={{ fontSize: 60, mb: 2, opacity: 0.5 }} />
            <Typography variant="h6">No recent orders</Typography>
            <Typography variant="body2">Completed orders will appear here</Typography>
        </Box>
        )}
    </Paper>
    
    {/* Stock Overview */}
    <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
        <Paper elevation={3} sx={{ 
            p: 3, 
            borderRadius: 3, 
            height: '100%',
            background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[100]} 100%)`
        }}>
            <Typography variant="h6" sx={{ 
            fontWeight: 'bold',
            mb: 2,
            display: 'flex',
            alignItems: 'center'
            }}>
            <Inventory sx={{ 
                mr: 1, 
                color: 'primary.main',
                fontSize: 28
            }} />
            Inventory Health
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={4}>
                <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    {totalStock}
                </Typography>
                <Typography variant="body2">Total Items</Typography>
                </Box>
            </Grid>
            <Grid item xs={4}>
                <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ 
                    fontWeight: 'bold',
                    color: 'warning.main'
                }}>
                    {lowStockProducts}
                </Typography>
                <Typography variant="body2">Low Stock</Typography>
                </Box>
            </Grid>
            <Grid item xs={4}>
                <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ 
                    fontWeight: 'bold',
                    color: 'error.main'
                }}>
                    {outOfStockProducts}
                </Typography>
                <Typography variant="body2">Out of Stock</Typography>
                </Box>
            </Grid>
            </Grid>
            <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ mb: 1 }}>
                Average stock per product: <strong>{avgStockPerProduct.toFixed(1)}</strong>
            </Typography>
            <LinearProgress 
                variant="determinate" 
                value={100 - ((lowStockProducts / products.length) * 100)} 
                sx={{
                height: 10,
                borderRadius: 5,
                mb: 1,
                backgroundColor: theme.palette.grey[200],
                '& .MuiLinearProgress-bar': {
                    backgroundColor: theme.palette.success.main
                }
                }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="textSecondary">
                Inventory Health
                </Typography>
                <Typography variant="caption" color="textSecondary">
                {100 - ((lowStockProducts / products.length) * 100).toFixed(0)}%
                </Typography>
            </Box>
            </Box>
        </Paper>
        </Grid>
        
        <Grid item xs={12} md={6}>
        <Paper elevation={3} sx={{ 
            p: 3, 
            borderRadius: 3, 
            height: '100%',
            background: `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.grey[100]} 100%)`
        }}>
            <Typography variant="h6" sx={{ 
            fontWeight: 'bold',
            mb: 2,
            display: 'flex',
            alignItems: 'center'
            }}>
            <Category sx={{ 
                mr: 1, 
                color: 'primary.main',
                fontSize: 28
            }} />
            Product Distribution
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {categories.map(category => {
            const count = products.filter(p => p.category === category).length;
            const percentage = (count / products.length) * 100;
            
            return (
                <Box key={category} sx={{ mb: 2 }}>
                <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1
                }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                    {category}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {count} ({percentage.toFixed(1)}%)
                    </Typography>
                </Box>
                <LinearProgress 
                    variant="determinate" 
                    value={percentage} 
                    sx={{
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: theme.palette.grey[200],
                    '& .MuiLinearProgress-bar': {
                        backgroundColor: theme.palette.primary.main
                    }
                    }}
                />
                </Box>
            );
            })}
        </Paper>
        </Grid>
    </Grid>
    </Box>
);
};

export default DashboardPage;