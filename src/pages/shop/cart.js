import React, { useState } from 'react';
import styles from '../../styles/CartPage.module.css';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Layout from '../../components/Layout';

const CartPage = () => {
const router = useRouter();

// Sample cart data
const [cartItems, setCartItems] = useState([
    {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: 249.99,
    image: '/images/lib2.jpg',
    quantity: 1,
    color: 'Black',
    inStock: true
    },
    {
    id: 2,
    name: 'Smart Watch',
    price: 179.99,
    image: '/images/digital.jpg',
    quantity: 2,
    color: 'Silver',
    inStock: true
    },
    {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 89.99,
    image: '/images/digital.jpg',
    quantity: 1,
    color: 'Blue',
    inStock: false
    }
]);

// Calculate totals
const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
const shipping = subtotal > 100 ? 0 : 9.99;
const tax = subtotal * 0.08; // 8% tax
const total = subtotal + shipping + tax;

const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(cartItems.map(item => 
    item.id === id ? { ...item, quantity: newQuantity } : item
    ));
};

const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
};

const proceedToCheckout = () => {
    router.push('/checkout');
};

const continueShopping = () => {
    router.push('/products');
};

return (
    <Layout>
        <Head>
			<title>Shoping Cart</title>
			<meta name="description" content="Comprehensive CCTV and IT solutions including installation, maintenance, and support services in Uganda." />
		</Head>
        <section>
            <div className={styles.cartPage}>
            <h1 className={styles.pageTitle}>Your Shopping Cart</h1>

            {cartItems.length === 0 ? (
                <div className={styles.emptyCart}>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any items to your cart yet.</p>
                <button 
                    className={styles.continueShoppingButton}
                    onClick={continueShopping}
                >
                    Continue Shopping
                </button>
                </div>
            ) : (
                <div className={styles.cartContainer}>
                {/* Cart Items */}
                <div className={styles.cartItems}>
                    <div className={styles.cartHeader}>
                    <span className={styles.headerProduct}>Product</span>
                    <span className={styles.headerPrice}>Price</span>
                    <span className={styles.headerQuantity}>Quantity</span>
                    <span className={styles.headerTotal}>Total</span>
                    </div>

                    {cartItems.map(item => (
                    <div key={item.id} className={styles.cartItem}>
                        <div className={styles.itemProduct}>
                        <div className={styles.itemImage}>
                            <Image
                            src={item.image}
                            alt={item.name}
                            width={100}
                            height={100}
                            objectFit="contain"
                            />
                        </div>
                        <div className={styles.itemDetails}>
                            <h3>{item.name}</h3>
                            <p>Color: {item.color}</p>
                            {!item.inStock && (
                            <p className={styles.outOfStock}>Out of Stock</p>
                            )}
                            <button 
                            className={styles.removeButton}
                            onClick={() => removeItem(item.id)}
                            >
                            Remove
                            </button>
                        </div>
                        </div>
                        <div className={styles.itemPrice}>
                        ${item.price.toFixed(2)}
                        </div>
                        <div className={styles.itemQuantity}>
                        <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                        >
                            -
                        </button>
                        <span>{item.quantity}</span>
                        <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                            +
                        </button>
                        </div>
                        <div className={styles.itemTotal}>
                        ${(item.price * item.quantity).toFixed(2)}
                        </div>
                    </div>
                    ))}
                </div>

                {/* Cart Summary */}
                <div className={styles.cartSummary}>
                    <h2>Order Summary</h2>
                    <div className={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className={styles.summaryRow}>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                    </div>
                    <div className={styles.summaryRow}>
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                    </div>
                    <button 
                    className={styles.checkoutButton}
                    onClick={proceedToCheckout}
                    disabled={cartItems.some(item => !item.inStock)}
                    >
                    Proceed to Checkout
                    </button>
                    <button
                    className={styles.continueShoppingButton}
                    onClick={continueShopping}
                    >
                    Continue Shopping
                    </button>
                </div>
                </div>
            )}
            </div>
        </section>
    </Layout>
);
};

export default CartPage;