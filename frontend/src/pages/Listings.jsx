import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from 'axios';

const useQuery = () => new URLSearchParams(useLocation().search);

const Listings = () => {
    const query = useQuery();
    const initialCity = query.get('city') || '';
    const initialType = query.get('type') || '';
    const initialPurpose = query.get('purpose') || '';
    const initialPriceBucket = query.get('priceBucket') || '';

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Filters
    const [city, setCity] = useState(initialCity);
    const [type, setType] = useState(initialType);
    const [purpose, setPurpose] = useState(initialPurpose);
    const [priceBucket, setPriceBucket] = useState(initialPriceBucket);

    useEffect(() => {
        fetchProperties();
    }, []); // Initial load

    const fetchProperties = async () => {
        setLoading(true);
        try {
            let url = 'http://localhost:5000/api/properties?';
            if (city) url += `city=${city}&`;
            if (type) url += `propertyType=${type}&`;
            if (purpose) url += `purpose=${purpose}&`;
            if (priceBucket) url += `priceBucket=${priceBucket}&`;
            
            const { data } = await axios.get(url);
            setProperties(data);
        } catch (error) {
            console.error('Error fetching properties', error);
        }
        setLoading(false);
    };

    const handleFilter = (e) => {
        e.preventDefault();
        fetchProperties();
    };

    return (
        <div className="listings-layout">
            <aside className="sidebar">
                <form onSubmit={handleFilter}>
                    <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>Filters</h3>
                    
                    <div className="filter-group">
                        <label>City / Location</label>
                        <select value={city} onChange={(e) => setCity(e.target.value)}>
                            <option value="">All Cities</option>
                            <option value="Mumbai">Mumbai</option>
                            <option value="Pune">Pune</option>
                            <option value="Nashik">Nashik</option>
                            <option value="Nagpur">Nagpur</option>
                            <option value="Thane">Thane</option>
                        </select>
                    </div>
                    
                    <div className="filter-group">
                        <label>Property Type</label>
                        <select value={type} onChange={(e) => setType(e.target.value)}>
                            <option value="">All Types</option>
                            <option value="1BHK">1 BHK</option>
                            <option value="2BHK">2 BHK</option>
                            <option value="3BHK">3 BHK</option>
                            <option value="Villa">Villa</option>
                            <option value="Apartment">Apartment</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Purpose</label>
                        <select value={purpose} onChange={(e) => setPurpose(e.target.value)}>
                            <option value="">Buy & Rent</option>
                            <option value="buy">Buy</option>
                            <option value="rent">Rent</option>
                        </select>
                    </div>
                    
                    <div className="filter-group">
                        <label>Budget Range</label>
                        <select 
                            value={priceBucket}
                            onChange={(e) => setPriceBucket(e.target.value)}
                        >
                            <option value="">Any Budget</option>
                            <option value="500000">₹5L – ₹10L</option>
                            <option value="1000000">₹10L – ₹25L</option>
                            <option value="2500000">₹25L – ₹50L</option>
                            <option value="5000000">₹50L – ₹1Cr</option>
                            <option value="10000000">₹1Cr+</option>
                        </select>
                    </div>
                    
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                        Apply Filters
                    </button>
                    <button 
                        type="button" 
                        onClick={() => {
                            setCity(''); setType(''); setPurpose(''); setPriceBucket('');
                            setTimeout(fetchProperties, 0);
                        }} 
                        className="btn btn-outline" 
                        style={{ width: '100%', marginTop: '0.5rem' }}>
                        Clear Filters
                    </button>
                </form>
            </aside>

            <main className="listings-content">
                <h2 style={{ marginBottom: '2rem' }}>Property Listings ({properties.length})</h2>
                
                {loading ? (
                    <div className="spinner-container"><div className="spinner"></div></div>
                ) : properties.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--surface)', borderRadius: 'var(--radius)' }}>
                        <h3>No properties found mathing your criteria.</h3>
                        <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>Try adjusting your filters.</p>
                    </div>
                ) : (
                    <div className="properties-grid" style={{ padding: 0 }}>
                        {properties.map(property => (
                            <Link to={`/property/${property._id}`} className="property-card" key={property._id}>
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
                                    <div className="property-footer" style={{ fontSize: '0.875rem', color: 'var(--text-light)' }}>
                                        Added on {new Date(property.createdAt).toLocaleDateString()}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Listings;
