import { FaShippingFast, FaHeadset, FaShieldAlt, FaUndo, FaUsers, FaHeart, FaGlobe, FaAward } from 'react-icons/fa';
import { Breadcrumb } from '../Common';
import './AboutPage.css';

const AboutPage = () => {
  const breadcrumbItems = [
    { label: 'About Us', href: null },
  ];

  const stats = [
    { number: '10K+', label: 'Happy Customers' },
    { number: '500+', label: 'Products' },
    { number: '50+', label: 'Categories' },
    { number: '24/7', label: 'Support' },
  ];

  const values = [
    {
      icon: FaHeart,
      title: 'Customer First',
      description: 'We prioritize our customers\' needs and strive to exceed their expectations in every interaction.',
    },
    {
      icon: FaShieldAlt,
      title: 'Quality Assured',
      description: 'Every product in our catalog is carefully selected to ensure the highest quality standards.',
    },
    {
      icon: FaGlobe,
      title: 'Sustainability',
      description: 'We are committed to sustainable practices and eco-friendly products for a better tomorrow.',
    },
    {
      icon: FaAward,
      title: 'Excellence',
      description: 'We continuously innovate and improve to deliver excellence in everything we do.',
    },
  ];

  const features = [
    {
      icon: FaShippingFast,
      title: 'Free Shipping',
      description: 'Free shipping on all orders over $50. Fast and reliable delivery to your doorstep.',
    },
    {
      icon: FaHeadset,
      title: '24/7 Support',
      description: 'Our dedicated support team is available around the clock to assist you.',
    },
    {
      icon: FaShieldAlt,
      title: 'Secure Payment',
      description: 'Shop with confidence using our secure and encrypted payment methods.',
    },
    {
      icon: FaUndo,
      title: 'Easy Returns',
      description: '30-day hassle-free return policy. Your satisfaction is our priority.',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
    },
    {
      name: 'Michael Chen',
      role: 'Head of Operations',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
    },
    {
      name: 'Emily Davis',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
    },
    {
      name: 'David Wilson',
      role: 'Customer Experience Lead',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
    },
  ];

  return (
    <main className="about-page">
      <Breadcrumb items={breadcrumbItems} />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Zen n lin</h1>
            <p className="about-hero-subtitle">
              Your trusted destination for quality products and exceptional shopping experiences since 2020.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
                alt="Our Story"
              />
            </div>
            <div className="story-content">
              <h2 className="section-title">Our Story</h2>
              <p>
                Zen n lin was born from a simple vision: to create an online shopping platform that combines
                quality, variety, and exceptional customer service. What started as a small venture in 2025
                has grown into a trusted marketplace serving thousands of happy customers.
              </p>
              <p>
                Our name, "Zen n lin," reflects our philosophy of bringing balance and harmony to online
                shopping. We believe that finding the perfect product should be a peaceful, enjoyable
                experience rather than a stressful one.
              </p>
              <p>
                Today, we offer a carefully curated selection of products across multiple categories,
                from trendy clothing and fancy accessories to premium stationery and professional machinery.
                Each product in our catalog is handpicked to ensure it meets our high standards of quality
                and value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <h2 className="section-title centered">Our Core Values</h2>
          <p className="section-subtitle">The principles that guide everything we do</p>
          <div className="values-grid">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="value-card">
                  <div className="value-icon">
                    <Icon />
                  </div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="container">
          <div className="mission-content">
            <h2 className="section-title centered light">Our Mission</h2>
            <p className="mission-text">
              To provide an exceptional online shopping experience by offering high-quality products,
              outstanding customer service, and a seamless purchasing journey. We aim to be more than
              just a marketplace – we want to be your trusted partner in finding exactly what you need.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {/* <section className="about-team">
        <div className="container">
          <h2 className="section-title centered">Meet Our Team</h2>
          <p className="section-subtitle">The passionate people behind Zen n lin</p>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Features Section */}
      <section className="about-features">
        <div className="container">
          <h2 className="section-title centered">Why Choose Us</h2>
          <p className="section-subtitle">Experience the Zen n lin difference</p>
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <Icon />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <FaUsers className="cta-icon" />
            <h2 className="cta-title">Join Our Community</h2>
            <p className="cta-text">
              Become part of the Zen n lin family and enjoy exclusive offers, early access to new products,
              and a shopping experience designed with you in mind.
            </p>
            <a href="/shop" className="cta-button">Start Shopping</a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
