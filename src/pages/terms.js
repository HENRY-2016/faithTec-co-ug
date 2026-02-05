import Head from 'next/head';
import Layout from '../components/Layout';
import Image from 'next/image';
import Link from 'next/link';
import whatsAppImg from "@/img/whatsApp.png"
import { whatsAppLink } from './Data';

export default function TermsOfService() {

	return (
			<Layout>
			<Head>
				<title>Faith Technology & Surveillance | Leading Security Solutions in Uganda</title>
				<meta name="description" content="Uganda's premier provider of CCTV surveillance systems and comprehensive IT solutions. Protect your business with our cutting-edge technology." />
				<meta name="keywords" content="CCTV Uganda, IT solutions Kampala, security systems Uganda, surveillance cameras, network installation" />
				<meta property="og:title" content="Faith Technology & Surveillance Security Systems" />
				<meta property="og:description" content="Your trusted partner for security and IT solutions in Uganda" />
				<meta property="og:type" content="website" />
				<link rel="canonical" href="https://www.faithtechnology.ug" />
			</Head>

			<section id="terms-of-service" className="terms-of-service section">
				<div className="container" data-aos="fade-up">
					<div className="terms-hero" data-aos="fade-up">
					<span className="badge">Last Updated: February 27, 2025</span>
					<h2>Terms &amp; Conditions</h2>
					<p>These terms and conditions outline your rights and responsibilities when using our services</p>
					<div className="terms-highlights">
						<div className="highlight-item">
						<i className="bi bi-shield-check"></i>
						<span>Secure Service</span>
						</div>
						<div className="highlight-item">
						<i className="bi bi-lock"></i>
						<span>Data Protection</span>
						</div>
						<div className="highlight-item">
						<i className="bi bi-hand-thumbs-up"></i>
						<span>Fair Terms</span>
						</div>
					</div>
					</div>

					<div className="terms-grid" data-aos="fade-up">
					<div className="terms-card" data-aos="fade-up" data-aos-delay="100">
						<div className="card-header">
						<div className="header-icon">
							<i className="bi bi-file-text"></i>
						</div>
						<h3>Agreement Terms</h3>
						</div>
						<div className="card-content">
						<p>By accessing our service, you confirm that you are agreeing to be bound by these terms of service. These terms apply to all users and visitors.</p>
						<ul className="check-list">
							<li>Acceptance of terms</li>
							<li>Compliance with laws</li>
							<li>Service availability</li>
							<li>User obligations</li>
						</ul>
						</div>
					</div>

					<div className="terms-card" data-aos="fade-up" data-aos-delay="200">
						<div className="card-header">
						<div className="header-icon">
							<i className="bi bi-person-check"></i>
						</div>
						<h3>User Rights</h3>
						</div>
						<div className="card-content">
						<p>As a user, you have specific rights when using our service, including data privacy and access to features.</p>
						<ul className="check-list">
							<li>Account control</li>
							<li>Data privacy</li>
							<li>Service access</li>
							<li>Content ownership</li>
						</ul>
						</div>
					</div>

					<div className="terms-card" data-aos="fade-up" data-aos-delay="300">
						<div className="card-header">
						<div className="header-icon">
							<i className="bi bi-shield-x"></i>
						</div>
						<h3>Restrictions</h3>
						</div>
						<div className="card-content">
						<div className="restrictions-list">
							<div className="restriction-item">
							<i className="bi bi-x-circle"></i>
							<span>No unauthorized data collection</span>
							</div>
							<div className="restriction-item">
							<i className="bi bi-x-circle"></i>
							<span>No service misuse</span>
							</div>
							<div className="restriction-item">
							<i className="bi bi-x-circle"></i>
							<span>No intellectual property violation</span>
							</div>
							<div className="restriction-item">
							<i className="bi bi-x-circle"></i>
							<span>No harmful activities</span>
							</div>
						</div>
						</div>
					</div>
					</div>
				</div>
				<Link  href={whatsAppLink} className="whatsapp_float" target="_blank">
					<Image src={whatsAppImg} alt="WhatsApp" />
				</Link>
				</section>
			</Layout>
	);
}