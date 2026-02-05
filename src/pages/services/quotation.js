import React, { useState, useEffect } from 'react';
import styles from '../../styles/QuotationPage.module.css';
import Image from 'next/image';
import { APIQuotentionStore, headers,BASE_URL } from '../DataPage';
import axios from 'axios';
import useCustomToast from '../../components/context/useToast';

const QuotationPage = ({ selectedProduct,handleListingView}) => {
    const showToast = useCustomToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState(null);

    const [customerDetails, setCustomerDetails] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        address: '',
        notes: ''
    });

    const [serviceDetails, setServiceDetails] = useState({
        id: '',
        image: '',
        title: '',
        highlights: [],
        category: '',
        service: '',
        quantity: 1,
        subtotal: 0
    });

    useEffect(() => {
        if (selectedProduct) {
            const serviceData = selectedProduct;
            try {
                const highlights = serviceData.highlights ? JSON.parse(serviceData.highlights) : [];
                setServiceDetails({
                    id: serviceData.id,
                    title: serviceData.title || 'Service Quotation',
                    service: selectedProduct.name || 'Service Name',
                    category: selectedProduct.categoryName || 'Service Category',
                    highlights: Array.isArray(highlights) ? highlights : [],
                    image: serviceData.image || '/default-image.jpg',
                    quantity: 1,
                    subtotal: 0
                });
            } catch (error) {
                console.error("Error parsing service data:", error);
                setServiceDetails(prev => ({
                    ...prev,
                    title: 'Service Quotation',
                    highlights: []
                }));
            }
        }
    }, [selectedProduct]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCustomerDetails(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleQuantityChange = (e) => {
        const newQuantity = parseInt(e.target.value) || 1;
        const newSubtotal = newQuantity * serviceDetails.unitPrice;
        setServiceDetails(prev => ({
            ...prev,
            quantity: newQuantity,
            subtotal: newSubtotal
        }));
    };

    const handleSubmit = async (e) => {
            e.preventDefault();
            setIsSubmitting(true);
            setSubmitError(null);

            const quotationNumber = `QTN-${Math.floor(Math.random() * 10000)}`;

            try {
                const formData = new FormData();
                formData.append('customerDetails', JSON.stringify(customerDetails));
                formData.append('serviceDetails', JSON.stringify(serviceDetails));
                formData.append('quotationNumber', quotationNumber);

                const response = await axios.post(APIQuotentionStore, formData, {headers});

                if (response.data.status === "success") {
                    showToast("Success", "Quotation request submitted successfully", "success");
                    // Reset form
                    setCustomerDetails({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        address: '',
                        notes: ''
                    });
                    // Redirect after delay
                    // setTimeout(() => router.push('/quotation-success'), 1500);
                } else {
                    showToast("Warning", response.data.message || "Operation completed with warnings", "warning");
                }
            } catch (error) {
                let errorMessage = "Failed to submit quotation";
                if (error.response) {
                    const { status, data } = error.response;

                    if (status === 422) {
                        // Validation errors
                        errorMessage = Object.entries(data.errors || {})
                            .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
                            .join('\n');
                    } else {
                        errorMessage = data.message || `Server error (${status})`;
                    }
                    showToast("Error", errorMessage, "error");
                } else if (error.request) {
                    showToast("Network Error", "No response from server. Please check your connection.", "error");
                } else {
                    showToast("Error", error.message || "An unexpected error occurred", "error");
                }

                console.error("Quotation submission error:", error);
                setSubmitError(errorMessage);
            } finally {
                setIsSubmitting(false);
            }
        };

    return (
            <section>
                <div className={styles.quotationPage}>
                    <h1 className={styles.pageTitle}>Service Quotation Request</h1>
                    <div className={styles.quotationContainer}>
                        {/* Service Section */}
                        <section className={styles.productSection}>
                            <h2 className={styles.sectionTitle}>Service Details</h2>
                            <div className={styles.productCard}>
                                <div className={styles.productImage}>
                                <Image
                                    src={`${BASE_URL}${serviceDetails.image}`}
                                    alt={serviceDetails.title}
                                    width={200}
                                    height={200}
                                    objectFit="contain"
                                />
                                </div>
                                <div className={styles.productInfo}>
                                <h3>{serviceDetails.title}</h3>
                                <h3>{serviceDetails.category}</h3>


                                <div className={styles.quantityControl}>
                                    <label htmlFor="quantity"><b>Quantity:</b></label>
                                    <input
                                    type="number"
                                    id="quantity"
                                    min="1"
                                    defaultValue={serviceDetails.quantity}
                                    onChange={handleQuantityChange}
                                    />
                                </div>

                                <div className={`${styles.subtotalRow}`}>
                                    <span><b>Specifications</b></span><br></br>
                                    <ul>
                                        {serviceDetails.highlights && serviceDetails.highlights.length > 0 ? (
                                            serviceDetails.highlights.map((highlight, index) => (
                                                <li key={index}>{highlight?.data}</li>
                                            ))
                                        ) : (
                                            <li>No specifications available</li>
                                        )}
                                    </ul>

                                </div>
                                </div>
                            </div>
                        </section>


                        {/* Customer Details Form */}
                        <section className={styles.customerSection}>
                            <h2 className={styles.sectionTitle}>Your Information</h2>
                            <form onSubmit={handleSubmit} className={styles.customerForm}>
                                <div className={styles.formGroup}>
                                    <label htmlFor="name">Full Name*</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={customerDetails.name}
                                        onChange={handleInputChange}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className={styles.formRow}>
                                    <div className={styles.formGroup}>
                                        <label htmlFor="email">Email*</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={customerDetails.email}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSubmitting}
                                        />
                                    </div>

                                    <div className={styles.formGroup}>
                                        <label htmlFor="phone">Phone Number*</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            value={customerDetails.phone}
                                            onChange={handleInputChange}
                                            required
                                            disabled={isSubmitting}
                                        />
                                    </div>
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="company">Company/Organization/Name</label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        value={customerDetails.company}
                                        onChange={handleInputChange}
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="address">Service Location/Address</label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        rows="3"
                                        value={customerDetails.address}
                                        onChange={handleInputChange}
                                        disabled={isSubmitting}
                                    />
                                </div>

                                <div className={styles.formGroup}>
                                    <label htmlFor="notes">Additional Requirements</label>
                                    <textarea
                                        id="notes"
                                        name="notes"
                                        rows="3"
                                        value={customerDetails.notes}
                                        onChange={handleInputChange}
                                        disabled={isSubmitting}
                                    />
                                </div>
                            
                                {submitError && (
                                    <div className={styles.errorMessage}>
                                        {submitError}
                                    </div>
                                )}

                                <div className={styles.formActions}>
                                    <button
                                        type="button"
                                        className={styles.cancelButton}
                                        onClick={() => handleListingView()}
                                        disabled={isSubmitting}
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className={styles.submitButton}
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Sending...' : 'Send Quotation Request'}
                                    </button>
                                </div>
                            </form>
                        </section>
                    </div>
                </div>
            </section>
    );
};

export default QuotationPage;