import React from 'react';

export default function Contact() {
  return (
    <div className="container contact-page" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ marginTop: '1rem', }}>
        <span style={{ fontSize: '18px', color: '#666666' }}>Contact</span>
      </div>

      <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>

        <div style={{ flex: '2 1 200px', }}>
          <span style={{ fontSize: '3rem', fontWeight: 500, }}>Get in touch</span>
          <p style={{ fontSize: '1.5rem', color: '#222', marginBottom: '3rem', maxWidth: 420 }}>
            Get in touch to learn more about our automation platform and how we can help you achieve your business goals.
          </p>
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ color: '#888', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Get in touch</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 500 }}>
              hello@framer.com
              <span style={{ fontSize: '1.3rem' }}>↗</span>
            </div>
          </div>
          <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ color: '#888', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Phone</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>
              +00 000 00 00
            </div>
          </div>
          <div>
            <div style={{ color: '#888', fontSize: '1.1rem', marginBottom: '0.5rem' }}>Address</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>
              20510 General St. Unit 23<br />San Francisco
            </div>
          </div>
        </div>
        <div style={{ flex: '1 1 200px', minWidth: 80, alignSelf: 'flex-end', marginLeft: 'auto', marginBottom: '4rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.25rem', color: '#222', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Twitter <span style={{ fontSize: '1.3rem' }}>↗</span>
            </a>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.25rem', color: '#222', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Dribbble <span style={{ fontSize: '1.3rem' }}>↗</span>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: '1.25rem', color: '#222', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Instagram <span style={{ fontSize: '1.3rem' }}>↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
