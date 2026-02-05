// components/Layout.tsx
import Head from 'next/head';
import Footer from './Footer';
import NavBar from './NavBar';
import styles from './Layout.module.css';

export default function Layout({ children }) {
return (
	<>
	<Head>
		<meta charSet="UTF-8" />
		<meta name="viewport" content="width=device-width, initial-scale=1.0" />
		<link rel="icon" href="/favicon/favicon.ico" />
		<link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png"/>
		<link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon-32x32.png"/>
		<link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon-16x16.png"/>
		<link rel="manifest" href="/favicon/site.webmanifest"></link>
	</Head>
	<div className={`${styles.mainApp}`}>
		<NavBar />
		<main className={styles.mainContent} >
		{children}
		</main>
		<Footer />
	</div>
	</>
);
}