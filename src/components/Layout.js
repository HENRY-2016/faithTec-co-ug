// src/components/Layout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, CssBaseline, Toolbar } from '@mui/material';
import AppBar from './AppBar';
import Drawer from './Drawer';

const Layout = () => {
const [open, setOpen] = React.useState(true);

const toggleDrawer = () => {
    setOpen(!open);
};

return (
    <Box sx={{ display: 'flex' }}>
    <CssBaseline />
    <AppBar open={open} toggleDrawer={toggleDrawer} />
    <Drawer open={open} toggleDrawer={toggleDrawer} />
    <Box component="main" sx={{ flexGrow: 1, p: 3,
         backgroundColor: '#f5f5f5',
        minHeight: '100vh'
     }}>
        <Toolbar />
        <Outlet />
    </Box>
    </Box>
);
};

export default Layout;