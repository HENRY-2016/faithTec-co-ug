import React, { useContext, useEffect, useState } from 'react';
import styles from '../../styles/ServicePage.module.css';
import Image from 'next/image';
import Head from 'next/head';
import Layout from '../../components/Layout';
import { BASE_URL, DataContext } from '../DataPage';
import DetailsView from './details';
import QuotationPage from './quotation';
import useCustomToast from '../../components/context/useToast';
import LoadingScreen from '../../components/LoadingScreen';

const CameraServices = () => {
    const { data, loading, error, progress } = useContext(DataContext);
    const showToast = useCustomToast();
    const [currentView, setCurrentView] = useState("LISTING");
    const camerasServicesData = data?.camerasServicesData || [];
    const [selectedProduct , setSelectedProduct] = useState([])
    const [selectedProductId , setSelectedProductId] = useState('')
    const [currentCatPage, setCurrentCatPage] = useState(1);
    const categoriesPerPage = 5;
    // Initialize selectedCategory with the first category's ID if available
    const [selectedCategory, setSelectedCategory] = useState(
        camerasServicesData.length > 0 ? camerasServicesData[0].id : null
    );
    const [currentProdPage, setCurrentProdPage] = useState(1);


    const prodsPerPage = 9;
    useEffect(() => {
            if (camerasServicesData.length > 0 && !selectedCategory) {
                setSelectedCategory(camerasServicesData[0].id);
            }
        }, [camerasServicesData, selectedCategory]);



    // Category pagination
    const totalCatPages = Math.ceil(camerasServicesData.length / categoriesPerPage);
    const currentCategories = camerasServicesData.slice(
        (currentCatPage - 1) * categoriesPerPage,
        currentCatPage * categoriesPerPage
    );

    // Get current category data
    const currentCategoryData = camerasServicesData.find(cat => cat.id === selectedCategory) || {};
    const currentProducts = currentCategoryData.services || [];


    // Product pagination
    const totalProdPages = Math.ceil(currentProducts.length / prodsPerPage);
    const paginatedProducts = currentProducts.slice(
        (currentProdPage - 1) * prodsPerPage,
        currentProdPage * prodsPerPage
    );

    const handleListingView = () =>{
        setCurrentView("LISTING");
    }

    const handleDetailsView = (id) => {
        // Find the service across all categories
        let product = null;
        for (const category of camerasServicesData) {
            product = category.services.find(service => service.id === id);
            if (product) {
                // Add category information to the product
                product.categoryName = category.name;
                break;
            }
        }

        if (product) {
            setSelectedProduct(product);
            setSelectedProductId(id);
            setCurrentView("DETAILS");
        } else {
            showToast("Error", "Product not found with id : "+id, "error");
        }
    }
    const handleQuotationView = (id) =>{
        let selectedId;
        if (!id){selectedId=selectedProductId}
        else{selectedId=id}

        let product = null;
        for (const category of camerasServicesData) {
            product = category.services.find(service => service.id === selectedId );
            if (product) {
                // Add category information to the product
                product.categoryName = category.name;
                break;
            }
        }

        if (product) {
            setSelectedProduct(product);
            setCurrentView("QUOTATION");
        } else {
            showToast("Error", "Product not found with id : "+id, "error");
        }
    }

    if (loading) {
		return <LoadingScreen isLoading={true} progress={progress} />;
	}
    if (error) {
        return (
            <Layout>
                <div className="error-message">Error loading data: {error.message}</div>
            </Layout>
        );
    }

    if (camerasServicesData.length === 0) {
        return (
            <Layout>
                <div className="error-message">No services data available</div>
            </Layout>
        );
    }

    return (
        <Layout>
            <Head>
                <title>CCTV Camera Services | Faith Technology & Surveillance</title>
                <meta name="description" content="Comprehensive CCTV and IT solutions including installation, maintenance, and support services in Uganda." />
            </Head>

                {currentView === "LISTING" &&(
                    <div className={styles.pageContainer}>
                        <br></br>

                        {/* Sidebar with categories */}
                        <aside className={styles.sidebar}>
                            <h2 className={styles.sidebarTitle}>Categories</h2>
                            <div className={styles.categoryList}>
                                {currentCategories.map((item) => (
                                    <div
                                        key={item.id}
                                        className={`${styles.categoryCard} ${selectedCategory === item.id ? styles.active : ''}`}
                                        onClick={() => {
                                            setSelectedCategory(item.id);
                                            setCurrentProdPage(1); // Reset product pagination when category changes
                                        }}
                                    >
                                        <div className={styles.categoryInitial}>{item.shortName}</div>
                                        <div className={styles.categoryInfo}>
                                            <h3>{item.name}</h3>
                                            <p>{item.services?.length || 0} Services</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Category pagination */}
                            <div className={styles.pagination}>
                                <button 
                                    onClick={() => setCurrentCatPage(p => Math.max(1, p - 1))}
                                    disabled={currentCatPage === 1}
                                >
                                    &lt;
                                </button>
                                <span>Page {currentCatPage} of {totalCatPages}</span>
                                <button
                                    onClick={() => setCurrentCatPage(p => Math.min(totalCatPages, p + 1))}
                                    disabled={currentCatPage === totalCatPages}
                                >
                                    &gt;
                                </button>
                            </div>
                        </aside>

                        {/* Main products content */}
                        <main className={styles.mainContent}>
                            <h1 className={styles.categoryTitle}>
                                {currentCategoryData.name}
                            </h1>

                            {currentProducts.length === 0 ? (
                                <div className={styles.noProducts}>
                                    No services available in this category
                                </div>
                            ) : (
                                <>
                                    <div className={styles.productsGrid}>
                                        {paginatedProducts.map((product, index) => (
                                            <div key={index} className={styles.productCard}>
                                                <div className={styles.productImage}>
                                                    <Image
                                                        src={`${BASE_URL}${product.image}`}
                                                        alt={product.title}
                                                        width={320}
                                                        height={200}
                                                        objectFit="cover"
                                                    />
                                                </div>
                                                <div className={styles.productDetails}>
                                                    <h2>{product.title}</h2>
                                                    <div className={styles.productDescription}>
                                                        <ul>
                                                            {product.shortDescription?.slice(0,2).map((desc, i) => (
                                                                <li key={i}>{desc.data}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                    <div className={styles.productFooter}>
                                                            <button className={styles.buyButton}
                                                                onClick={()=>handleDetailsView(product.id)}
                                                            >Details</button>
                                                            <button className={styles.quotationButton}
                                                                onClick={()=>handleQuotationView(product.id)}>
                                                                Send A Quote
                                                            </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Product pagination */}
                                    {totalProdPages > 1 && (
                                        <div className={styles.pagination}>
                                            <button
                                                onClick={() => setCurrentProdPage(p => Math.max(1, p - 1))}
                                                disabled={currentProdPage === 1}
                                            >
                                                &lt;
                                            </button>
                                            <span>Page {currentProdPage} of {totalProdPages}</span>
                                            <button
                                                onClick={() => setCurrentProdPage(p => Math.min(totalProdPages, p + 1))}
                                                disabled={currentProdPage === totalProdPages}
                                            >
                                                &gt;
                                            </button>
                                        </div>
                                    )}
                                </>
                            )}
                        </main>
                    </div>
                )}

                {/* Product Details */}
                {currentView === "DETAILS" &&(
                    <div className={styles.pageContainer} >
                        <DetailsView selectedProduct={selectedProduct} handleListingView={handleListingView} handleQuotationView={handleQuotationView} />
                    </div>
                )}

                {/* Product Quotation */}
                {currentView === "QUOTATION" &&(
                    <div className={styles.pageContainer} >
                        <QuotationPage selectedProduct={selectedProduct} handleListingView={handleListingView} handleQuotationView={handleQuotationView} />
                    </div>
                )}
        </Layout>
    );
};

export default CameraServices;