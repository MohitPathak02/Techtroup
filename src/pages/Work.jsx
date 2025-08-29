import React from 'react'
import ProjectCard from '../components/ProjectCard'
import OurStorySection from '../components/OurStorySection'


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

export default function Work() {
  return (

    <div className="container work-page">

      <div style={{ marginTop: '2rem', marginBottom: '12rem', }}>
        <span style={{ fontSize: '64px' }}>
          Designing Success
        </span>
        <h1 className="hero-line">
          <span className="wordhero-line-1">See how we've turned ideas into reality. Dive into the stories of</span>
          <span className="wordhero-line-3">successful product designs that make a difference.</span>
        </h1>
      </div>

      <section id="work" className="projects-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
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
