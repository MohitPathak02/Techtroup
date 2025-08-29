import React, { useState } from 'react'
import OurStorySection from '../components/OurStorySection'
import ProjectCard from '../components/ProjectCard'

const ServiceItem = ({ title, services }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="service-item">
      <div className="service-item__header" onClick={() => setIsOpen(!isOpen)}>
        <span className="service-item__title">{title}</span>
        <span className={`service-item__arrow ${isOpen ? 'service-item__arrow--open' : ''}`}>
          ↓
        </span>
      </div>
      <div className={`service-item__content ${isOpen ? 'service-item__content--open' : ''}`}>
        <ul>
          {services.map((service, index) => (
            <li key={index}>{service}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const projects = [
  {
    id: 1,
    title: 'Dazzle Inc.',
    image: 'https://framerusercontent.com/images/YQgvAS4i8HeJRZmg2q1Kfwr6UM.png',
    desc: 'Dazzle © Branding'
  },
  {
    id: 2,
    title: 'CareSunset',
    image: 'https://framerusercontent.com/images/JdY0YpiIaeEXQWB6oQk0zawZk.png?scale-down-to=2048',
    desc: 'Healthcare Mobile App'
  },

  {
    id: 3,
    title: 'Tech Bank',
    image: 'https://framerusercontent.com/images/GRXDkBEY59pvYkXWCPZvnEFLlKo.png',
    desc: 'Technical Infographic'
  },
  {
    id: 4,
    title: 'Notex',
    image: 'https://framerusercontent.com/images/lZw1bhCVV0JpyjKh2ETJmXTjkoY.png?scale-down-to=2048',
    desc: 'Extend & Support - App Plugin'
  }
]

export default function Home() {
  return (

    <div className="container home-page">
      <div className="tagline">Software · Technical Consultancy</div>

      <section className="hero">
        <h1 className="hero-line">
          <span className="hero-line-1">Your Bussiness is the Story.</span>
          <span className="hero-line-2">Tech is the Medium.</span>
          <span className="hero-line-3">We'r the Troupe.</span>
        </h1>
        <a className="cta-btn" href="https://login.framer.com/?origin=framer-web&redirect=https%3A%2F%2Fframer.com%2Fprojects%2Fnew%3Fduplicate%3DZ7D4Y2ypAczRKN1T3YSt%26via%3Ddpietrasiak&via=dpietrasiak">
          Ready to Start ?
          <span className="arrow">↗</span>
        </a>
      </section>

      <section className="big-container-image">
        <div className="dashboard-showcase">
          <a href="https://techtroupe.framer.website/work/dellobank">
            <img
              src="https://framerusercontent.com/images/q8qsOCRlec3pTDwI8fRTiiUGSnM.png"
              alt="Financial Trading Dashboard Interface"
              className="dashboard-image"
            />
          </a>
        </div>
        <span style={{ fontSize: "18px", color: "#666666" }}>Booking Corp</span> <br />
        <span style={{ fontSize: "24px", fontWeight: 500 }}>Fintech Dello Banking App</span>
      </section>



      <section id="work" className="projects-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </section>

      <OurStorySection
        label="Desiging Success"
        headline="See how we've turned ideas into reality. Dive into the stories of"
        highlight="successful product designs that make a difference."
        ctaText="Our Work"
        ctaHref="/work"
      />
      <section className="services">
        <p style={{ fontSize: '18px', fontWeight: '' }}>Services</p>
        <div className="services-list">
          <ServiceItem
            title="Branding"
            services={[
              "Logo Design",
              "Brand Guidelines",
              "Collateral Design",
              "Rebranding Services"
            ]}
          />
          <ServiceItem
            title="UX/UI Designs"
            services={[
              "User Research and Analysis",
              "Wireframing and Prototyping",
              "User Interface Design",
              "User Experience Testing",
              "Responsive Design Solutions"
            ]}
          />
          <ServiceItem
            title="Motion & Animation"
            services={[
              "Motion Graphics Design",
              "Animated Explainer Videos",
              "Interactive Presentations"
            ]}
          />
          <ServiceItem
            title="Mobile"
            services={[
              "iOS App Development",
              "Android App Development",
              "App Prototyping and Testing",
              "App Maintenance and Updates"
            ]}
          />
        </div>
      </section>

      <OurStorySection
        label="Our Story"
        headline="Explore our journey and learn what sets us apart in"
        highlight="crafting impactful digital experiences."
        ctaText="About Us"
        ctaHref="/about"
      />
    </div>
  )
}
