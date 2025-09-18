// src/components/AppBar.js
import React, { useState, useEffect } from 'react';
import { styled } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircle from '@mui/icons-material/AccountCircle';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import TodayIcon from '@mui/icons-material/Today';
import Logout from '@mui/icons-material/Logout';
import Person from '@mui/icons-material/Person';
import Email from '@mui/icons-material/Email';
import Divider from '@mui/material/Divider';
import useCustomToast from '../hooks/useToast';

const AppBar = styled(MuiAppBar, {
shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
zIndex: theme.zIndex.drawer + 1,
transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
}),
...(open && {
    marginLeft: 240,
    width: `calc(100% - ${240}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
    }),
}),
}));

export default function CustomAppBar({ open, toggleDrawer }) {
    const [anchorEl, setAnchorEl] = useState(null);
    const [userInfo, setUserInfo] = useState(null);
    const [currentDate, setCurrentDate] = useState('');
    const showToast = useCustomToast();

    useEffect(() => {
        // Get user info from sessionStorage
        const userData = sessionStorage.getItem('userInfo');
        if (userData) {
        setUserInfo(JSON.parse(userData));
        }

        // Set current date
        const today = new Date();
        setCurrentDate(today.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
        }));
    }, []);

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        // Clear user session
        sessionStorage.removeItem('userInfo');
        sessionStorage.removeItem('token');
        window.location.href = '/';
        showToast("Warning","You Have Logged Out From The System", "warning");
        handleClose();
    };

return (
    <AppBar position="absolute" open={open}>
    <Toolbar>
        <IconButton
        edge="start"
        color="inherit"
        aria-label="open drawer"
        onClick={toggleDrawer}
        sx={{
            marginRight: '36px',
            ...(open && { display: 'none' }),
        }}
        >
        <MenuIcon />
        </IconButton>
        
        <Typography
        component="h1"
        variant="h6"
        color="inherit"
        noWrap
        sx={{ flexGrow: 1 }}
        >
        POS System
        </Typography>

        {/* Today's Date */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', mr: 2 }}>
        <TodayIcon sx={{ mr: 0.5, fontSize: '1rem' }} />
        <Typography variant="body2">
            {currentDate}
        </Typography>
        </Box>

        {/* User Info */}
        {userInfo && (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Chip
            icon={<AccountCircle />}
            label={userInfo.name}
            variant="outlined"
            onClick={handleMenu}
            sx={{ 
                color: 'white', 
                borderColor: 'rgba(255, 255, 255, 0.5)',
                '&:hover': {
                borderColor: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.1)'
                }
            }}
            />
    
            <Menu
            id="menu-appbar"
            anchorEl={anchorEl}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            PaperProps={{
                sx: {
                mt: 1.5,
                minWidth: 200,
                }
            }}
            >
            {/* User Info Section */}
            <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                User Information
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', mt: 1, mb: 0.5 }}>
                <Person sx={{ fontSize: '1rem', mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2">
                    {userInfo.name}
                </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Email sx={{ fontSize: '1rem', mr: 1, color: 'text.secondary' }} />
                <Typography variant="body2">
                    {userInfo.email}
                </Typography>
                </Box>
            </Box>
            
            <Divider />
            
            {/* Logout Option */}
            <MenuItem onClick={handleLogout} sx={{ py: 1.5 }}>
                <Logout sx={{ mr: 1.5, fontSize: '1.25rem' }} />
                Logout
            </MenuItem>
            </Menu>
        </Box>
        )}
    </Toolbar>
    </AppBar>
);
}