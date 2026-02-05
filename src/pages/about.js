import React from 'react';
import styles from '../styles/AboutUsPage.module.css';
import Image from 'next/image';
import Head from 'next/head';
import whatsAppImg from "@/img/whatsApp.png"
import { whatsAppLink } from './Data';
import Link from 'next/link';

import Layout from '../components/Layout';

const AboutUsPage = () => {
// Team members data
const teamMembers = [
	{
	id: 1,
	name: 'Alex Johnson',
	position: 'CEO & Founder',
	bio: 'With over 15 years of industry experience, Alex leads our company with vision and passion.',
	image: '/images/digital.jpg'
	},
	{
	id: 2,
	name: 'Maria Garcia',
	position: 'Chief Technology Officer',
	bio: 'Maria drives our technological innovation with her expertise in software development.',
	image: '/images/digital.jpg'
	},
	{
	id: 3,
	name: 'David Kim',
	position: 'Head of Product',
	bio: 'David ensures our products meet the highest standards of quality and user experience.',
	image: '/images/digital.jpg'
	},
	{
	id: 4,
	name: 'Sarah Chen',
	position: 'Marketing Director',
	bio: 'Sarah crafts compelling stories that connect our brand with customers worldwide.',
	image: '/images/digital.jpg'
	}
];

// Company milestones
const milestones = [
	{ year: '2010', event: 'Company founded in a small garage' },
	{ year: '2012', event: 'First major product launch' },
	{ year: '2015', event: 'Expanded to international markets' },
	{ year: '2018', event: 'Reached 1 million customers' },
	{ year: '2020', event: 'Opened new headquarters' },
	{ year: '2023', event: 'Named industry leader by TechReview' }
];

// Core values
const values = [
	{
	title: 'Innovation',
	description: 'We constantly push boundaries to deliver cutting-edge solutions.',
	icon: '💡'
	},
	{
	title: 'Integrity',
	description: 'We conduct business with honesty and transparency.',
	icon: '🤝'
	},
	{
	title: 'Excellence',
	description: 'We strive for the highest quality in everything we do.',
	icon: '🏆'
	},
	{
	title: 'Collaboration',
	description: 'We believe great things happen when we work together.',
	icon: '👥'
	}
];

return (
	<Layout>
	<Head>
		<title>About Us | Your Company Name</title>
		<meta name="description" content="Learn about our company mission, vision, and the team behind our success" />
	</Head>

	<section>

		<div className={styles.aboutPage}>
			<section className={styles.introSection}>
			<div className={styles.introContent}>
				<h2>Who We Are</h2>
				<p>
				Faith Technology and Surveillance Security Systems Limited is a proudly Ugandan company dedicated to enhancing security
				and productivity across various sectors. With a team of highly skilled professionals and a commitment to innovation, we provide bespoke technology solutions that meet the specific needs of our diverse clientele, from residential properties to large-scale commercial enterprises.
				</p>
				<p>
				What sets us apart is our people-first approach. We believe that by putting our customers at the
				heart of everything we do, we create products and services that truly make a difference.
				</p>
			</div>
			<div className={styles.introImage}>
				<Image
				src="/images/digital.jpg"
				alt="Our headquarters"
				width={600}
				height={400}
				objectFit="cover"
				/>
			</div>
			</section>

			{/* Mission and Vision */}
			<section className={styles.missionSection}>
			<div className={styles.missionCard}>
				<h3>Our Mission</h3>
				<p>
					To deliver unparalleled security and IT solutions that empower our clients with advanced technology, ensuring their safety, efficiency, and continued success.
				</p>
			</div>
			<div className={styles.visionCard}>
				<h3>Our Vision</h3>
				<p>
				To be the most trusted and innovative provider of surveillance and IT systems in Uganda, setting new standards for reliability, customer satisfaction, and technological excellence.
				</p>
			</div>
			</section>

			{/* Core Values */}
			<section className={styles.valuesSection}>
			<h2>Our Core Values</h2>
			<div className={styles.valuesGrid}>
				{values.map((value, index) => (
				<div key={index} className={styles.valueCard}>
					<div className={styles.valueIcon}>{value.icon}</div>
					<h3>{value.title}</h3>
					<p>{value.description}</p>
				</div>
				))}
			</div>
			</section>

			{/* Team Section */}
			<section className={styles.teamSection}>
			<h2>Meet Our Leadership</h2>
			<div className={styles.teamGrid}>
				{teamMembers.map(member => (
				<div key={member.id} className={styles.teamCard}>
					<div className={styles.teamImage}>
					<Image
						src={member.image}
						alt={member.name}
						width={200}
						height={200}
						objectFit="cover"
					/>
					</div>
					<h3>{member.name}</h3>
					<p className={styles.teamPosition}>{member.position}</p>
					<p className={styles.teamBio}>{member.bio}</p>
				</div>
				))}
			</div>
			</section>

			{/* Milestones */}
			<section className={styles.milestonesSection}>
			<h2>Our Journey</h2>
			<div className={styles.timeline}>
				{milestones.map((milestone, index) => (
				<div key={index} className={styles.timelineItem}>
					<div className={styles.timelineYear}>{milestone.year}</div>
					<div className={styles.timelineContent}>
					<p>{milestone.event}</p>
					</div>
				</div>
				))}
			</div>
			</section>

			{/* CTA Section */}
			<section className={styles.ctaSection}>
			<h2>Ready to work with us?</h2>
			<p>Join thousands of satisfied customers who trust us with their business needs.</p>
			<Link href="/contact">
				<button className={styles.ctaButton}>Get in Touch</button>
			</Link>
			</section>
		</div>
		<Link  href={whatsAppLink} className="whatsapp_float" target="_blank">
			<Image src={whatsAppImg} alt="WhatsApp" />
		</Link>
	</section>
	</Layout>
);
};

export default AboutUsPage;