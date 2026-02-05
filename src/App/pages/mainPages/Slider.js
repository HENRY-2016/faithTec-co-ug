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
import { APISliderStore, APISliderUpdate, APISliderDelete, APISliderAdminList, BASE_URL } from '../../utilities/APIS'; // Assuming you have these API endpoints
import { formatCreatedAtDate, getStatus } from '../../utilities/Functions';
import { navItems, statusData } from '../../utilities/Common';

const Slider = () => {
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
    const [imagePreview, setImagePreview] = useState(null);

    // Form states
    const [title, setTitle] = useState('');
    const [status, setStatus] = useState('');
    const [button, setButton] = useState('');
    const [link, setLink] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState(null);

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
            const response = await axios.get(APISliderAdminList, { headers });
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
        setTitle('');
        setStatus('');
        setButton('');
        setLink('');
        setDescription('');
        setImage(null);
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
            setTitle(selectedItem.title);
            setStatus(selectedItem.status);
            setButton(selectedItem.button);
            setLink(selectedItem.link);
            setDescription(selectedItem.description);
            setImagePreview(BASE_URL+selectedItem.image);
        }
        setCurrentView("VIEWING");
    };

    const handleEdit = (id) => {
        const selectedItem = pageData.find(item => item.id === id);
        if (selectedItem) {
            setTitle(selectedItem.title);
            setStatus(selectedItem.status);
            setButton(selectedItem.button);
            setLink(selectedItem.link);
            setDescription(selectedItem.description);
            setImagePreview(BASE_URL+selectedItem.image);
        }
        setUpdateId(id);
        setPostStatus("UPDATE");
        setCurrentView("ADDING");
        setIsEditing(true);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFormReset = () => {
        setTitle('');
        setStatus('');
        setButton('');
        setLink('');
        setDescription('');
        setImage(null);
        setImagePreview(null);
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
            if (!title.trim()) {
                showToast("Error", "Title is required", "error");
                return;
            }
            if (!image && postStatus === "ADD") {
                showToast("Error", "Image is required", "error");
                return;
            }
        }

        const formDataToSend = new FormData();
        formDataToSend.append('title', title);
        formDataToSend.append('status', status);
        formDataToSend.append('link', 'link');
        formDataToSend.append('description',description);
        formDataToSend.append('button', 'button');
        if (image) {
            formDataToSend.append('image', image);
        }

        // Only append updateId for UPDATE/DELETE operations
        if (postStatus === "UPDATE" || postStatus === "DELETE") {
            formDataToSend.append('updateId', updateId);
        }

        try {
            let apiUrl, method;
            if (postStatus === "ADD") {
                apiUrl = APISliderStore;
                method = 'post';
            } else if (postStatus === "UPDATE") {
                apiUrl = APISliderUpdate;
                method = 'post';
            } else if (postStatus === "DELETE") {
                apiUrl = APISliderDelete;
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
                                    <th>Title</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.map((item, index) => (
                                    <tr key={index}>
                                        <td>{indexOfFirstItem + index + 1}</td>
                                        <td>{item.title}</td>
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
                            <h3>Title <span className="required">*</span></h3>
                            <p>{title}</p>
                            <br />
                            <h3>Status <span className="required">*</span></h3>
                            <p>{getStatus(status)}</p>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <div className="blog-image-container">
                                <h3>Image <span className="required">*</span></h3>
                                {imagePreview && (
                                    <div className="blog-image-preview">
                                        <img src={imagePreview} alt="Blog preview" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Description <span className="required">*</span></h3>
                            <p>{description}</p>
                        </div>

                        <div className="spacer"></div>
                        {/* <div className="record-card display-card">
                            <h3>Button Name <span className="required">*</span></h3>
                            <p>{button}</p>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Link Page <span className="required">*</span></h3>
                            <p>{link}</p>
                        </div>
                        <div className="spacer"></div> */}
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
                                <h3 >Title <span className="required">*</span></h3>
                                <input
                                    className="form-control"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                                <br></br>
                                <h3>Status <span className="required">*</span></h3>
                                <select className="form-control" name='forward_to' onChange={(e) => setStatus(e.target.value)} >
                                    <option value={status}>{getStatus(status) || "--Select Status--"}</option>
                                        {statusData.map((item,index)=>(<option key={index} value={item.id} >{item.name}</option>))}
                                </select>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <div className="blog-image-container">
                                    <h3>Image <span className="required">*</span></h3>
                                    <div className="blog-image-upload" onClick={() => document.getElementById('blog-image-input').click()}>
                                        {imagePreview ? (
                                            <div className="blog-image-preview">
                                                <img src={imagePreview} alt="Blog preview" />
                                                <div className="image-overlay-text">
                                                    {isEditing ? "Click to change image" : "Image preview"}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="blog-image-placeholder">
                                                <i className="fas fa-image"></i>
                                                <span>Click to upload an image</span>
                                            </div>
                                        )}
                                        <input
                                            id="blog-image-input"
                                            type="file"
                                            style={{ display: 'none' }}
                                            onChange={handleImageChange}
                                            accept="image/*"
                                            required={!isEditing} // Only require for new posts
                                        />
                                    </div>
                                    {imagePreview && (
                                        <div className="blog-image-actions">
                                            <button 
                                                className="blog-image-remove-btn"
                                                onClick={() => {
                                                    setImagePreview(null);
                                                    setImage(null);
                                                }}
                                            >
                                                Remove Image
                                            </button>
                                            {isEditing && !image && (
                                                <div className="image-note">
                                                    Note: Existing image will be kept if no new image is uploaded
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3 >Description <span className="required">*</span></h3>
                                <input
                                    className="form-control"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </div>
                            {/* <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3 >Button Name <span className="required">*</span></h3>
                                <input
                                    className="form-control"
                                    value={button}
                                    onChange={(e) => setButton(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3>Link Page Name <span className="required">*</span></h3>
                                <select className="form-control"  onChange={(e) => setLink(e.target.value)} >
                                    <option value={link}>{link || "-- Select Page --"}</option>
                                        {navItems.map((item,index)=>(<option key={index} value={item.href} >{item.text}</option>))}
                                </select>
                            </div> */}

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

export default Slider;