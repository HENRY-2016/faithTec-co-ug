import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
Box,
Button,
Card,
CardContent,
Container,
CssBaseline,
Grid,
TextField,
Typography,
Divider,
Alert,
Paper
} from '@mui/material';
import { LockReset as LockResetIcon, Login as LoginIcon } from '@mui/icons-material';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// API and constants
import { APIResearcherPasswordRest, AUTH_TOKEN } from '../Utilities/APIS';
import { ERROR_ALL_INPUTS_REQUIRED, ERROR_POST, PasswordMisMatch, validateEmailText, ValidPasswordText } from '../Utilities/Errors';
import { passwordRegex } from '../Utilities/Constants';

const headers = { 'Authorization': `Bearer ${AUTH_TOKEN}` };

const theme = createTheme({
palette: {
    primary: {
    main: '#1976d2',
    },
    secondary: {
    main: '#dc004e',
    },
    error: {
    main: '#f44336',
    },
    background: {
    default: '#f5f5f5',
    },
},
typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
},
});

const ResetPassword = () => {
const [searchParams] = useSearchParams();
const navigate = useNavigate();

const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
});

const [errors, setErrors] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    form: '',
    success: '',
});

const [isSubmitting, setIsSubmitting] = useState(false);

const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
    ...prev,
    [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
    setErrors(prev => ({
        ...prev,
        [name]: '',
        form: ''
    }));
    }
};

const validateForm = () => {
    let isValid = true;
    const newErrors = { ...errors };

    // Email validation
    if (!formData.email) {
    newErrors.email = 'Email is required';
    isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = validateEmailText;
    isValid = false;
    }

    // Password validation
    if (!formData.password) {
    newErrors.password = 'Password is required';
    isValid = false;
    } else if (!passwordRegex.test(formData.password)) {
    newErrors.password = ValidPasswordText;
    isValid = false;
    }

    // Confirm password validation
    if (!formData.confirmPassword) {
    newErrors.confirmPassword = 'Please confirm your password';
    isValid = false;
    } else if (formData.password !== formData.confirmPassword) {
    newErrors.confirmPassword = PasswordMisMatch;
    isValid = false;
    }

    setErrors(newErrors);
    return isValid;
};

const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
    return;
    }

    setIsSubmitting(true);
    const token = searchParams.get('token');

    try {
    const response = await axios.post(APIResearcherPasswordRest, {
        token: token,
        email: formData.email,
        password: formData.password,
    }, { headers });

    setErrors({
        ...errors,
        form: '',
        success: 'Password reset successfully! Redirecting to login...'
    });
    
    // Redirect to login after 3 seconds
    setTimeout(() => {
        navigate('/');
    }, 3000);

    } catch (error) {
    console.error("Password reset error:", error);
    setErrors({
        ...errors,
        form: error.response?.data?.message || ERROR_POST,
        success: ''
    });
    } finally {
    setIsSubmitting(false);
    }
};

return (
    <ThemeProvider theme={theme}>
    <CssBaseline />
    <Box
        sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        p: 2
        }}
    >
        <Container maxWidth="sm">
        <Paper elevation={6} sx={{ borderRadius: 2, overflow: 'hidden' }}>
            <Box
            sx={{
                background: 'linear-gradient(45deg, #1976d2 0%, #2196f3 100%)',
                color: 'white',
                textAlign: 'center',
                py: 3
            }}
            >
            <LockResetIcon sx={{ fontSize: 60 }} />
            <Typography variant="h4" component="h1" gutterBottom>
                Reset Password
            </Typography>
            <Typography variant="subtitle1">
                Enter your email and new password
            </Typography>
            </Box>

            <CardContent sx={{ p: 4 }}>
            {errors.success && (
                <Alert severity="success" sx={{ mb: 3 }}>
                {errors.success}
                </Alert>
            )}
            
            {errors.form && (
                <Alert severity="error" sx={{ mb: 3 }}>
                {errors.form}
                </Alert>
            )}

            <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                fullWidth
                margin="normal"
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                variant="outlined"
                />

                <TextField
                fullWidth
                margin="normal"
                label="New Password"
                name="password"
                type="password"
                autoComplete="new-password"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
                variant="outlined"
                />

                <TextField
                fullWidth
                margin="normal"
                label="Confirm New Password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={formData.confirmPassword}
                onChange={handleChange}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword}
                variant="outlined"
                />

                <Button
                fullWidth
                variant="contained"
                color="primary"
                size="large"
                type="submit"
                disabled={isSubmitting}
                sx={{ mt: 3, mb: 2, py: 1.5 }}
                >
                {isSubmitting ? 'Resetting...' : 'Reset Password'}
                </Button>

                <Divider sx={{ my: 3 }}>OR</Divider>

                <Button
                fullWidth
                variant="outlined"
                color="primary"
                size="large"
                startIcon={<LoginIcon />}
                onClick={() => navigate('/')}
                sx={{ py: 1.5 }}
                >
                Back to Login
                </Button>
            </Box>
            </CardContent>
        </Paper>
        </Container>
    </Box>
    </ThemeProvider>
);
};

export default ResetPassword;