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
import { APICamerasServicesStore, APICamerasServicesUpdate,
    APICamerasServicesDelete, APICamerasServicesAdminList,
    BASE_URL, APICamerasCategoriesList} from '../../utilities/APIS'; // Assuming you have these API endpoints
import { formatCreatedAtDate, getNameById, getStatus } from '../../utilities/Functions';
import { statusData } from '../../utilities/Common';

const Services = () => {
    const [currentView, setCurrentView] = useState("LISTING");
    const [open, setOpen] = useState(false);
    const [pageData, setPageData] = useState([]);
    const [categoriesData, setCategoriesData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const showToast = useCustomToast();
    const [postStatus, setPostStatus] = useState('ADD');
    const [modalStatus, setModalStatus] = useState('DELETE');
    const [isEditing, setIsEditing] = useState(false);
    const [updateId, setUpdateId] = useState('');
    const [imagePreview, setImagePreview] = useState(null);
    const [imagePreview1, setImagePreview1] = useState(null);
    const [imagePreview2, setImagePreview2] = useState(null);
    const [imagePreview3, setImagePreview3] = useState(null);


    // Form states
    const [title, setTitle] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [status, setStatus] = useState('');
    const [image, setImage] = useState(null);
    const [image1, setImage1] = useState(null);
    const [image2, setImage2] = useState(null);
    const [image3, setImage3] = useState(null);
    const [shortDescription, setShortDescription] = useState([{ data: '' }]);
    const [longDescription, setLongDescription] = useState([{ data: '' }]);
    const [highlights, setHighlights] = useState([{ data: '' }]);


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
                const [pageDatResponse,wingsResponse] = await Promise.all([
                    axios.get(APICamerasServicesAdminList, { headers }),
                    axios.get(APICamerasCategoriesList, { headers }),
                ]);

                    // Process locations data
                const data = Array.isArray(pageDatResponse.data.data)
                        ? pageDatResponse.data.data.reverse() : [];
                    // filter for a given category
                setPageData(data);

                const wings = Array.isArray(wingsResponse.data.data)
                        ? wingsResponse.data.data: [];
                setCategoriesData(wings);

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
        setCategoryId('');
        setStatus('');
        setImage(null);
        setImage1(null);
        setImage2(null);
        setImage3(null);
        setImagePreview(null);
        setImagePreview1(null);
        setImagePreview2(null);
        setImagePreview3(null);
        setShortDescription([{ data: '' }]);
        setLongDescription([{ data: '' }]);
        setHighlights([{ data: '' }]);
    };

    const handleAdding = () => {
        setCurrentView("ADDING");
    };

    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    const handleAddInput = (currentInputs, setter) => {
        const newInputs = [...currentInputs, { data: '' }];
        setter(newInputs);
    };

    const handleDeleteInput = (currentInputs, setter) => {
        if (currentInputs.length <= 1) return;
        const newInputs = [...currentInputs];
        newInputs.pop();
        setter(newInputs);
    };

    const handleTextInputChange = (text, index, currentInputs, setter) => {
        const newInputs = [...currentInputs];
        newInputs[index] = { data: text };
        setter(newInputs);
    };

    const handleDelete = (id) => {
        setUpdateId(id);
        setPostStatus("DELETE");
        setModalStatus("DELETE");
        handleOpen();
    };

    const handleView = (id) => {
        const selectedItem = pageData.find(item => item.id === id);
        console.log("selectedItem"+JSON.stringify(selectedItem.description))
        if (selectedItem) {
            setTitle(selectedItem.title);
            setCategoryId(selectedItem.categoryId);
            setStatus(selectedItem.status);
            setImagePreview(BASE_URL+selectedItem.image);
            setImagePreview1(BASE_URL+selectedItem.image1);
            setImagePreview2(BASE_URL+selectedItem.image2);
            setImagePreview3(BASE_URL+selectedItem.image3);
            setShortDescription(JSON.parse(selectedItem.shortDescription || '[{"data":""}]'));
            setLongDescription(JSON.parse(selectedItem.longDescription || '[{"data":""}]'));
            setHighlights(JSON.parse(selectedItem.highlights || '[{"data":""}]'));
        }
        setCurrentView("VIEWING");
    };

    const handleEdit = (id) => {
        const selectedItem = pageData.find(item => item.id === id);
        if (selectedItem) {
            setTitle(selectedItem.title);
            setCategoryId(selectedItem.categoryId);
            setStatus(selectedItem.status);
            setImagePreview(BASE_URL+selectedItem.image);
            setImagePreview1(BASE_URL+selectedItem.image1);
            setImagePreview2(BASE_URL+selectedItem.image2);
            setImagePreview3(BASE_URL+selectedItem.image3);
            setShortDescription(JSON.parse(selectedItem.shortDescription || '[{"data":""}]'));
            setLongDescription(JSON.parse(selectedItem.longDescription || '[{"data":""}]'));
            setHighlights(JSON.parse(selectedItem.highlights || '[{"data":""}]'));
        }
        setUpdateId(id);
        setPostStatus("UPDATE");
        setCurrentView("ADDING");
        setIsEditing(true);
    };

    const handleImageChange = (e,code) => {
        const file = e.target.files[0];
        if (file) {
            if (code === 0){
                setImage(file);
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreview(reader.result);
                };
                reader.readAsDataURL(file);
            }
            else if (code === 1){
                setImage1(file);
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreview1(reader.result);
                };
                reader.readAsDataURL(file);
            }
            else if (code === 2){
                setImage2(file);
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreview2(reader.result);
                };
                reader.readAsDataURL(file);
            }
            else if (code === 3){
                setImage3(file);
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreview3(reader.result);
                };
                reader.readAsDataURL(file);
            }
        }
    };

    const handleFormReset = () => {
        setTitle('');
        setCategoryId('');
        setStatus('');
        setImage(null);
        setImagePreview(null);
        setImagePreview1(null);
        setImagePreview2(null);
        setImagePreview3(null);
        setShortDescription([{ data: '' }]);
        setLongDescription([{ data: '' }]);
        setHighlights([{ data: '' }]);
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
                showToast("Error", "Main Image is required", "error");
                return;
            }
        }

        const formDataToSend = new FormData();
        formDataToSend.append('title', title);
        formDataToSend.append('status', status);
        formDataToSend.append('categoryId', categoryId);

        // Append all images if they exist
        if (image) formDataToSend.append('image', image);
        if (image1) formDataToSend.append('image1', image1);
        if (image2) formDataToSend.append('image2', image2);
        if (image3) formDataToSend.append('image3', image3);


        formDataToSend.append('shortDescription', JSON.stringify(shortDescription));
        formDataToSend.append('longDescription', JSON.stringify(longDescription));
        formDataToSend.append('highlights', JSON.stringify(highlights));

        // Only append updateId for UPDATE/DELETE operations
        if (postStatus === "UPDATE" || postStatus === "DELETE") {
            formDataToSend.append('updateId', updateId);
        }

        try {
            let apiUrl, method;
            if (postStatus === "ADD") {
                apiUrl = APICamerasServicesStore;
                method = 'post';
            } else if (postStatus === "UPDATE") {
                apiUrl = APICamerasServicesUpdate;
                method = 'post';
            } else if (postStatus === "DELETE") {
                apiUrl = APICamerasServicesDelete;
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
                                    <th>Category</th>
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
                                        <td>{getNameById(item.categoryId,categoriesData)}</td>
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
                            <h3>Category Name <span className="required">*</span></h3>
                            <p>{getNameById(categoryId,categoriesData)}</p>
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
                            <div className="blog-image-container">
                                <h3>Image 1<span className="required">*</span></h3>
                                {imagePreview1 && (
                                    <div className="blog-image-preview">
                                        <img src={imagePreview1} alt="Blog preview" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <div className="blog-image-container">
                                <h3>Image 2<span className="required">*</span></h3>
                                {imagePreview2 && (
                                    <div className="blog-image-preview">
                                        <img src={imagePreview2} alt="Blog preview" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <div className="blog-image-container">
                                <h3>Image 3<span className="required">*</span></h3>
                                {imagePreview3 && (
                                    <div className="blog-image-preview">
                                        <img src={imagePreview3} alt="Blog preview" />
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Short Description <span className="required">*</span></h3>
                            {shortDescription.map((item, index) => (
                                <div key={`exp-view-${index}`} className="view-text-content">
                                    <p>{item.data}</p>
                                    {index < shortDescription.length - 1 && <hr />}
                                </div>
                            ))}
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Highlights <span className="required">*</span></h3>
                            {highlights.map((item, index) => (
                                <div key={`exp-view-${index}`} className="view-text-content">
                                    <p>{item.data}</p>
                                    {index < highlights.length - 1 && <hr />}
                                </div>
                            ))}
                        </div>

                        <div className="spacer"></div>
                        <div className="record-card display-card">
                            <h3>Long Description <span className="required">*</span></h3>
                            {longDescription.map((item, index) => (
                                <div key={`exp-view-${index}`} className="view-text-content">
                                    <p>{item.data}</p>
                                    {index < longDescription.length - 1 && <hr />}
                                </div>
                            ))}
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
                                <h3 >Title <span className="required">*</span></h3>
                                <input
                                    className="form-control"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                                <br></br>
                                <h3>Category Name<span className="required">*</span></h3>
                                <select className="form-control"  onChange={(e) => setCategoryId(e.target.value)} >
                                    <option value={categoryId}>{getNameById(categoryId,categoriesData) || "--Select Wing--"}</option>
                                        {categoriesData.map((item,index)=>(<option key={index} value={item.id} >{item.name}</option>))}
                                </select>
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
                                    <div className="blog-image-upload" onClick={() => document.getElementById('blog-image-input-0').click()}>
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
                                            id="blog-image-input-0"
                                            type="file"
                                            style={{ display: 'none' }}
                                            onChange={(e) => handleImageChange(e, 0)}
                                            accept="image/*"
                                            required={!isEditing}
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
                                <div className="blog-image-container">
                                    <h3>Image 1</h3>
                                    <div className="blog-image-upload" onClick={() => document.getElementById('blog-image-input-1').click()}>
                                        {imagePreview1 ? (
                                            <div className="blog-image-preview">
                                                <img src={imagePreview1} alt="Blog preview" />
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
                                            id="blog-image-input-1"
                                            type="file"
                                            style={{ display: 'none' }}
                                            onChange={(e) => handleImageChange(e, 1)}
                                            accept="image/*"
                                        />
                                    </div>
                                    {imagePreview1 && (
                                        <div className="blog-image-actions">
                                            <button
                                                className="blog-image-remove-btn"
                                                onClick={() => {
                                                    setImagePreview1(null);
                                                    setImage1(null);
                                                }}
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <div className="blog-image-container">
                                    <h3>Image 2</h3>
                                    <div className="blog-image-upload" onClick={() => document.getElementById('blog-image-input-2').click()}>
                                        {imagePreview2 ? (
                                            <div className="blog-image-preview">
                                                <img src={imagePreview2} alt="Blog preview" />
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
                                            id="blog-image-input-2"
                                            type="file"
                                            style={{ display: 'none' }}
                                            onChange={(e) => handleImageChange(e, 2)}
                                            accept="image/*"
                                        />
                                    </div>
                                    {imagePreview2 && (
                                        <div className="blog-image-actions">
                                            <button
                                                className="blog-image-remove-btn"
                                                onClick={() => {
                                                    setImagePreview2(null);
                                                    setImage2(null);
                                                }}
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <div className="blog-image-container">
                                    <h3>Image 3</h3>
                                    <div className="blog-image-upload" onClick={() => document.getElementById('blog-image-input-3').click()}>
                                        {imagePreview3 ? (
                                            <div className="blog-image-preview">
                                                <img src={imagePreview3} alt="Blog preview" />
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
                                            id="blog-image-input-3"
                                            type="file"
                                            style={{ display: 'none' }}
                                            onChange={(e) => handleImageChange(e, 3)}
                                            accept="image/*"
                                        />
                                    </div>
                                    {imagePreview3 && (
                                        <div className="blog-image-actions">
                                            <button
                                                className="blog-image-remove-btn"
                                                onClick={() => {
                                                    setImagePreview3(null);
                                                    setImage3(null);
                                                }}
                                            >
                                                Remove Image
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3>Short Description  <span className="required">*</span></h3>
                                {shortDescription.map((item, index) => (
                                    <div key={`experience-${index}`} className="form-group">
                                        <textarea
                                            className="form-control"
                                            value={item.data}
                                            onChange={(e) => handleTextInputChange(
                                                e.target.value,
                                                index,
                                                shortDescription,
                                                setShortDescription
                                            )}
                                            required
                                        />
                                    </div>
                                ))}
                                <div className="button-group">
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={() => handleAddInput(shortDescription, setShortDescription)}
                                    >
                                        Add Input
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        onClick={() => handleDeleteInput(shortDescription, setShortDescription)}
                                        disabled={shortDescription.length <= 1}
                                    >
                                        Remove Input
                                    </Button>
                                </div>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3>Highlights  <span className="required">*</span></h3>
                                {highlights.map((item, index) => (
                                    <div key={`experience-${index}`} className="form-group">
                                        <textarea
                                            className="form-control"
                                            value={item.data}
                                            onChange={(e) => handleTextInputChange(
                                                e.target.value,
                                                index,
                                                highlights,
                                                setHighlights
                                            )}
                                            required
                                        />
                                    </div>
                                ))}
                                <div className="button-group">
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={() => handleAddInput(highlights, setHighlights)}
                                    >
                                        Add Input
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        onClick={() => handleDeleteInput(highlights, setHighlights)}
                                        disabled={highlights.length <= 1}
                                    >
                                        Remove Input
                                    </Button>
                                </div>
                            </div>

                            <div className="spacer"></div>
                            <div className="record-card display-card">
                                <h3>Long Description  <span className="required">*</span></h3>
                                {longDescription.map((item, index) => (
                                    <div key={`experience-${index}`} className="form-group">
                                        <textarea
                                            className="form-control"
                                            value={item.data}
                                            onChange={(e) => handleTextInputChange(
                                                e.target.value,
                                                index,
                                                longDescription,
                                                setLongDescription
                                            )}
                                            required
                                        />
                                    </div>
                                ))}
                                <div className="button-group">
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        onClick={() => handleAddInput(longDescription, setLongDescription)}
                                    >
                                        Add Input
                                    </Button>
                                    <Button
                                        variant="contained"
                                        color="secondary"
                                        onClick={() => handleDeleteInput(longDescription, setLongDescription)}
                                        disabled={longDescription.length <= 1}
                                    >
                                        Remove Input
                                    </Button>
                                </div>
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

export default Services;