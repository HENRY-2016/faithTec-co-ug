

import Link from 'next/link';
import { useState } from 'react';
import styles from './NavBar.module.css';
import Image from "next/image";
import { FaBars, FaTimes } from 'react-icons/fa';
const LogoImg = "/images/logo.png";

const NavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState(null);

const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
};



    const toggleSubmenu = (index) => {
    setOpenSubmenu(openSubmenu === index ? null : index);
    };


return (
    <>
    <div className={styles.mainNav}>
        <Link href="/">
            <div className={`${styles.logoNavbar}`}>
                <div className={`${styles.logoContainer}`}>
                    <Image
                    src="/images/logo.png"
                    alt="Faith Technology"
                    fill
                    className={`${styles.logoImage}`}
                    />
                </div>
            </div>
        </Link>
        <div className={styles.navContainer}>
        <nav className={styles.mainNavigation} role="navigation">
            <button
                className={styles.menuToggle}
                aria-controls="primary-menu"
                aria-expanded={isMenuOpen}
                onClick={toggleMenu}
                >
                {isMenuOpen ? <FaTimes /> : <FaBars />}
                <span className={styles.menuToggleText}>Menu</span>
            </button>

            <div className={`${styles.menuContent} ${isMenuOpen ? styles.menuOpen : ''}`}>
            <ul className={styles.menu}>
                {/* <span className={styles.spaceTop}></span> */}
                <li className={`${styles.menuItem} ${styles.currentMenuItem}`}>
                    <Link href="/">HOME</Link>
                </li>
                <li className={styles.menuItem}>
                    <Link href="/about">ABOUT US</Link>
                </li>

                <li className={`${styles.menuItem} ${styles.menuItemHasChildren}`}>
                    <Link href="#">OUR SERVICES
                        <span className={styles.arrowPoitingDown} >
                            <i className="bi bi-caret-down-fill "></i>
                        </span>
                    </Link>
                    <button
                        className={styles.dropdownToggle}
                        aria-expanded={openSubmenu === 0}
                        onClick={() => toggleSubmenu(0)}
                    >
                        <span className={styles.screenReaderText}>Toggle submenu</span>
                    </button>
                    <ul className={`${styles.subMenu} ${openSubmenu === 0 ? styles.subMenuOpen : ''}`}>
                        <li className={styles.menuItem}>
                            <Link href="/services/ict-services">ICT Solutions</Link>
                        </li>
                        <li className={styles.menuItem}>
                            <Link href="/services/cctv-cameras-services">CCTV Camera Systems</Link>
                        </li>
                    </ul>
                </li>
                <li className={styles.menuItem}>
                    <Link href="/shop/products">SHOP WITH US</Link>
                </li>
                <li className={styles.menuItem}>
                    <Link href="/contact">CONTACT US</Link>
                </li>

            </ul>
            </div>
        </nav>
        </div>
    </div>
    </>
);
};

export default NavBar;