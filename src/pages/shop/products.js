import React, { useState } from 'react';
import styles from '../../styles/ServicePage.module.css';
import Image from 'next/image';
import Head from 'next/head';
import Layout from '../../components/Layout';
import Link from 'next/link';
const ProductsPage = () => {
// Sample product data by category
const allCategories = {
    'A': { name: 'Audio', products: [
    { id: 1, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 2, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 3, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 4, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 5, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 6, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 7, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 8, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 9, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 10, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 11, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 12, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 13, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 14, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 15, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 26, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 17, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 18, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 19, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 20, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },

    ]},
    'B': { name: 'Wearables', products: [
    { id: 10, name: 'Smart Watch', description: 'Fitness tracker', price: 179.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 11, name: 'Fitness Band', description: 'Activity tracker', price: 79.99, image: '/images/digital.jpg', rating: 4.1 },
     { id: 1, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 2, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 3, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 4, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 5, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 6, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 7, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 8, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 9, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 10, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 11, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 12, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 13, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 14, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 15, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 26, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 17, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 18, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 19, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 20, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    ]},
    'C': { name: 'Accessories', products: [
    { id: 12, name: 'Phone Charger', description: 'Fast charger', price: 29.99, image: '/images/digital.jpg', rating: 4.1 },
    { id: 13, name: 'Phone Case', description: 'Protective case', price: 19.99, image: '/images/digital.jpg', rating: 4.0 },
     { id: 1, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 2, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 3, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 4, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 5, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 6, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 7, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 8, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 9, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 10, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 11, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 12, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 13, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 14, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 15, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 26, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 17, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 18, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 19, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 20, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    ]},
    'D': { name: 'Computers', products: [
    { id: 14, name: 'Laptop', description: 'Ultra-thin laptop', price: 999.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 15, name: 'Tablet', description: '10-inch tablet', price: 349.99, image: '/images/digital.jpg', rating: 4.4 },
     { id: 1, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 2, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 3, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 4, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 5, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 6, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 7, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 8, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 9, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 10, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 11, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 12, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 13, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 14, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 15, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 26, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 17, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 18, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 19, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 20, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    ]},
    'E': { name: 'Cameras', products: [
    { id: 16, name: 'DSLR Camera', description: 'Professional camera', price: 899.99, image: '/images/digital.jpg', rating: 4.9 },
    { id: 17, name: 'Action Cam', description: 'Waterproof camera', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
     { id: 1, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 2, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 3, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 4, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 5, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 6, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 7, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 8, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 9, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 10, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 11, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 12, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 13, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 14, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 15, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 26, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 17, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 18, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 19, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 20, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    ]},
    'F': { name: 'Gaming', products: [
    { id: 18, name: 'Gaming Console', description: 'Next-gen console', price: 499.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 19, name: 'Gaming Mouse', description: 'High DPI mouse', price: 59.99, image: '/images/digital.jpg', rating: 4.6 },
     { id: 1, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 2, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 3, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 4, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 5, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 6, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 7, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 8, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 9, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 10, name: 'Premium Headphones', description: 'Noise-cancelling headphones', price: 199.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 11, name: 'Wireless Earbuds', description: 'True wireless earbuds', price: 129.99, image: '/images/digital.jpg', rating: 4.2 },
    { id: 12, name: 'Bluetooth Speaker', description: 'Portable speaker', price: 89.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 13, name: 'Studio Monitors', description: 'Professional audio monitors', price: 299.99, image: '/images/digital.jpg', rating: 4.7 },
    { id: 14, name: 'Soundbar', description: 'Home theater soundbar', price: 249.99, image: '/images/digital.jpg', rating: 4.4 },
    { id: 15, name: 'DJ Headphones', description: 'Professional DJ gear', price: 179.99, image: '/images/digital.jpg', rating: 4.6 },
    { id: 26, name: 'Microphone', description: 'Studio quality mic', price: 149.99, image: '/images/digital.jpg', rating: 4.3 },
    { id: 17, name: 'Amplifier', description: 'High-power amp', price: 399.99, image: '/images/digital.jpg', rating: 4.8 },
    { id: 18, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 19, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    { id: 20, name: 'Turntable', description: 'Vinyl record player', price: 349.99, image: '/images/digital.jpg', rating: 4.5 },
    ]}
};

// Category pagination
const [currentCatPage, setCurrentCatPage] = useState(1);
const catsPerPage = 5;
const totalCatPages = Math.ceil(Object.keys(allCategories).length / catsPerPage);
const currentCategories = Object.entries(allCategories)
    .slice((currentCatPage - 1) * catsPerPage, currentCatPage * catsPerPage);

// Product pagination
const [selectedCategory, setSelectedCategory] = useState(currentCategories[0][0]);
const [currentProdPage, setCurrentProdPage] = useState(1);
const prodsPerPage = 9;
const currentProducts = allCategories[selectedCategory].products;
const totalProdPages = Math.ceil(currentProducts.length / prodsPerPage);
const paginatedProducts = currentProducts.slice(
    (currentProdPage - 1) * prodsPerPage,
    currentProdPage * prodsPerPage
);

return (
    <Layout>
        <Head>
			<title>Shop | Products</title>
			<meta name="description" content="Comprehensive CCTV and IT solutions including installation, maintenance, and support services in Uganda." />
		</Head>

        <div className={styles.pageContainer}>
        <br></br>

        {/* Sidebar with categories */}
        <aside className={styles.sidebar}>
            <h2 className={styles.sidebarTitle}>Categories</h2>
            <div className={styles.categoryList}>
            {currentCategories.map(([id, category]) => (
                <div 
                key={id}
                className={`${styles.categoryCard} ${selectedCategory === id ? styles.active : ''}`}
                onClick={() => {
                    setSelectedCategory(id);
                    setCurrentProdPage(1); // Reset product pagination when category changes
                }}
                >
                <div className={styles.categoryInitial}>A</div>
                <div className={styles.categoryInfo}>
                    <h3>{category.name}</h3>
                    <p>{category.products.length} products</p>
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
            {allCategories[selectedCategory].name} Products
            </h1>

            <div className={styles.productsGrid}>
            {paginatedProducts.map((product) => (
                <div key={product.id} className={styles.productCard}>
                <div className={styles.productImage}>
                    <Image
                    src={product.image}
                    alt={product.name}
                    width={320}
                    height={200}
                    objectFit="cover"
                    />
                </div>
                <div className={styles.productDetails}>
                    <h2>{product.name}</h2>
                    <div className={styles.productRating}>
                    {Array.from({ length: 5 }).map((_, i) => (
                        <span 
                        key={i}
                        className={i < Math.floor(product.rating) ? styles.starFilled : styles.starEmpty}
                        >
                        ★
                        </span>
                    ))}
                    <span>({product.rating})</span>
                    </div>
                    <p className={styles.productDescription}>{product.description}</p>
                    <span className={styles.productPrice}>Ugx  {product.price.toFixed(2)}</span>
                    <div className={styles.productFooter}>
                    <Link href="/shop/details">
                        <button className={styles.buyButton}>Details</button>
                    </Link>
                    <Link href="/shop/cart" >
                        <button className={styles.buyButton}>Buy Now</button>
                    </Link>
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
        </main>
        </div>
    </Layout>
);
};

export default ProductsPage;