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
import { headers } from '../../utilities/Env';
import { APIQuotesStore, APIQuotesUpdate, APIQuotesDelete, APIQuotesList } from '../../utilities/APIS';
import { formatCreatedAtDate } from '../../utilities/Functions';

const Quotes = () => {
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
    const [email, setEmail] = useState('');
    const [fullName, setFullName] = useState('');
    const [service, setService] = useState('');
    const [contact, setContact] = useState('');
    const [address, setAddress] = useState('');
    const [additionals, setAdditionals] = useState('');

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
            const response = await axios.get(APIQuotesList, { headers });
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
        let errorservice = "Failed to load data";
        if (error.response) {
            errorservice = error.response.data.service || error.service;
        } else if (error.code === "ERR_NETWORK") {
            errorservice = TEXT_CONNECTION_ERROR;
        }
        setError(errorservice);
        showToast("Error", errorservice, "error");
    };

    const handleListing = () => {
        setCurrentView("LISTING");
        setIsEditing(false);
        setUpdateId('');
        setName('');
        setEmail('');
        setFullName('')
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
            setEmail(selectedItem.email);
            setFullName(selectedItem.fullName);
            setService(selectedItem.service)
            setContact(selectedItem.contact);
            setAdditionals(selectedItem.additionals);
            setAddress(selectedItem.address);
        }
        setCurrentView("VIEWING");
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


        const formDataToSend = new FormData();

        // Only append updateId for UPDATE/DELETE operations
        if (postStatus === "UPDATE" || postStatus === "DELETE") {
            formDataToSend.append('updateId', updateId);
        }

        try {
            let apiUrl, method;
            if (postStatus === "ADD") {
                apiUrl = APIQuotesStore;
                method = 'post';
            } else if (postStatus === "UPDATE") {
                apiUrl = APIQuotesUpdate;
                method = 'post';
            } else if (postStatus === "DELETE") {
                apiUrl = APIQuotesDelete;
                method = 'post';
            }

            const response = await axios({
                method,
                url: apiUrl,
                data: formDataToSend,
            });

            if (response.data.status === "success") {
                showToast("Success", response.data.service, "success");
                fetchData();
                if (postStatus === "DELETE") {
                    handleClose();
                }
                setCurrentView("LISTING");
            } else {
                // Handle unexpected success response without data
                showToast("Warning", response.data.service || "Operation completed with warnings", "warning");
            }
        } catch (error) {
            if (error.response) {
                // Server responded with a status code outside 2xx
                const { status, data } = error.response;
                if (status === 422) {
                    // Validation errors
                    const errors = data.errors || {};
                    let errorservices = [];
                    // Format validation errors for display
                    for (const field in errors) {
                        errorservices.push(`${field}: ${errors[field].join(', ')}`);
                    }
                    showToast(
                        "Validation Error",
                        errorservices.join('\n') || "Please correct the form errors",
                        "error"
                    );
                } else if (status === 409) {
                    // Conflict - duplicate entry
                    showToast("Error", data.service || "This record already exists", "error");
                } else if (status >= 500) {
                    // Server errors
                    showToast("Server Error", data.service || "Internal server error", "error");
                } else {
                    // Other 4xx errors
                    showToast("Error", data.service || "Request failed", "error");
                }
            } else if (error.request) {
                // Request was made but no response received
                showToast("Network Error", "No response from server. Please check your connection.", "error");
            } else {
                // Something happened in setting up the request
                showToast("Error", error.service || "An unexpected error occurred", "error");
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
                    <br /><br />
                    <div className="table-container">
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Service</th>
                                    <th>Customer</th>
                                    <th>Contact</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentItems.map((item, index) => (
                                    <tr key={index}>
                                        <td>{indexOfFirstItem + index + 1}</td>
                                        <td>{item.name}</td>
                                        <td>{item.fullName}</td>
                                        <td>{item.contact}</td>
                                        <td>{formatCreatedAtDate(item.created_at)}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button className="btn btn-sm btn-primary" onClick={() => handleView(item.id)}>
                                                    <i className="fas fa-eye">View</i>
                                                </button>
                                                {/* <button className="btn btn-sm btn-warning" onClick={() => handleEdit(item.id)}>
                                                    <i className="fas fa-edit">Edit</i>
                                                </button> */}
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
                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3>fullName <span className="required">*</span></h3>
                                <p>{fullName}</p>
                                <br></br>
                                <h3>Contact <span className="required">*</span></h3>
                                <p>{contact}</p>
                                <br></br>
                                <h3>Email <span className="required">*</span></h3>
                                <p>{email}</p>
                            </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>service <span className="required">*</span></h3>
                            <p>{service}</p>
                            <br></br>
                            <h3>Address <span className="required">*</span></h3>
                            <p>{address}</p>
                            <br></br>
                            <h3>Additionals <span className="required">*</span></h3>
                            <p>{additionals}</p>
                        </div>
                    </div>
                    </div>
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

export default Quotes;