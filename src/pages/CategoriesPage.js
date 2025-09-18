import React, { useState, useEffect } from 'react';
import { 
Container, 
Typography, 
Button, 
List, 
ListItem, 
ListItemText, 
Paper, 
TextField,
Dialog,
DialogTitle,
DialogContent,
DialogActions,
IconButton,
Box,
Chip,
Avatar,
Divider,
useTheme,
Grid,
Slide,
MenuItem,
InputLabel,
FormControl,
Select,
TablePagination
} from '@mui/material';
import { 
Delete, 
Add, 
Category, 
Warning,
CheckCircle,
Cancel
} from '@mui/icons-material';

import {
Menu as MenuIcon,
Close as CloseIcon,
Add as AddIcon,
Search as SearchIcon,
FilterList as FilterIcon,
Refresh as RefreshIcon,
Autorenew as RenewalIcon,
MoreVert as MoreIcon,
Edit as EditIcon,
Delete as DeleteIcon,
Visibility as ViewIcon,
ArrowBack as BackIcon,
ArrowForward as ForwardIcon,
Today as TodayIcon,
DateRange as DateRangeIcon,
CalendarToday as CalendarIcon,
Male as MaleIcon,
Female as FemaleIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import axios from 'axios';
import useCustomToast from '../hooks/useToast';
import { APICategoriesDelete, APICategoriesList, APICategoriesStore, APICategoriesUpdate, APIProductsList } from '../services/APIs';
import { headers } from '../services/authHelpers';
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../services/Text';
import { formatCreatedAtDate, formatNumberWithComma, getStatusById, recordsPerPage, statusData } from '../utils/helpers';
const CategoriesPage = () => {
    const theme = useTheme();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const [updateId, setUpdateId] = useState('');
    const [postStatus, setPostStatus] = useState('ADD');

	const [pageState, setPageState] = useState({
        pageData:[],
        productsData:[],
        });
	const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(recordsPerPage);
	const [selectedRecord, setSelectedRecord] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [formData, setFormData] = useState({
		name:'',
		shortName:'',
		status:'',
		description: ''
    });
	const [filters, setFilters] = useState({
        name: '', shortName:'',
		dateFrom: '',dateTo:''
    });
    const [errors, setErrors] = useState({
        name: false,
        description: false,
        shortName: false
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
			const [pageRes,prodsRes] = await Promise.all([
				axios.get(APICategoriesList, { headers }),
				axios.get(APIProductsList, { headers }),
			]);

			// Process locations data
			const cats = Array.isArray(pageRes.data.data) ? pageRes.data.data.reverse() : [];
			const prods = Array.isArray(prodsRes.data.data) ? prodsRes.data.data.reverse() : [];


			setPageState(prev => ({
						...prev,
						pageData: cats,
						productsData: prods,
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

	    // Filter clients based on search term and filters
    const filteredData = pageState.pageData.filter(client => {
        const matchesSearch = searchTerm === '' ||
            client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.shortName.toLowerCase().includes(searchTerm.toLowerCase());


        // First name filter
        const matchesName = !filters.name || 
            client.name.toLowerCase().includes(filters.name.toLowerCase());

        // short name filter
        const matchesShortName = !filters.shortName ||
            client.shortName.toLowerCase().includes(filters.shortName.toLowerCase());

        // Date range filter
        let matchesDate = true;
        if (filters.dateFrom) {
            const crecordDate = new Date(client.created_at).toISOString().split('T')[0];
            const filterFromDate = new Date(filters.dateFrom).toISOString().split('T')[0];
            matchesDate = matchesDate && crecordDate >= filterFromDate;
        }

        if (filters.dateTo) {
            const crecordDate = new Date(client.created_at).toISOString().split('T')[0];
            const filterToDate = new Date(filters.dateTo).toISOString().split('T')[0];
            matchesDate = matchesDate && crecordDate <= filterToDate;
        }

        return matchesSearch && matchesName && matchesShortName &&matchesDate;
    });

    // Pagination handlers
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

	// get Total products
	const getTotalProducts = (id)=>{
		let Id = parseInt(id);
		let total = pageState.productsData.filter(p => p.category === Id).length
		return formatNumberWithComma(total) || 0;
	}
    // Dialog handlers
    const handlefilterOptions = () => setFilterOptions(true);
    const handleCloseOptions = () => setFilterOptions(false);

    const handleOpenAdd = () => {
        setPostStatus("ADD")
		setFormData({
            name: '', description:'',
			shortName:'',status:'',
        });
        setOpenAdd(true);
    }
    const handleCloseAdd = () => {setOpenAdd(false);};

    const handleOpenView = (record) => {
        setSelectedRecord(record);
        setOpenView(true);
    };
    const handleCloseView = () => setOpenView(false);

    const handleOpenEdit = (record) => {
        setSelectedRecord(record);
        setUpdateId(record.id)
        setPostStatus("UPDATE")
        setFormData({
            name:record.name,
            shortName:record.shortName,
            description: record.description,
        });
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


    // Form handlers
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Reset error for this field
        setErrors(prev => ({
            ...prev,
            [name]: false
        }));

        // Field-specific validation
        if (name === 'status') {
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
        } else if (name === 'name' || name === 'description') {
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
            shortName: '',
            dateFrom: '',
            dateTo: ''
        });
        setSearchTerm('');
        handleCloseOptions();
    };


    const validateForm = () => {
        const errors = [];
        if (!formData.name.trim()) errors.push('Name is required');
        if (!formData.description.trim()) errors.push('Description is required');
        if (!formData.shortName.trim()) errors.push('shortName is required');
        if (!String(formData.status || "").trim) errors.push('Status is required');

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
	const handleFormDataReset = () =>{
		setFormData({
			name:'',
			shortName:'',
			status:'',
			description: ''
		})
	}
    const handleSubmit = async (e) => {
		e.preventDefault();
        if (postStatus !== "DELETE"){
            if (!validateForm()) return;
        }

        const formDataToSend = new FormData();
        formDataToSend.append('name', formData.name);
        formDataToSend.append('status', formData.status);
        formDataToSend.append('shortName', formData.shortName);
        formDataToSend.append('description',formData.description);

        // Only append updateId for UPDATE/DELETE operations
        if (postStatus === "UPDATE" || postStatus === "DELETE") {
            formDataToSend.append('updateId', updateId);
        }

        try {
            let apiUrl, method;
            if (postStatus === "ADD") {
                apiUrl = APICategoriesStore;
                method = 'post';
            } else if (postStatus === "UPDATE") {
                apiUrl = APICategoriesUpdate;
                method = 'post';
            } else if (postStatus === "DELETE") {
                apiUrl = APICategoriesDelete;
                method = 'post';
            }

            const response = await axios({
                method,
                url: apiUrl,
                data: formDataToSend,
				headers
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
    <Container maxWidth="md" sx={{ py: 3 }}>
		<Paper elevation={2} sx={{ p: 3, mb: 3, borderRadius: 3 }}>
			<Box sx={{ display: 'flex', gap: 2 }}>
				<Typography variant="h6" sx={{
				fontWeight: 'bold',
				color: theme.palette.primary.main
				}}>
				Categories Management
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
					Add New Category
				</Button>
			</Box>
			{/* Search Bar */}
                <Box sx={{ mb: 3,marginTop:2 }}>
                    <Paper sx={{ p: '2px 4px', display: 'flex', alignItems: 'center' }}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        placeholder="Search Categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                        startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
                        sx: { border: 'none', '& fieldset': { border: 'none' } }
                        }}
                        sx={{
                                borderRadius: '50px'
                        }}
                    />
                    </Paper>
                </Box>

                {/* Active Filters Display */}
                {(filters.shortName || filters.name || filters.dateFrom || filters.dateTo) && (
                <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {filters.shortName && (
                    <Chip
                        label={`Short Name: ${filters.shortName}`}
                        onDelete={() => setFilters(prev => ({ ...prev, shortName: '' }))}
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
				<Box sx={{
				p: 2,
				backgroundColor: theme.palette.primary.main,
				display: 'flex',
				alignItems: 'center'
				}}>
				<Category sx={{ color: 'white', mr: 1 }} />
				<Typography variant="h6" sx={{
					color: 'white',
					fontWeight: 'bold'
				}}>
					Current Categories ({formatNumberWithComma(pageState.pageData.length)})
				</Typography>
				</Box>

				{filteredData.length === 0 ? (
				<Box sx={{
					display: 'flex',
					flexDirection: 'column',
					alignItems: 'center',
					py: 4,
					color: 'text.secondary'
				}}>
					<Category sx={{ fontSize: 60, mb: 2 }} />
					<Typography variant="h6">No categories found</Typography>
					<Typography variant="body2">Add your first category above</Typography>
				</Box>
				) : (
					<>
				<List>
					{filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((category, index) => (
					<React.Fragment key={index}>
						<ListItem
						sx={{
							'&:hover': {
							backgroundColor: theme.palette.action.hover
							}
						}}
						secondaryAction={
							<>
								<IconButton
								edge="end"
								onClick={() => handleOpenView(category)}
								color="primary"
								sx={{
									'&:hover': {
									backgroundColor: theme.palette.info.light
									}
								}}
								>
								<ViewIcon/>
								</IconButton>
								<IconButton
								edge="end"
								onClick={() => handleOpenEdit (category)}
								color="secondary"
								sx={{
									'&:hover': {
									backgroundColor: theme.palette.success.light
									}
								}}
								>
								<EditIcon/>
								</IconButton>

								<IconButton
								edge="end"
								onClick={() => handleOpenDelete(category)}
								color="error"
								sx={{
									'&:hover': {
									backgroundColor: theme.palette.error.light
									}
								}}
								>
								<Delete />
								</IconButton>
							</>
						}
						>
						<Avatar sx={{
							backgroundColor: theme.palette.primary.light,
							color: theme.palette.primary.main,
							mr: 2,
							width: 32,
							height: 32
						}}>
							<Typography variant="body2" sx={{ fontWeight: 'bold' }}>
							{page * rowsPerPage + index + 1}
							</Typography>
						</Avatar>
						<ListItemText
							primary={
							<Typography variant="body1" sx={{ fontWeight: 'medium' }}>
								{category.name}<br></br>
								{category.shortName.toUpperCase()} | {getStatusById(category.status)}<br></br>
								{formatCreatedAtDate(category.created_at)}
							</Typography>
							}
							secondary={
							<Chip
								label={`${getTotalProducts(category.id)} products`}
								size="small"
								color="secondary"
								sx={{ mt: 0.5 }}
							/>
							}
						/>
						</ListItem>
						{index < filteredData.length - 1 && <Divider />}
					</React.Fragment>
					))}
				</List>
				{/* Pagination */}
				<TablePagination
				rowsPerPageOptions={[5, 10, 25,50,100]}
				component="div"
				count={filteredData.length}
				rowsPerPage={rowsPerPage}
				page={page}
				onPageChange={handleChangePage}
				onRowsPerPageChange={handleChangeRowsPerPage}
				sx={{ mt: 2 }}
				/>
				</>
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
				Show All Categories
				</Button>

				<Button
				variant="outlined"
				color="primary"
				startIcon={<TodayIcon />}
				onClick={applyTodayFilter}
				sx={{ textTransform: 'none' }}
				>
				Show Today's Categories
				</Button>

				<Divider>OR</Divider>

				<TextField
					fullWidth
					label="Name"
					name="name"
					value={filters.name}
					onChange={handleFilterChange}
				/>

				<TextField
					fullWidth
					label="short Name"
					name="shortName"
					value={filters.shortName}
					onChange={handleFilterChange}
				/>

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

		{/* Add Category Dialog */}
		<Dialog
			open={openAdd}
			onClose={handleCloseAdd}
			TransitionComponent={Transition}
			fullWidth
			maxWidth="sm"
		>
			<DialogTitle sx={{ textAlign: 'center' }}>Add / Edit Category</DialogTitle>
			<DialogContent>
			<Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
				<Grid container spacing={2}>
				<Grid item xs={12} sm={6}>
					<TextField
					fullWidth
					label="Category Name"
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
					label="Short Name (2 letters)"
					name="shortName"
					value={formData.shortName}
					autoComplete="off"
					onChange={handleInputChange}
					error={errors.description}
					helperText={errors.description ? "Letters only" : ""}
					required
					/>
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
						<MenuItem >{formData.status && getStatusById(formData.status) || ""}</MenuItem>
						{statusData.map((item,index)=>(
							<MenuItem key={index} value={item.id}>{item.name}</MenuItem>
						))}
					</Select>
					</FormControl>
				</Grid>
				<TextField
				fullWidth
				label="Description"
				name="description"
				value={formData.description}
				autoComplete="off"
				onChange={handleInputChange}
				error={errors.description}
				helperText={errors.description ? "Letters only" : ""}
				required
				/>
				</Grid>
				<DialogActions sx={{ mt: 3, px: 0 }}>
				<Button
					color="error"
					onClick={handleCloseAdd}
					variant="contained"
				>
					Close
				</Button>
				<Button
					type="submit"
					color="primary"
					variant="contained"
				>
					Add Category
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
			maxWidth="sm"
		>
			<DialogTitle sx={{ textAlign: 'center' }}><b>Category Details</b></DialogTitle>
			<DialogContent>
			{selectedRecord && (
				<Box container spacing={2} sx={{ p: 2, alignItems:'center' }}>

					<Typography variant="subtitle2"><b>Name : </b><br></br>{selectedRecord.name}</Typography>
					<br></br>

					<Typography variant="subtitle2"><b>Short Name : </b><br></br>{selectedRecord.shortName}</Typography>
					<br></br>

					<Typography variant="subtitle2"><b>Description : </b><br></br>{selectedRecord.description} </Typography>

					<br></br>
					<Typography variant="subtitle2"><b>Created Date </b> <br></br>{formatCreatedAtDate(selectedRecord.created_at)}</Typography>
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
				{selectedRecord.name} <br></br> {selectedRecord.description}
				</Typography>
			)}
			</DialogContent>
			<DialogActions>
			<Button
				color="error"
				onClick={handleCloseDelete}
				variant="contained"
			>
				Close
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

export default CategoriesPage;

const Transition = React.forwardRef(function Transition(props, ref) {
return <Slide direction="up" ref={ref} {...props} />;
});