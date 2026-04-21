import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';
import { useTranslation } from '../context/LanguageContext.jsx';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { language, changeLanguage, t } = useTranslation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-brand">
                <span style={{ fontSize: '1.75rem' }}>🏠</span> GharSetu
            </Link>
            <div className="nav-links">
                <select 
                    value={language} 
                    onChange={(e) => changeLanguage(e.target.value)} 
                    style={{ padding: '0.25rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                >
                    <option value="en">English</option>
                    <option value="hi">हिंदी</option>
                    <option value="mr">मराठी</option>
                </select>

                <Link to="/" className="nav-link">{t('home')}</Link>
                <Link to="/listings" className="nav-link">{t('properties')}</Link>
                
                {user ? (
                    <>
                        <Link to="/dashboard" className="nav-link">{t('dashboard')}</Link>
                        {user.role === 'owner' && <Link to="/add-property" className="nav-link">{t('sell')}</Link>}
                        <span style={{ fontWeight: 600, color: 'var(--primary)', marginLeft: '1rem' }}>{user.name}</span>
                        <button onClick={handleLogout} className="btn btn-outline">{t('logout')}</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn btn-outline">{t('login')}</Link>
                        <Link to="/signup" className="btn btn-primary">{t('signup')}</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
