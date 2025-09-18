// src/components/Drawer.js
import React from 'react';
import { styled } from '@mui/material/styles';
import MuiDrawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import InventoryIcon from '@mui/icons-material/Inventory';
import CategoryIcon from '@mui/icons-material/Category';
import HistoryIcon from '@mui/icons-material/History';
import { Link } from 'react-router-dom';

const drawerWidth = 240;

const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
({ theme, open }) => ({
    '& .MuiDrawer-paper': {
    position: 'relative',
    whiteSpace: 'nowrap',
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    boxSizing: 'border-box',
    ...(!open && {
        overflowX: 'hidden',
        transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
        }),
        width: theme.spacing(7),
        [theme.breakpoints.up('sm')]: {
        width: theme.spacing(9),
        },
    }),
    },
}),
);

export default function CustomDrawer({ open, toggleDrawer }) {
return (
    <Drawer variant="permanent" open={open}>
    <Toolbar
        sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        px: [1],
        }}
    >
        <IconButton onClick={toggleDrawer}>
        <ChevronLeftIcon />
        </IconButton>
    </Toolbar>
    <Divider />
    <List>
        <ListItem button component={Link} to="/dashboard">
        <ListItemIcon>
            <ShoppingCartIcon />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button component={Link} to="/sales">
        <ListItemIcon>
            <ShoppingCartIcon />
        </ListItemIcon>
        <ListItemText primary="POS" />
        </ListItem>
        <ListItem button component={Link} to="/products">
        <ListItemIcon>
            <InventoryIcon />
        </ListItemIcon>
        <ListItemText primary="Products" />
        </ListItem>
        <ListItem button component={Link} to="/categories">
        <ListItemIcon>
            <CategoryIcon />
        </ListItemIcon>
        <ListItemText primary="Categories" />
        </ListItem>
        <ListItem button component={Link} to="/history">
        <ListItemIcon>
            <HistoryIcon />
        </ListItemIcon>
        <ListItemText primary="History" />
        </ListItem>
    </List>
    </Drawer>
);
}

function Toolbar({ children, ...props }) {
return <div {...props}>{children}</div>;
}