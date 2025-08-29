import React from 'react'
import OurStorySection from '../components/OurStorySection'

export default function About() {
  return (
    <div className="container about-page">
      <div style={{ marginTop: '2rem', }}>
        <span style={{ fontSize: '18px', color: 'black' }}>About Us</span>
      </div>


      <section className="about-heading-section" style={{ marginTop: '3rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
        <h1 style={{ fontSize: '3.2rem', fontWeight: 600, color: '#000', lineHeight: 1.1, margin: 0 }}>
          <span style={{ whiteSpace: 'nowrap' }}>Create Your Dream Website With The </span> <br />
          <span style={{ color: '#969696', whiteSpace: 'nowrap' }}>Free Framer Template</span>
        </h1>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, color: '#000', maxWidth: 600 }}>
          We redefine possibility by combining imagination with precision to shape extraordinary experiences.
        </h2>
      </section>





      <section className="about-images-section" style={{ display: 'flex', gap: '2rem', marginTop: '0', flexWrap: 'wrap', }}>
        <div style={{ flex: '2 1 400px', position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', minWidth: 320, minHeight: 220, marginTop: '4rem' }}>
          <img
            src="https://framerusercontent.com/images/0h67TFuk7bDRVujjwt6jBREPseM.png"
            alt="The image featured at the top of the about us page #1"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit', display: 'block' }}
            sizes="max((min(100vw - 160px, 1800px) - 24px) * 0.6, 1px)"
            srcSet="https://framerusercontent.com/images/0h67TFuk7bDRVujjwt6jBREPseM.png?scale-down-to=512 512w,https://framerusercontent.com/images/0h67TFuk7bDRVujjwt6jBREPseM.png?scale-down-to=1024 1024w,https://framerusercontent.com/images/0h67TFuk7bDRVujjwt6jBREPseM.png 1440w"
          />
        </div>
        <div style={{ flex: '1 1 300px', position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', minWidth: 220, minHeight: 220, marginTop: '4rem' }}>
          <img
            src="https://framerusercontent.com/images/V9HMLInOpxTvB6QtupCYzLvhzP4.png"
            alt="The image featured at the top of the about us page #2"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit', display: 'block' }}
            sizes="max((min(100vw - 160px, 1800px) - 24px) / 2.5, 1px)"
            srcSet="https://framerusercontent.com/images/V9HMLInOpxTvB6QtupCYzLvhzP4.png?scale-down-to=512 512w,https://framerusercontent.com/images/V9HMLInOpxTvB6QtupCYzLvhzP4.png?scale-down-to=1024 1024w,https://framerusercontent.com/images/V9HMLInOpxTvB6QtupCYzLvhzP4.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/V9HMLInOpxTvB6QtupCYzLvhzP4.png?scale-down-to=4096 4096w,https://framerusercontent.com/images/V9HMLInOpxTvB6QtupCYzLvhzP4.png 4180w"
          />
        </div>
      </section>
      <section className="about-mission-section" style={{ display: 'flex', marginTop: '4rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 50px', minWidth: 180, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <p style={{ fontSize: '1.3rem', fontWeight: 500, color: '#000', margin: 0 }}>Our Mission</p>
        </div>
        <div style={{ flex: '3 1 400px', minWidth: 320, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 600, color: '#000', margin: 0, lineHeight: 1.2 }}>
            We believe in the power of design to inspire and make a meaningful impact.<br />
            We aim to transform ideas into captivating designs.<br /><br />
            We strive to bring creativity and functionality together,
            <span style={{ color: '#969696' }}> crafting solutions that resonate with your audience.</span>
          </h1>
        </div>
      </section>

      <section className="about-image-middle-section" style={{ width: '100%', margin: '2.5rem 0 0 0', position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', minHeight: 220, marginTop: '6rem' }}>
        <img
          src="https://framerusercontent.com/images/nkhzPF2aG9jHzZ0Tx12GETeVy0.png"
          alt="The image featured in the middle of the about us page"
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit', display: 'block' }}
          sizes="min(100vw - 160px, 1800px)"
          srcSet="https://framerusercontent.com/images/nkhzPF2aG9jHzZ0Tx12GETeVy0.png?scale-down-to=512 512w,https://framerusercontent.com/images/nkhzPF2aG9jHzZ0Tx12GETeVy0.png?scale-down-to=1024 1024w,https://framerusercontent.com/images/nkhzPF2aG9jHzZ0Tx12GETeVy0.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/nkhzPF2aG9jHzZ0Tx12GETeVy0.png 2596w"
          loading="lazy"
          decoding="async"
        />
      </section>


      <section className="about-services-section" style={{ display: 'flex', gap: '0rem', marginTop: '6rem', }}>
        <div style={{ flex: '1 1 50px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <p style={{ fontSize: '1.3rem', fontWeight: 500, color: '#000', margin: 0 }}>Services</p>
        </div>
        <div style={{ flex: '3 1 400px', minWidth: 320, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', gap: '2.5rem' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 600, color: '#000', margin: 0, lineHeight: 1.2 }}>
            Services are designed with simplicity and
            <span style={{ color: '#969696' }}> effectiveness in mind</span><span style={{ color: '#969696' }}>.</span> We offer a comprehensive range of solutions tailored to meet your design needs.
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>Branding</h3>
              <p style={{ fontSize: '1.1rem', color: '#878787', margin: 0 }}>Logo Design / Brand Guidelines / Collateral Design / Rebranding Services</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>UX &amp; UI Design</h3>
              <p style={{ fontSize: '1.1rem', color: '#878787', margin: 0 }}>User Research and Analysis / Wireframing and Prototyping / User Interface Design / User Experience Testing / Responsive Design Solutions</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>Motion &amp; Animation</h3>
              <p style={{ fontSize: '1.1rem', color: '#878787', margin: 0 }}>Motion Graphics Design / Animated Explainer Videos / Interactive Presentations</p>
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>Mobile</h3>
              <p style={{ fontSize: '1.1rem', color: '#878787', margin: 0 }}>iOS App Development / Android App Development / App Prototyping and Testing / App Maintenance and Updates</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-image-middle-section" style={{ width: '100%', margin: '2.5rem 0px 0px', position: 'relative', borderRadius: '1.5rem', overflow: 'hidden', minHeight: 220, marginTop: '8rem' }}>
        <img
          src="https://framerusercontent.com/images/BlEy7dl8oyqbSUuKiwebIk72QA.png"
          alt="The image featured in the middle of the about us page"
          sizes="min(100vw - 160px, 1800px)"
          srcSet="https://framerusercontent.com/images/BlEy7dl8oyqbSUuKiwebIk72QA.png?scale-down-to=512 512w,https://framerusercontent.com/images/BlEy7dl8oyqbSUuKiwebIk72QA.png?scale-down-to=1024 1024w,https://framerusercontent.com/images/BlEy7dl8oyqbSUuKiwebIk72QA.png?scale-down-to=2048 2048w,https://framerusercontent.com/images/BlEy7dl8oyqbSUuKiwebIk72QA.png 2596w"
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit', display: 'block' }}
        />
      </section>

      <section className="about-how-we-work-section" style={{ display: 'flex', gap: '0rem', marginTop: '6rem', }}>
        <div style={{ flex: '1 1 50px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <p style={{ fontSize: '1.3rem', fontWeight: 500, color: '#000', margin: 0 }}>How We Work</p>
        </div>
        <div style={{ flex: '3 1 400px', minWidth: 320, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', gap: '2.5rem' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 600, color: '#000', margin: 0, lineHeight: 1.2 }}>
            Join us in exploring a digital creative process where <span style={{ color: '#969696' }}>simplicity enhances the beauty and efficacy</span> of every design endeavor.
          </h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>01 Discover Needs</h3>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>We delve deep into understanding your brand, target audience, and objectives, unraveling the insights that will shape our creative journey.</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>02 Discover Needs</h3>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>We delve deep into understanding your brand, target audience, and objectives, unraveling the insights that will shape our creative journey.</p>
            </div> <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>03 Discover Needs</h3>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>We delve deep into understanding your brand, target audience, and objectives, unraveling the insights that will shape our creative journey.</p>
            </div> <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 600, color: '#000', margin: 0 }}>04 Discover Needs</h3>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>We delve deep into understanding your brand, target audience, and objectives, unraveling the insights that will shape our creative journey.</p>
            </div>
          </div>
        </div>
      </section>

      <OurStorySection
        label="Designing Success"
        headline="See how we've turned ideas into reality. Dive into the stories of"
        highlight="successful product designs that make a difference."
        ctaText="Our Work"
        ctaHref="/work" />
    </div>
  )
}
