import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useTranslation } from '../context/LanguageContext.jsx';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [propertyType, setPropertyType] = useState('');
    const [budget, setBudget] = useState('');
    const [featured, setFeatured] = useState([]);
    const [budgetFriendly, setBudgetFriendly] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { t } = useTranslation();

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/properties');
                // Budget friendly: under 50 Lakhs
                const budgetList = data.filter(p => p.price <= 5000000).slice(0, 3);
                // Featured: Random 3 verified properties
                const verifiedList = data.filter(p => p.isVerified).slice(0, 3);
                
                setBudgetFriendly(budgetList);
                setFeatured(verifiedList);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching properties', error);
                setLoading(false);
            }
        };
        fetchProperties();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        let url = `/listings?city=${searchTerm}&type=${propertyType}`;
        if (budget) url += `&priceBucket=${budget}`;
        navigate(url);
    };

    const PropertyCard = ({ property }) => (
        <Link to={`/property/${property._id}`} className="property-card">
            <div className="property-img-container">
                {property.isVerified && <span className="badge-verified">✅ Verified</span>}
                <span className="badge-type">{property.purpose ? property.purpose.toUpperCase() : ''} - {property.propertyType}</span>
                <img src={property.image} alt={property.title} className="property-img" />
            </div>
            <div className="property-info">
                <div className="property-price">
                    {property.price === 500000 ? '₹5L - ₹10L' : 
                     property.price === 1000000 ? '₹10L - ₹25L' :
                     property.price === 2500000 ? '₹25L - ₹50L' :
                     property.price === 5000000 ? '₹50L - ₹1Cr' : '₹1Cr+'}
                </div>
                <div className="property-title">{property.title}</div>
                <div className="property-location">
                    📍 {property.area}, {property.city}
                </div>
            </div>
        </Link>
    );

    return (
        <div>
            {/* Hero Section */}
            <header className="hero">
                <h1>{t('hero_title')}</h1>
                <p>{t('hero_subtitle')}</p>
                
                <form className="search-container" onSubmit={handleSearch}>
                    <select 
                        className="search-select"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    >
                        <option value="">{t('search_city')}</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Pune">Pune</option>
                        <option value="Nashik">Nashik</option>
                        <option value="Nagpur">Nagpur</option>
                        <option value="Thane">Thane</option>
                        <option value="Aurangabad">Aurangabad</option>
                    </select>
                    <select 
                        className="search-select"
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                    >
                        <option value="">{t('search_type')}</option>
                        <option value="1BHK">1 BHK</option>
                        <option value="2BHK">2 BHK</option>
                        <option value="3BHK">3 BHK</option>
                        <option value="Villa">Villa</option>
                        <option value="Apartment">Apartment</option>
                    </select>
                    <select 
                        className="search-select"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                    >
                        <option value="">{t('search_budget')}</option>
                        <option value="500000">₹5L – ₹10L</option>
                        <option value="1000000">₹10L – ₹25L</option>
                        <option value="2500000">₹25L – ₹50L</option>
                        <option value="5000000">₹50L – ₹1Cr</option>
                        <option value="10000000">₹1Cr+</option>
                    </select>
                    <button type="submit" className="btn btn-primary" style={{ minWidth: '120px' }}>{t('search_btn')}</button>
                </form>
            </header>

            {loading ? (
                <div className="spinner-container"><div className="spinner"></div></div>
            ) : (
                <>
                    {/* Featured Section */}
                    <section>
                        <h2 className="section-title">{t('featured_title')}</h2>
                        <div className="properties-grid">
                            {featured.map(prop => <PropertyCard key={prop._id} property={prop} />)}
                        </div>
                    </section>

                    {/* Budget Friendly Section */}
                    <section style={{ backgroundColor: 'white', paddingBottom: '3rem', paddingTop: '1px' }}>
                        <h2 className="section-title">{t('budget_title')}</h2>
                        <div className="properties-grid">
                            {budgetFriendly.map(prop => <PropertyCard key={prop._id} property={prop} />)}
                            {budgetFriendly.length === 0 && <p style={{textAlign: 'center', gridColumn: '1/-1'}}>{t('no_budget')}</p>}
                        </div>
                    </section>
                </>
            )}
        </div>
    );
};

export default Home;
