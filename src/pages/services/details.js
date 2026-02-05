import React, { useState, useEffect } from 'react';
import styles from '../../styles/ViewProductPage.module.css';
import Image from 'next/image';
import { BASE_URL } from '../DataPage';
import Layout from '../../components/Layout';

const DetailsView = ({ selectedProduct,handleListingView,handleQuotationView }) => {
    const [activeTab, setActiveTab] = useState('description');
    const [selectedImage, setSelectedImage] = useState('');
    const [product, setProduct] = useState(null);
    useEffect(() => {
        if (selectedProduct) {
            // Extract the first service if services array exists
            // const serviceData = selectedProduct.services?.[0] || selectedProduct;
            const serviceData = selectedProduct;
            setProduct({
                ...serviceData,
                categoryName: selectedProduct.categoryName,
                images: [
                    serviceData.image,
                    serviceData.image1,
                    serviceData.image2,
                    serviceData.image3
                ].filter(img => img)
            });
            if (serviceData.image) {
                setSelectedImage(serviceData.image);
            }
        }
    }, [selectedProduct]);

    if (!product) {
        return <div>Loading...</div>;
    }

    const tabContents = {
        description: (
            <>
                <h3><b>Service Description</b></h3>
                <p>{product.title}</p>
                <ul className={styles.descriptionList}>
                    {product.shortDescription?.map((desc, i) => (
                        <li key={i}>{desc.data}</li>
                    ))}
                </ul>
                {product.longDescription && (
                    <>
                        <h4><b>Detailed Description</b></h4>
                        <ul className={styles.descriptionList}>
                            {JSON.parse(product.longDescription).map((desc, i) => (
                                <li key={i}>{desc.data}</li>
                            ))}
                        </ul>
                    </>
                )}
            </>
        ),
        specifications: (
            <>
                <h3><b>Service Specifications</b></h3>
                {product.highlights && (
                    <ul className={styles.highlightsList}>
                        {JSON.parse(product.highlights).map((highlight, i) => (
                            <li key={i}>{highlight.data}</li>
                        ))}
                    </ul>
                )}
            </>
        ),
        reviews: (
            <>
                <h3><b>Service Reviews</b></h3>
                <div className={styles.review}>
                    <p>No reviews yet for this service.</p>
                </div>
            </>
        ),
        shipping: (
            <>
                <h3><b>Service Information</b></h3>
                <ul className={styles.shippingList}>
                    <li>Professional installation available</li>
                    <li>Maintenance contracts offered</li>
                    <li>24/7 support options</li>
                    <li>Custom solutions available</li>
                </ul>
            </>
        )
    };

    return (
            <section>
                <div className={styles.productPage}>
                    <div className={styles.productContainer}>
                        {/* Service Images */}
                        <div className={styles.imageGallery}>
                            <div className={styles.mainImage}>
                                {selectedImage && (
                                    <Image
                                        src={`${BASE_URL}${selectedImage}`}
                                        alt={product.title}
                                        width={630}
                                        height={600}
                                        objectFit="contain"
                                    />
                                )}
                            </div>
                            <div className={styles.thumbnailContainer}>
                                {product.images?.map((image, index) => (
                                    image && (
                                        <div
                                            key={index}
                                            className={`${styles.thumbnail} ${selectedImage === image ? styles.activeThumbnail : ''}`}
                                            onClick={() => setSelectedImage(image)}
                                        >
                                            <Image
                                                src={`${BASE_URL}${image}`}
                                                alt={`${product.title} view ${index + 1}`}
                                                width={80}
                                                height={80}
                                                objectFit="cover"
                                            />
                                        </div>
                                    )
                                ))}
                            </div>
                        </div>

                        {/* Service Details */}
                        <div className={styles.productDetails}>
                            <h1 className={styles.productTitle}>{product.title}</h1>
                            <p className={styles.productCategory}>{product.categoryName}</p>
                            <div className={styles.featuresSection}>
                                <h3 className={styles.sectionTitle}><b>Key Features</b></h3>
                                <ul className={styles.featuresList}>
                                    {product.shortDescription?.map((feature, index) => (
                                        <li key={index}>{feature.data}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Action Buttons */}
                            <div className={styles.actionButtons}>
                                <button className={styles.addToCartButton}
                                    onClick={() => handleListingView()}>
                                    Back To Listing
                                </button>

                                <button className={styles.buyNowButton}
                                    onClick={()=>handleQuotationView()}>
                                    Send A Quote
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className={styles.tabsContainer}>
                        <div className={styles.tabs}>
                            <button
                                className={`${styles.tab} ${activeTab === 'description' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('description')}
                            >
                                Description
                            </button>
                            <button
                                className={`${styles.tab} ${activeTab === 'specifications' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('specifications')}
                            >
                                Specifications
                            </button>
                            <button
                                className={`${styles.tab} ${activeTab === 'reviews' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('reviews')}
                            >
                                Reviews
                            </button>
                            <button
                                className={`${styles.tab} ${activeTab === 'shipping' ? styles.activeTab : ''}`}
                                onClick={() => setActiveTab('shipping')}
                            >
                                Service Info
                            </button>
                        </div>
                        <div className={styles.tabContent}>
                            {tabContents[activeTab]}
                        </div>
                    </div>
                </div>
            </section>
    );
};

export default DetailsView;