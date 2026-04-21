import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <h3 style={{ color: 'var(--text-main)' }}>🏠 GharSetu</h3>
                <p>Your trusted partner in finding the perfect home across Maharashtra.</p>
                <p style={{ fontSize: '0.875rem' }}>&copy; {new Date().getFullYear()} GharSetu. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
