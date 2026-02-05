import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import styles from './ErrorPage.module.css';
import { motion } from 'framer-motion';
import Image from 'next/image';
const WarningImg = "/images/warning.png";


const ErrorPage = ({ statusCode, title, message, showRetry = true }) => {
const errorMessages = {
    404: {
    title: "Page Not Found",
    message: "The page you're looking for doesn't exist or has been moved."
    },
    500: {
    title: "Server Error",
    message: "Something went wrong on our end. We're working to fix it."
    },
    default: {
    title: title || "Something Went Wrong",
    message: message || "An unexpected error occurred. Please try again later."
    }
};

const { title: errorTitle, message: errorMessage } =
    errorMessages[statusCode] || errorMessages.default;

return (
    <>
    <Head>
        <title> Faith Technology & Surveillance</title>
    </Head>
    <section>
        <motion.div
            className={styles.errorContainer}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.errorContent}>
            <motion.div
                className={styles.errorIllustration}
                animate={{
                y: [0, -15, 0],
                rotate: [0, 5, -5, 0]
                }}
                transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: 'mirror'
                }}
            >
                <Image
                    src={WarningImg}
                    alt="JSCITS"
                    width={150}
                    height={150}
                />
            </motion.div>

            <div className={styles.errorCode}>{statusCode || 'Error'}</div>
            <h1 className={styles.errorTitle}>{errorTitle}</h1>
            <p className={styles.errorMessage}>
                {errorMessage}
                {message && statusCode && <div className={styles.errorDetails}>{message}</div>}
            </p>

            {showRetry && (
                <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                >
                <button
                    className={styles.retryButton}
                    onClick={() => window.location.reload()}
                >
                    Try Again
                </button>
                </motion.div>
            )}

            <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={styles.homeLinkWrapper}
            >
                <Link href="/" passHref legacyBehavior>
                <a className={styles.homeLink}>
                    Go to Home page
                </a>
                </Link>
            </motion.div>
            </div>
        </motion.div>
    </section>
    </>
);
};

export default ErrorPage;