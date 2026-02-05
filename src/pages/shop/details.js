import React, { useState } from 'react';
import styles from '../../styles/ViewProductPage.module.css';
import Head from 'next/head';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';

const ViewProductPage = () => {
    const router = useRouter();
    const { id } = router.query; // Get product ID from URL
    const [activeTab, setActiveTab] = useState('description');



    // Sample product data (in a real app, you'd fetch this based on the ID)
    const product = {
        id: 1,
        name: 'Premium Wireless Headphones',
        description: 'Experience crystal-clear sound with our noise-cancelling wireless headphones. Featuring 30-hour battery life, touch controls, and premium comfort for all-day wear.',
        price: 249.99,
        originalPrice: 299.99,
        rating: 4.7,
        reviewCount: 128,
        images: [
        '/images/digital.jpg',
        '/images/lib2.jpg',
        '/images/digital.jpg',
        '/images/lib2.jpg'
        ],
        features: [
        'Active Noise Cancellation',
        '30-hour battery life',
        'Bluetooth 5.0',
        'Built-in microphone',
        'Foldable design',
        'Includes carrying case'
        ],
        colors: ['Black', 'Silver', 'Blue'],
        inStock: true,
        sku: 'HP-X2000-BK',
        brand: 'AudioMaster'
    };

    const [selectedImage, setSelectedImage] = useState(product.images[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        // Add to cart logic would go here
        alert(`${quantity} ${product.name} (${selectedColor}) added to cart!`);
    };

     const tabContents = {
        description: (
        <>
            <h3>Product Description</h3>
            <p>{product.description}</p>
            <p>These premium wireless headphones deliver exceptional sound quality with our proprietary 40mm drivers. The ergonomic design with memory foam ear cushions ensures comfort even during extended listening sessions. Perfect for travel, work, or relaxing at home.</p>
        </>
        ),
        specifications: (
        <>
            <h3>Technical Specifications</h3>
            <table className={styles.specsTable}>
            <tbody>
                <tr>
                <td>Brand</td>
                <td>{product.brand}</td>
                </tr>
                <tr>
                <td>Model</td>
                <td>{product.name}</td>
                </tr>
                <tr>
                <td>Connectivity</td>
                <td>Bluetooth 5.0</td>
                </tr>
                <tr>
                <td>Battery Life</td>
                <td>30 hours</td>
                </tr>
                <tr>
                <td>Weight</td>
                <td>250g</td>
                </tr>
            </tbody>
            </table>
        </>
        ),
        reviews: (
        <>
            <h3>Customer Reviews</h3>
            <div className={styles.review}>
            <div className={styles.reviewHeader}>
                <span className={styles.reviewAuthor}>John D.</span>
                <div className={styles.reviewRating}>
                {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={i < 4 ? styles.starFilled : styles.starEmpty}>★</span>
                ))}
                </div>
            </div>
            <p className={styles.reviewText}>"These headphones are amazing! The sound quality is exceptional and they're so comfortable."</p>
            <span className={styles.reviewDate}>Posted on January 15, 2023</span>
            </div>
        </>
        ),
        shipping: (
        <>
            <h3>Shipping Information</h3>
            <ul className={styles.shippingList}>
            <li>Free standard shipping on all orders</li>
            <li>Express shipping available for $9.99</li>
            <li>Delivered within 3-5 business days</li>
            <li>International shipping available</li>
            </ul>
        </>
        )
    };

return (
    <Layout>
        <section>
            <div className={styles.productPage}>
            {/* Breadcrumb Navigation */}
            {/* <nav className={styles.breadcrumb}>
                <span onClick={() => router.push('/')}>Home</span>
                <span> &gt; </span>
                <span onClick={() => router.push('/products')}>Products</span>
                <span> &gt; </span>
                <span>{product.name}</span>
            </nav> */}

            <div className={styles.productContainer}>
                {/* Product Images */}
                <div className={styles.imageGallery}>
                <div className={styles.mainImage}>
                    <Image
                    src={selectedImage}
                    alt={product.name}
                    width={630}
                    height={600}
                    objectFit="contain"
                    />
                </div>
                <div className={styles.thumbnailContainer}>
                    {product.images.map((image, index) => (
                    <div 
                        key={index}
                        className={`${styles.thumbnail} ${selectedImage === image ? styles.activeThumbnail : ''}`}
                        onClick={() => setSelectedImage(image)}
                    >
                        <Image
                        src={image}
                        alt={`${product.name} view ${index + 1}`}
                        width={80}
                        height={80}
                        objectFit="cover"
                        />
                    </div>
                    ))}
                </div>
                </div>

                {/* Product Details */}
                <div className={styles.productDetails}>
                <h1 className={styles.productTitle}>{product.name}</h1>
                
                <div className={styles.productMeta}>
                    <div className={styles.rating}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <span 
                        key={i} 
                        className={i < Math.floor(product.rating) ? styles.starFilled : styles.starEmpty}
                        >
                        ★
                        </span>
                    ))}
                    <span className={styles.reviewCount}>({product.reviewCount} reviews)</span>
                    </div>
                    
                    <span className={styles.sku}>SKU: {product.sku}</span>
                    <span className={styles.brand}>Brand: {product.brand}</span>
                    <span className={styles.availability}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>

                <div className={styles.priceContainer}>
                    <span className={styles.currentPrice}>${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                    <span className={styles.originalPrice}>${product.originalPrice.toFixed(2)}</span>
                    )}
                    {product.originalPrice && (
                    <span className={styles.discount}>
                        {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </span>
                    )}
                </div>

                <p className={styles.productDescription}>{product.description}</p>

                {/* Color Selection */}
                {product.colors && product.colors.length > 0 && (
                    <div className={styles.optionSection}>
                    <h3 className={styles.optionTitle}>Color</h3>
                    <div className={styles.colorOptions}>
                        {product.colors.map(color => (
                        <div
                            key={color}
                            className={`${styles.colorOption} ${selectedColor === color ? styles.selectedColor : ''}`}
                            onClick={() => setSelectedColor(color)}
                        >
                            <span 
                            className={styles.colorSwatch} 
                            style={{ backgroundColor: color.toLowerCase() }}
                            />
                            <span>{color}</span>
                        </div>
                        ))}
                    </div>
                    </div>
                )}

                {/* Quantity Selector */}
                <div className={styles.optionSection}>
                    <h3 className={styles.optionTitle}>Quantity</h3>
                    <div className={styles.quantitySelector}>
                    <button 
                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                        disabled={quantity <= 1}
                    >
                        -
                    </button>
                    <span>{quantity}</span>
                    <button 
                        onClick={() => setQuantity(q => q + 1)}
                        disabled={quantity >= 10}
                    >
                        +
                    </button>
                    </div>
                </div>

                {/* Features List */}
                <div className={styles.featuresSection}>
                    <h3 className={styles.sectionTitle}>Key Features</h3>
                    <ul className={styles.featuresList}>
                    {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                    ))}
                    </ul>
                </div>

                {/* Action Buttons */}
                <div className={styles.actionButtons}>
                    <button 
                    className={styles.addToCartButton}
                    onClick={handleAddToCart}
                    disabled={!product.inStock}
                    >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    <button className={styles.buyNowButton}>
                    Buy Now
                    </button>
                    <button className={styles.wishlistButton}>
                    Add to Wishlist
                    </button>
                </div>
                </div>
            </div>

            {/* Product Tabs */}
            {/* <div className={styles.tabsContainer}>
                <div className={styles.tabs}>
                <button className={`${styles.tab} ${styles.activeTab}`}>Description</button>
                <button className={styles.tab}>Specifications</button>
                <button className={styles.tab}>Reviews</button>
                <button className={styles.tab}>Shipping</button>
                </div>
                <div className={styles.tabContent}>
                <h3>Product Description</h3>
                <p>{product.description}</p>
                <p>These premium wireless headphones deliver exceptional sound quality with our proprietary 40mm drivers. The ergonomic design with memory foam ear cushions ensures comfort even during extended listening sessions. Perfect for travel, work, or relaxing at home.</p>
                </div>
            </div> */}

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
                    Shipping
                </button>
                </div>
                <div className={styles.tabContent}>
                {tabContents[activeTab]}
                </div>
            </div>
            </div>
        </section>
    </Layout>
);
};

export default ViewProductPage;