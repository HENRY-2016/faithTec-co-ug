import React, { useEffect, useState } from 'react';
import styles from './LoadingScreen.module.css';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
const LogoImg = "/images/logo.png";

const LoadingScreen = ({ isLoading }) => {
const [progress, setProgress] = useState(0);
const [showLoader, setShowLoader] = useState(true);

useEffect(() => {
    if (!isLoading) {
        // Start exit animation
        const timer = setTimeout(() => setShowLoader(false), 1000);
        return () => clearTimeout(timer);
    }
}, [isLoading]);

useEffect(() => {
    if (isLoading) {
    const interval = setInterval(() => {
        setProgress(prev => {
        if (prev >= 95) return 95; // Don't go to 100% until loading is complete
        return prev + Math.floor(Math.random() * 10) + 1;
        });
    }, 300);

    return () => clearInterval(interval);
    } else {
    setProgress(100);
    }
}, [isLoading]);

return (
    
        <AnimatePresence>
            {showLoader && (
                <motion.div
                className={styles.loadingContainer}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                >
                    <div className={styles.loadingContent}>
                        <motion.div
                        className={styles.logoContainer}
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            repeatType: 'reverse'
                        }}
                        >

                        <div className={styles.logo}>
                            <Image
                            src={LogoImg}
                            alt="Faith Technology & Surveillance"
                            width={200}
                            height={200}
                            />
                        </div>
                        </motion.div>

                        <h1 className={styles.title}>Faith Technology & Surveillance</h1>
                        <p className={styles.subtitle}>Just a moment while we prepare everything</p>

                        <div className={styles.progressContainer}>
                        <motion.div
                            className={styles.progressBar}
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.3 }}
                        />
                        <span className={styles.progressText}>{progress}%</span>
                        </div>

                        <div className={styles.animationContainer}>
                        {[...Array(5)].map((_, i) => (
                            <motion.div
                            key={i}
                            className={styles.dot}
                            animate={{
                                y: [0, -15, 0],
                                opacity: [0.5, 1, 0.5]
                            }}
                            transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.2
                            }}
                            />
                        ))}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
);
};

export default LoadingScreen;