import { useContext, useEffect, useState } from 'react';
import Head from 'next/head';
import Layout from '../components/Layout';
import Image from 'next/image';
import whatsAppImg from "@/img/whatsApp.png"
import Link from 'next/link';
import { mainServicesData, whyChooseUsData } from './Data';
import { whatsAppLink } from './Data';
import { BASE_URL, DataContext} from './DataPage';
import LoadingScreen from '../components/LoadingScreen';

export default function Home() {
	const { data, loading, error, progress } = useContext(DataContext);
	const [currentSlide, setCurrentSlide] = useState(0);

	const nextSlide = () => {
		if (!data.homeSlidesData.length) return;
		setCurrentSlide((prev) => (prev === data.homeSlidesData.length - 1 ? 0 : prev + 1));
	};

	const prevSlide = () => {
		if (!data.homeSlidesData.length) return;
		setCurrentSlide((prev) => (prev === 0 ? data.homeSlidesData.length - 1 : prev - 1));
	};

	const goToSlide = (index) => {
		if (index >= 0 && index < data.homeSlidesData.length) {
		setCurrentSlide(index);
		}
	};

	useEffect(() => {
	}, []);

	// Auto-rotate slides only when slides are loaded
	useEffect(() => {
		if (data.homeSlidesData.length > 1) {
		const interval = setInterval(nextSlide, 5000);
		return () => clearInterval(interval);
		}
	}, [data.homeSlidesData]);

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

			<section className="slider-hero">
				<div className="hero__slideshow">
				{data.homeSlidesData.map((slide, index) => (
					<div
						key={slide.id || index}
						className={`hero__slide ${index === currentSlide ? 'active' : ''}`}
					>
						<div className="hero__image-container">
						<Image
							src={BASE_URL+slide.image}
							alt={slide.alt || slide.title}
							width={1920}
							height={1080}
							className="hero__img"
							priority={index === 0}
						/>
						</div>
						<div className="hero__content">
						<h1 className="hero__title slide-up">{slide.title}</h1>
						<p className="hero__text fade-in">{slide.text}</p>
						</div>
					</div>
					))}

				{data.homeSlidesData.length > 1 && (
					<>
					<div className="hero__navigation">
						<button
						className="hero__nav-btn prev-btn"
						onClick={prevSlide}
						aria-label="Previous slide"
						>
						&#10094;
						</button>
						<button
						className="hero__nav-btn next-btn"
						onClick={nextSlide}
						aria-label="Next slide"
						>
						&#10095;
						</button>
					</div>
					<div className="hero__pagination">
						{data.homeSlidesData.map((_, index) => (
						<span
							key={index}
							className={`hero__dot ${index === currentSlide ? 'active' : ''}`}
							onClick={() => goToSlide(index)}
							data-slide={index}
						/>
						))}
					</div>
					</>
				)}
				</div>
			</section>

			<section id="hero" className="hero-section">
				<div className="container">
					<div className="section-header" data-aos="fade-up">
					<h2 className="section-title">Why Choose Faith Technology?</h2>
					<p className="section-subtitle">Experience unparalleled security solutions tailored to your needs</p>
					</div>

					<div className="benefits-grid" data-aos="fade-up" data-aos-delay="300">
					{whyChooseUsData.map((benefit, index) => (
						<div className="benefit-card" key={index} data-aos="fade-up" data-aos-delay={`${(index % 3 + 1) * 100}`}>
						<div className="card-inner">
							<div className="card-icon">{benefit.icon}</div>
							<div className="card-content">
							<h3>{benefit.title}</h3>
							<p>{benefit.description}</p>
							</div>
							<div className="card-hover-effect"></div>
						</div>
						</div>
					))}
					</div>
				</div>
			</section>

			<section id="services" className="services-section">
				<div className="container">
					<div className="section-header" data-aos="fade-up">
					<h2 className="section-title">Our Core Services</h2>
					<p className="section-subtitle">Comprehensive security solutions for every need</p>
					</div>

					<div className="services-grid" data-aos="fade-up" data-aos-delay="100">
					{mainServicesData.map((service, index) => (
						<div className="service-card" key={index} data-aos="fade-up" data-aos-delay={`${(index % 4 + 1) * 100}`}>
						<div className="service-icon">{service.icon}</div>
						<h3>{service.title}</h3>
						<p>{service.description}</p>
						<div className="service-overlay">
							<button className="service-btn">Learn More</button>
						</div>
						</div>
					))}
					</div>
				</div>
				<Link  href={whatsAppLink} className="whatsapp_float" target="_blank">
					<Image src={whatsAppImg} alt="WhatsApp" />
				</Link>
			</section>
			</Layout>
	);
}