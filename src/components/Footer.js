import Link from "next/link";
import styles from "./Footer.module.css";
export default function Footer() {
	return (
			<footer className={styles.footer}>
				<div className={styles.footerTop}>
					<div className={`${styles.row} ${styles.gy4}`}>
					{/* Address Column */}
					<div className={`${styles.colLg2} ${styles.colMd4} ${styles.colSm6} ${styles.footerPadding} ${styles.footerLinks}`}>
						<h4>Address</h4>
						<p>Acacia Mall, Ba-12a cooper</p>
						<p>Kisementi Road, Kololo</p>
						<p className={styles.mt3}><strong>Phone:</strong> <span>+256 703 439 288</span></p>
						<p><strong>Email:</strong> <span>info@faith.com</span></p>
					</div>

					{/* Useful Links Column */}
					<div className={`${styles.colLg2} ${styles.colMd4} ${styles.colSm6} ${styles.footerLinks}`}>
						<h4>Useful Links</h4>
						<ul>
						<li><Link href="/">Home</Link></li>
						<li><Link href="/about">About us</Link></li>
						<li><Link href="/contact">Contact Us</Link></li>
						<li><Link href="/products">Shop</Link></li>
						</ul>
					</div>

					{/* Services Column 1 */}
					<div className={`${styles.colLg2} ${styles.colMd4} ${styles.colSm6} ${styles.footerLinks}`}>
						<h4>Services</h4>
						<ul>
						<li><Link href="/services/cctv-cameras">CCTV Cameras</Link></li>
						<li><Link href="/services/it-services">IT Solutions</Link></li>
						</ul>
					</div>

					{/* Services Column 2 */}
					<div className={`${styles.colLg2} ${styles.colMd4} ${styles.colSm6} ${styles.footerLinks}`}>
						<h4>Services</h4>
						<ul>
						<li><Link href="/services/cctv-cameras">CCTV Cameras</Link></li>
						<li><Link href="/services/it-services">IT Solutions</Link></li>
						</ul>
					</div>

					{/* Services Column 3 */}
					<div className={`${styles.colLg2} ${styles.colMd4} ${styles.colSm6} ${styles.footerLinks}`}>
						<h4>Services</h4>
						<ul>
						<li><a href="#">Web Design</a></li>
						<li><a href="#">Web Development</a></li>
						<li><a href="#">Product Management</a></li>
						<li><a href="#">Marketing</a></li>
						<li><a href="#">Graphic Design</a></li>
						</ul>
					</div>
					</div>
				</div>
				<div className={styles.footerBottom}>
					<div className={styles.copyright}>
					<p>© {new Date().getFullYear()} Faith Tec. All Rights Reserved.</p>
					</div>
				</div>
			</footer>
);
}