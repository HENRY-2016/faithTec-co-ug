import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
Button,
TextField,
Select,
MenuItem,
FormControl,
InputLabel,
Modal,
Box,
Typography,
Alert,
List,
ListItem,
ListItemText,
Badge,
Paper,
Divider,
useMediaQuery,
useTheme
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { APIEmailsList, APIResearcherStore, APIUniversitiesList } from '../utilities/APIS';
import { headers } from '../utilities/Env';
import useCustomToast from '../hooks/useToast';
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../utilities/Text';

// Validation constants
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Styled Components
const StyledModal = styled(Modal)(({ theme }) => ({
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
}));

const ModalContent = styled(Box)(({ theme }) => ({
backgroundColor: theme.palette.background.paper,
padding: theme.spacing(4),
borderRadius: theme.shape.borderRadius,
width: '80%',
maxWidth: '600px',
[theme.breakpoints.down('sm')]: {
    width: '95%',
    padding: theme.spacing(2),
},
}));

const UniversityList = styled(List)(({ theme }) => ({
maxHeight: '300px',
overflow: 'auto',
border: `1px solid ${theme.palette.divider}`,
borderRadius: theme.shape.borderRadius,
}));

const ResponsivePaper = styled(Paper)(({ theme }) => ({
maxWidth: 800,
margin: theme.spacing(2, 'auto'),
padding: theme.spacing(4),
[theme.breakpoints.down('sm')]: {
    padding: theme.spacing(2),
    margin: theme.spacing(1),
},
}));

const Register = () => {
    const navigate = useNavigate();
    const [postStatus, setPostSatus] = useState('ADD');
    const showToast = useCustomToast();
    const [error, setError] = useState(null);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    // Form state
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        contact: '',
        title: '',
        nationality: '',
        universityId: '',
        universityName: '',
        typedUniversity: '',
        password: '',
        passwordRetype: ''
    });

    // UI state
    const [universities, setUniversities] = useState([]);
    const [showWhyModal, setShowWhyModal] = useState(false);
    const [showUniversityModal, setShowUniversityModal] = useState(false);
    const [showUniversityNotListed, setShowUniversityNotListed] = useState(false);
    const [universitySearch, setUniversitySearch] = useState('');

    // Validation state
    const [errors, setErrors] = useState({
        email: '',
        emailRegistered: '',
        password: '',
        passwordMatch: '',
        form: '',
        userExists: ''
    });

    // Loading and error state
    const [loading, setLoading] = useState(false);

    // Load initial data
    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
            // Fetch both APIs in parallel
            const [unisRes] = await Promise.all([
                axios.get(APIUniversitiesList, { headers }),
                ]);

            // Process locations data
            const data = Array.isArray(unisRes.data.data) ? unisRes.data.data.reverse() : [];
            setUniversities(data);
            // showToast("Success", TEXT_DATA_LOADED, "success");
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


    // Handle form input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));

        // Clear errors when typing
        if (errors[name]) {
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));
        }
    };

    // Handle university selection
    const handleUniversitySelect = (university) => {
        setFormData(prev => ({
        ...prev,
        universityId: university.id,
        universityName: university.name
        }));
    };

    // Validate form
    const validateForm = () => {
        let valid = true;
        const newErrors = {
        email: '',
        emailRegistered: '',
        password: '',
        passwordMatch: '',
        form: '',
        userExists: ''
        };

        // Check required fields
        if (!formData.fullName || !formData.contact || !formData.title ||
            !formData.nationality || !formData.universityId || !formData.email) {
        newErrors.form = 'All fields are required';
        valid = false;
        }

        // Validate email
        if (!EMAIL_REGEX.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
            valid = false;
        }

        // Validate password
        if (!PASSWORD_REGEX.test(formData.password)) {
        newErrors.password = 'Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special character';
        valid = false;
        } else if (formData.password !== formData.passwordRetype) {
        newErrors.passwordMatch = 'Passwords do not match';
        valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    // Handle form submission
    
const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    // Destructure the values from formData state

    // Create a new FormData object with a different name
    const formDataToSend = new FormData();

    formDataToSend.append('fullName', formData.fullName);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('university', formData.universityId);
    formDataToSend.append('title', formData.title);
    formDataToSend.append('password', formData.password);
    formDataToSend.append('contact', formData.contact);
    formDataToSend.append('nationality',formData.nationality);

    try {
        let postRequest;
        if (postStatus === "ADD")
            {postRequest = await axios.post(APIResearcherStore, formDataToSend, { headers })}

        const response = postRequest.data;
        if (response.status === "success"){
            showToast("Success", response.message, "success");
            // setTimeout(()=>navigate('/'),2000)
        }
        else{
            showToast("Error","Unknown Server Error, Account Not Created", "error");
        }


    } catch (error) {
        if (error.response) {
            // Handle validation errors (422 status)
            if (error.response.status === 422) {
                const errors = error.response.data.errors;
                let errorMessages = [];

                // Collect all validation error messages
                for (const field in errors) {
                    errorMessages.push(...errors[field]);
                }

                // Show all error messages in toast
                showToast(
                    "Validation Error",
                    errorMessages.join("\n"),
                    "error"
                );
            }
            // Handle other API errors
            else {
                showToast(
                    "Error",
                    error.response.data.message || "An error occurred",
                    "error"
                );
            }
        }
        // Handle network errors
        else if (error.code === "ERR_NETWORK") {
            showToast("Connection Error", TEXT_CONNECTION_ERROR, "error");
        }
        // Handle other unexpected errors
        else {
            showToast("Error", "An unexpected error occurred", "error");
        }
    }
    finally {
        setLoading(false);
        }
}

// Filter universities based on search
const filteredUniversities = universities.filter(uni =>
    uni.name.toLowerCase().includes(universitySearch.toLowerCase())
);


if (loading) return <div>Loading...</div>;
if (error) return showToast("Error",error,"error");


return (
    <ResponsivePaper elevation={3}>
    <Typography variant="h4" gutterBottom align="center" sx={{ fontSize: isMobile ? '1.8rem' : '2.125rem' }}>
        Register Your RIA Account Today
    </Typography>

    {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
        <Typography variant="subtitle1">Error: {error}</Typography>

        </Alert>
    )}

    {errors.userExists && (
        <Alert severity="error" sx={{ mb: 3 }}>
        {errors.userExists}
        </Alert>
    )}

    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
        <Button 
        variant="outlined" 
        color="secondary"
        onClick={() => setShowWhyModal(true)}
        size={isMobile ? 'small' : 'medium'}
        >
        Why Register?
        </Button>
    </Box>

    <form onSubmit={handleSubmit}>
        <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', 
        gap: 3 
        }}>
        {/* University Selection */}
        <Box sx={{ gridColumn: '1 / -1' }}>
            <TextField
            label="University / Institution *"
            value={formData.universityName}
            fullWidth
            InputProps={{
                readOnly: true,
                endAdornment: (
                <Badge 
                    badgeContent={universities.length} 
                    color="primary"
                    sx={{ mr: 1 }}
                />
                )
            }}
            />
            <Button
            variant="contained"
            color="primary"
            onClick={() => setShowUniversityModal(true)}
            sx={{ mt: 1 }}
            fullWidth
            size={isMobile ? 'medium' : 'large'}
            >
            Select University / Institution
            </Button>
        </Box>

        {/* Email */}
        <Box sx={{ gridColumn: '1 / -1' }}>
            <TextField
            name="email"
            label="Email *"
            value={formData.email}
            onChange={handleInputChange}
            fullWidth
            error={!!errors.email || !!errors.emailRegistered}
            helperText={errors.email || errors.emailRegistered}
            />
        </Box>

        {/* Full Name */}
        <TextField
            name="fullName"
            label="Full Name *"
            value={formData.fullName}
            onChange={handleInputChange}
            fullWidth
        />

        {/* Contact */}
        <TextField
            name="contact"
            label="Contact *"
            value={formData.contact}
            onChange={handleInputChange}
            fullWidth
        />

        {/* Title */}
        <FormControl fullWidth>
            <InputLabel>Title *</InputLabel>
            <Select
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            label="Title *"
            >
            <MenuItem value="">Select Title</MenuItem>
            <MenuItem value="Dr">Dr</MenuItem>
            <MenuItem value="Mr">Mr</MenuItem>
            <MenuItem value="Ms">Ms</MenuItem>
            <MenuItem value="Sr">Sr</MenuItem>
            <MenuItem value="Prof">Prof</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
            </Select>
        </FormControl>

        {/* Nationality */}
        <TextField
            name="nationality"
            label="Nationality *"
            value={formData.nationality}
            onChange={handleInputChange}
            fullWidth
        />

        {/* Password */}
        <TextField
            name="password"
            label="Password *"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            fullWidth
            error={!!errors.password}
            helperText={errors.password}
        />

        {/* Confirm Password */}
        <TextField
            name="passwordRetype"
            label="Confirm Password *"
            type="password"
            value={formData.passwordRetype}
            onChange={handleInputChange}
            fullWidth
            error={!!errors.passwordMatch}
            helperText={errors.passwordMatch}
        />

        {/* Form Error */}
        {errors.form && (
            <Box sx={{ gridColumn: '1 / -1' }}>
            <Alert severity="error">{errors.form}</Alert>
            </Box>
        )}

        {/* Submit Button */}
        <Button
            type="submit"
            variant="contained"
            color="primary"
            size="large"
            disabled={loading}
            sx={{ gridColumn: '1 / -1', py: 2 }}
        >
            {loading ? 'Registering...' : 'Register Now'}
        </Button>

        {/* Login Link */}
        <Button
            variant="outlined"
            color="secondary"
            size="large"
            sx={{ gridColumn: '1 / -1' }}
            onClick={() => navigate('/')}
        >
            Already have an account? Log In
        </Button>
        </Box>
    </form>

    {/* Why Register Modal */}
    <StyledModal
        open={showWhyModal}
        onClose={() => setShowWhyModal(false)}
    >
        <ModalContent>
        <Typography variant="h5" gutterBottom>
            Why Register?
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography paragraph>
            - Access to all application features
        </Typography>
        <Typography paragraph>
            - Submit your research projects
        </Typography>
        <Typography paragraph>
            - Track your submissions
        </Typography>
        <Typography paragraph>
            - Receive notifications
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button 
            variant="contained" 
            onClick={() => setShowWhyModal(false)}
            size={isMobile ? 'small' : 'medium'}
            >
            Close
            </Button>
        </Box>
        </ModalContent>
    </StyledModal>

    {/* University Selection Modal */}
    <StyledModal
        open={showUniversityModal}
        onClose={() => setShowUniversityModal(false)}
    >
        <ModalContent>
        <Typography variant="h5" gutterBottom>
            Select Your University
            <Badge 
            badgeContent={universities.length} 
            color="primary"
            sx={{ ml: 2 }}
            />
        </Typography>
        
        <Button
            variant="outlined"
            color="secondary"
            onClick={() => setShowUniversityNotListed(!showUniversityNotListed)}
            sx={{ mb: 2 }}
            size={isMobile ? 'small' : 'medium'}
        >
            {showUniversityNotListed ? 'Back to List' : 'My University Not Listed'}
        </Button>

        {showUniversityNotListed ? (
            <>
            <TextField
                label="Type University Name"
                value={formData.typedUniversity}
                onChange={(e) => {
                setFormData(prev => ({
                    ...prev,
                    typedUniversity: e.target.value,
                    universityName: e.target.value,
                    universityId: '0000' // Custom ID for unlisted universities
                }));
                }}
                fullWidth
                sx={{ mb: 2 }}
            />
            </>
        ) : (
            <>
            <TextField
                label="Search Universities"
                value={universitySearch}
                onChange={(e) => setUniversitySearch(e.target.value)}
                fullWidth
                sx={{ mb: 2 }}
            />

            <UniversityList>
                {filteredUniversities.length > 0 ? (
                filteredUniversities.map((university, index) => (
                    <ListItem
                    key={university.id}
                    button
                    onClick={() => handleUniversitySelect(university)}
                    selected={formData.universityId === university.id}
                    >
                    <ListItemText 
                        primary={`${index + 1}. ${university.name}`}
                        primaryTypographyProps={{ fontSize: isMobile ? '0.875rem' : '1rem' }}
                    />
                    </ListItem>
                ))
                ) : (
                <ListItem>
                    <ListItemText primary="No universities found" />
                </ListItem>
                )}
            </UniversityList>
            </>
        )}

        <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            mt: 3,
            flexDirection: isMobile ? 'column' : 'row',
            gap: isMobile ? 2 : 0
        }}>
            {formData.universityName && (
            <Typography variant="body1" sx={{ mb: isMobile ? 1 : 0 }}>
                Selected: <strong>{formData.universityName}</strong>
            </Typography>
            )}
            
            <Button
            variant="contained"
            onClick={() => setShowUniversityModal(false)}
            size={isMobile ? 'medium' : 'large'}
            fullWidth={isMobile}
            >
            Confirm Selection
            </Button>
        </Box>
        </ModalContent>
    </StyledModal>
    </ResponsivePaper>
);
};

export default Register;