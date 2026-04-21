import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const PropertyDetails = () => {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/properties/${id}`);
                setProperty(data);
                setLoading(false);
            } catch (err) {
                setError('Property not found');
                setLoading(false);
            }
        };
        fetchProperty();
    }, [id]);

    if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;
    if (error) return <div style={{ textAlign: 'center', padding: '5rem' }}><h2>{error}</h2><Link to="/listings" className="btn btn-primary">Back to Listings</Link></div>;

    return (
        <div className="property-details-container">
            <Link to="/listings" style={{ display: 'inline-block', marginBottom: '1.5rem', color: 'var(--primary)', fontWeight: 600 }}>&larr; Back to Listings</Link>
            
            <div className="details-card">
                <img src={property.image} alt={property.title} className="details-img" />
                
                <div className="details-content">
                    <div className="details-header">
                        <div>
                            <h1 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>{property.title}</h1>
                            <div style={{ color: 'var(--text-light)', fontSize: '1.125rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                📍 {property.area}, {property.city}
                                {property.isVerified && <span className="badge-verified" style={{position: 'static', marginLeft: '0.5rem'}}>✅ Verified</span>}
                            </div>
                        </div>
                        <div className="details-price">
                            ₹ {(property.price / 100000).toFixed(2)} Lacs
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
                        <span style={{ backgroundColor: '#E5E7EB', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', fontWeight: 600 }}>
                            {property.propertyType}
                        </span>
                        <span style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '0.5rem 1rem', borderRadius: 'var(--radius)', fontWeight: 600 }}>
                            For {property.purpose === 'buy' ? 'Sale' : 'Rent'}
                        </span>
                    </div>

                    <h3 style={{ marginBottom: '1rem' }}>Description</h3>
                    <p className="details-description">
                        {property.description}
                    </p>

                    <div className="details-contact">
                        <h3 style={{ marginBottom: '1rem' }}>Contact Owner</h3>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Name:</strong> {property.owner?.name || 'Owner'}</p>
                        <p style={{ marginBottom: '0.5rem' }}><strong>Email:</strong> {property.owner?.email || 'N/A'}</p>
                        <p style={{ marginBottom: '1.5rem' }}><strong>Phone:</strong> {property.contact}</p>
                        <button className="btn btn-primary" onClick={() => alert('Contact inquiry sent! (Dummy Action)')}>Send Inquiry</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyDetails;
