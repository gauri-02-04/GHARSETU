import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const areasMap = {
    'Mumbai': ['Andheri', 'Bandra', 'Dadar'],
    'Pune': ['Wakad', 'Hinjewadi', 'Kothrud'],
    'Nagpur': ['Dharampeth', 'Mahal', 'Wardhaman Nagar'],
    'Nashik': ['Panchavati', 'Indira Nagar', 'College Road'],
    'Thane': ['Kopri', 'Naupada', 'Vasant Vihar'],
    'Aurangabad': ['CIDCO', 'Ulkanagari', 'Jalna Road']
};

const AddProperty = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        price: '2500000',
        city: 'Pune',
        area: 'Wakad',
        description: '',
        image: '',
        propertyType: 'Apartment',
        purpose: 'rent',
        phone: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    if (!user) {
        return (
            <div style={{ textAlign: 'center', padding: '5rem' }}>
                <h2>Please Login to Add Property</h2>
                <button className="btn btn-primary" onClick={() => navigate('/login')} style={{ marginTop: '1rem' }}>Go to Login</button>
            </div>
        );
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'city') {
            setFormData({ ...formData, city: value, area: areasMap[value][0] });
        } else if (name === 'phone') {
            if (/^\d{0,10}$/.test(value)) {
                setFormData({ ...formData, phone: value });
            }
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!emailRegex.test(formData.email)) {
            setError('Please enter a valid Gmail address (example@gmail.com).');
            setLoading(false);
            return;
        }

        if (formData.phone.length !== 10) {
            setError('Phone number must be exactly 10 digits.');
            setLoading(false);
            return;
        }

        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`
                }
            };

            const payload = { ...formData, image: formData.image || undefined };
            await axios.post('http://localhost:5000/api/properties', payload, config);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Error adding property');
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '3rem auto', padding: '0 2rem' }}>
            <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Sell / Rent your Property</h2>
            
            <div className="auth-card" style={{ maxWidth: '100%', margin: '0 auto' }}>
                {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center', backgroundColor: '#ffebe9', padding: '0.5rem', borderRadius: '4px' }}>{error}</div>}
                
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Property Title</label>
                        <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Spacious 2BHK in Bandra" />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Budget Range</label>
                            <select name="price" value={formData.price} onChange={handleChange} required>
                                <option value="500000">₹5L – ₹10L</option>
                                <option value="1000000">₹10L – ₹25L</option>
                                <option value="2500000">₹25L – ₹50L</option>
                                <option value="5000000">₹50L – ₹1Cr</option>
                                <option value="10000000">₹1Cr+</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Property Type</label>
                            <select name="propertyType" value={formData.propertyType} onChange={handleChange} required>
                                <option value="1BHK">1 BHK</option>
                                <option value="2BHK">2 BHK</option>
                                <option value="3BHK">3 BHK</option>
                                <option value="Villa">Villa</option>
                                <option value="Apartment">Apartment</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Purpose</label>
                            <select name="purpose" value={formData.purpose} onChange={handleChange} required>
                                <option value="buy">Sell (Buy)</option>
                                <option value="rent">Rent</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>City (Maharashtra only)</label>
                            <select name="city" value={formData.city} onChange={handleChange} required>
                                {Object.keys(areasMap).map(city => (
                                    <option key={city} value={city}>{city}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Area / Locality</label>
                            <select name="area" value={formData.area} onChange={handleChange} required>
                                {areasMap[formData.city].map(area => (
                                    <option key={area} value={area}>{area}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Phone Number (10 Digits)</label>
                            <input type="text" name="phone" value={formData.phone} onChange={handleChange} required placeholder="e.g. 9876543210" />
                        </div>
                        <div className="form-group">
                            <label>Contact Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="contact@example.com" />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} required rows="4" placeholder="Describe your property details..." />
                    </div>

                    <div className="form-group">
                        <label>Image URL (Optional)</label>
                        <input type="text" name="image" value={formData.image} onChange={handleChange} placeholder="https://example.com/image.jpg" />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                        {loading ? 'Adding Property...' : 'List Property'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddProperty;
