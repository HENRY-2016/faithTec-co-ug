import React, { useEffect, useState } from 'react';
import "../../utilities/Main.css";
import "../../utilities/DynamicInputs.css";
import { TEXT_CONNECTION_ERROR, TEXT_DATA_LOADED } from '../../utilities/Text';
import useCustomToast from '../../hooks/useToast';
import axios from 'axios';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { APICamerasCategoriesStore, APICamerasCategoriesUpdate,
    APICamerasCategoriesDelete, APICamerasCategoriesAdminList} from '../../utilities/APIS'; // Assuming you have these API endpoints
import { formatCreatedAtDate, getStatus } from '../../utilities/Functions';
import { statusData } from '../../utilities/Common';

const Categories = () => {
    const [currentView, setCurrentView] = useState("LISTING");
    const [open, setOpen] = useState(false);
    const [pageData, setPageData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const [postStatus, setPostStatus] = useState('ADD');
    const [modalStatus, setModalStatus] = useState('DELETE');
    const [isEditing, setIsEditing] = useState(false);
    const [updateId, setUpdateId] = useState('');

    // Form states
    const [name, setName] = useState('');
    const [shortName, setShortName] = useState('');
    const [status, setStatus] = useState('');
    const [description, setDescription] = useState('');

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);

    useEffect(() => {
        fetchData();
    },[]);

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.get(APICamerasCategoriesAdminList);
            const data = Array.isArray(response.data.data) ? response.data.data.reverse() : [];
            setPageData(data);
            showToast("Success", TEXT_DATA_LOADED, "success");
        } catch (error) {
            handleApiError(error);
        } finally {
            setLoading(false);
        }
    };

    const handleApiError = (error) => {
        let errorMessage = "Failed to load data";
        if (error.response) {
            errorMessage = error.response.data.message || error.message;
        } else if (error.code === "ERR_NETWORK") {
            errorMessage = TEXT_CONNECTION_ERROR;
        }
        setError(errorMessage);
        showToast("Error", errorMessage, "error");
    };

    const handleListing = () => {
        setCurrentView("LISTING");
        setIsEditing(false);
        setUpdateId('');
        setDescription('');
        setName('');
        setShortName('');
        setStatus('');
    };

    const handleAdding = () => {
        setCurrentView("ADDING");
    };

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleDelete = (id) => {
        setUpdateId(id);
        setPostStatus("DELETE");
        setModalStatus("DELETE");
        handleOpen();
    };

    const handleView = (id) => {
        const selectedItem = pageData.find(item => item.id === id);
        if (selectedItem) {
            setName(selectedItem.name);
            setShortName(selectedItem.shortName);
            setStatus(selectedItem.status);
            setDescription (selectedItem.description);
        }
        setCurrentView("VIEWING");
    };

    const handleEdit = (id) => {
        const selectedItem = pageData.find(item => item.id === id);
        if (selectedItem) {
            setName(selectedItem.name);
            setShortName(selectedItem.shortName);
            setStatus(selectedItem.status);
            setDescription (selectedItem.description);
        }
        setUpdateId(id);
        setPostStatus("UPDATE");
        setCurrentView("ADDING");
        setIsEditing(true);
    };



    const handleFormReset = () => {
        setStatus('');
        setName('');
        setShortName('');
        setDescription('');
        setUpdateId('');
        setIsEditing(false);
        setPostStatus('ADD');
    };

    // Pagination calculations
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = pageData.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(pageData.length / itemsPerPage);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(!postStatus==="DELETE"){
            if (!name.trim()) {
                showToast("Error", "Title is required", "error");
                return;
            }
            if (!description.trim()) {
                showToast("Error", "Description is required", "error");
                return;
            }
        }

        const formDataToSend = new FormData();
        formDataToSend.append('name', name);
        formDataToSend.append('status', status);
        formDataToSend.append('description', description);
        formDataToSend.append('shortName', shortName);

        // Only append updateId for UPDATE/DELETE operations
        if (postStatus === "UPDATE" || postStatus === "DELETE") {
            formDataToSend.append('updateId', updateId);
        }

        try {
            let apiUrl, method;
            if (postStatus === "ADD") {
                apiUrl = APICamerasCategoriesStore;
                method = 'post';
            } else if (postStatus === "UPDATE") {
                apiUrl = APICamerasCategoriesUpdate;
                method = 'post';
            } else if (postStatus === "DELETE") {
                apiUrl = APICamerasCategoriesDelete;
                method = 'post';
            }

            const response = await axios({
                method,
                url: apiUrl,
                data: formDataToSend,
            });

            if (response.data.status === "success") {
                showToast("Success", response.data.message, "success");
                handleFormReset();
                fetchData();
                if (postStatus === "DELETE") {
                    handleClose();
                }
                setCurrentView("LISTING");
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
        <div>
            {currentView === "LISTING" && (
                <>
                    <Button variant="contained" onClick={handleAdding}>
                        Add New Record
                    </Button>
                    <br /><br />
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Short Name</th>
                                    <th>Name</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.map((item, index) => (
                                    <tr key={index}>
                                        <td>{indexOfFirstItem + index + 1}</td>
                                        <td>{item.shortName}</td>
                                        <td>{item.name}</td>
                                        <td>{getStatus(item.status)}</td>
                                        <td>{formatCreatedAtDate(item.created_at)}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button className="btn btn-sm btn-primary" onClick={() => handleView(item.id)}>
                                                    <i className="fas fa-eye">View</i>
                                                </button>
                                                <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item.id)}>
                                                    <i className="fas fa-edit">Edit</i>
                                                </button>
                                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(item.id)}>
                                                    <i className="fas fa-trash">Delete</i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="pagination">
                        <button
                            className={`pagination-item pagination-arrow ${currentPage === 1 ? 'disabled' : ''}`}
                            onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            <i className="fas fa-chevron-left"></i>
                        </button>

                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                            <button
                                key={number}
                                className={`pagination-item ${currentPage === number ? 'active' : ''}`}
                                onClick={() => handlePageChange(number)}
                            >
                                {number}
                            </button>
                        ))}

                        <button
                            className={`pagination-item pagination-arrow ${currentPage === totalPages ? 'disabled' : ''}`}
                            onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            <i className="fas fa-chevron-right"></i>
                        </button>
                    </div>
                </>
            )}


            {currentView === "VIEWING" && (
                <>
                    <Button variant="contained" onClick={handleListing}>
                        Back to Listing
                    </Button>
                    <br /><br />

                    <div className="scroll-container">
                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Name <span className="required">*</span></h3>
                            <p>{name}</p>
                            <br />
                            <h3>Short Name <span className="required">*</span></h3>
                            <p>{shortName}</p>
                            <br />
                            <h3>Status <span className="required">*</span></h3>
                            <p>{getStatus(status)}</p>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Description <span className="required">*</span></h3>
                            {description}
                        </div>
                        <div className="spacer"></div>
                    </div>
                </>
            )}
            {currentView === "ADDING" && (
                <>
                    <Button variant="contained" onClick={handleListing}>
                        Back to Listing
                    </Button>
                    <br /><br />

                    <form id="blogForm" onSubmit={handleSubmit}>
                        <div className="scroll-container">
                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3 >Name <span className="required">*</span></h3>
                                <input
                                    className="form-control"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                                <br></br>
                                <h3 >Short Name <span className="required">*</span></h3>
                                <input
                                    className="form-control"
                                    value={shortName}
                                    onChange={(e) => setShortName(e.target.value)}
                                    placeholder='ONLY 2 LETTERS eg BN'
                                    required
                                />
                                <br></br>
                                <h3>Status <span className="required">*</span></h3>
                                <select className="form-control" onChange={(e) => setStatus(e.target.value)} >
                                    <option value={status}>{getStatus(status) || "--Select Status--"}</option>
                                        {statusData.map((item,index)=>(<option key={index} value={item.id} >{item.name}</option>))}
                                </select>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3>Description <span className="required">*</span></h3>
                                <textarea
                                        className="form-control"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                            </div>
                            <div className="spacer"></div>
                            <div className='record-card display-card' >
                                <div className="form-actions">
                                    <Button type="submit" variant="contained" color="success">
                                        {isEditing ? 'Update Record' : 'Create New'}
                                    </Button>
                                    <Button type="button" variant="contained" color="error" onClick={handleFormReset}>
                                        Reset Form
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </form>
                </>
            )}

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2" mb={2}>
                        Confirm Deletion
                    </Typography>

                    <Stack sx={{ overflowY: 'auto', flex: 1, py: 2 }}>
                        {modalStatus === "DELETE" && (
                            <>
                                <div style={{ textAlign: 'center' }}>
                                    <h2>Confirm Record Deletion</h2>
                                    <p>Are you sure you want to delete this record?</p>
                                    <br />
                                </div>

                                <Stack direction="row" spacing={2} justifyContent="flex-end">
                                    <Button variant="outlined" onClick={handleClose}>
                                        Cancel
                                    </Button>
                                    <Button
                                        type="button"
                                        color='error'
                                        variant="contained"
                                        onClick={handleSubmit}
                                    >
                                        Yes, Delete
                                    </Button>
                                </Stack>
                            </>
                        )}
                    </Stack>
                </Box>
            </Modal>
        </div>
    );
};

const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 700,
    maxHeight: '80vh',
    bgcolor: 'background.paper',
    boxShadow: 24,
    p: 4,
    borderRadius: 1,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
};

export default Categories;