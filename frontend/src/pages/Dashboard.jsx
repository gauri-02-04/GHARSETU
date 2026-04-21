import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!user) return;
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                if (user.role === 'admin') {
                    const { data } = await axios.get('http://localhost:5000/api/admin/properties/pending', config);
                    setProperties(data);
                } else if (user.role === 'owner') {
                    const { data } = await axios.get('http://localhost:5000/api/properties/my-properties', config);
                    setProperties(data);
                }
            } catch (error) {
                console.error("Failed to fetch dashboard data");
            }
            setLoading(false);
        };
        fetchDashboardData();
    }, [user]);

    const handleAction = async (id, action) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/admin/properties/${action}/${id}`, {}, config);
            setProperties(properties.filter(p => p._id !== id));
        } catch (error) {
            alert('Failed to update status');
        }
    };

    if (!user) return <div style={{ padding: '3rem', textAlign: 'center' }}>Please log in to view Dashboard.</div>;
    if (loading) return <div className="spinner-container"><div className="spinner"></div></div>;

    const renderBuyerDashboard = () => (
        <div>
            <h3>Your Saved Properties</h3>
            <p>You have not saved any properties yet. Browse properties and save them to view them here.</p>
            <Link to="/listings" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>Browse Properties</Link>
        </div>
    );

    const renderOwnerDashboard = () => (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3>Your Listings</h3>
                <Link to="/add-property" className="btn btn-primary">Add New Property</Link>
            </div>
            {properties.length === 0 ? <p>You have not listed any properties yet.</p> : (
                <div className="properties-grid" style={{ padding: 0 }}>
                    {properties.map(p => (
                        <div key={p._id} className="property-card" style={{ boxShadow: 'var(--shadow-sm)' }}>
                            <div className="property-img-container">
                                <span className="badge-type" style={{ backgroundColor: p.status === 'approved' ? 'var(--secondary)' : p.status === 'pending' ? 'orange' : 'red' }}>
                                    {p.status.toUpperCase()}
                                </span>
                                <img src={p.image} className="property-img" alt={p.title} />
                            </div>
                            <div className="property-info" style={{ padding: '1rem' }}>
                                <h4>{p.title}</h4>
                                <div style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>₹{(p.price/100000).toFixed(2)} Lacs · {p.purpose.toUpperCase()}</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    const renderAdminDashboard = () => (
        <div>
            <h3>Pending Approvals ({properties.length})</h3>
            {properties.length === 0 ? <p>No properties waiting for approval right now.</p> : (
                <div className="properties-grid" style={{ padding: 0, marginTop: '1rem' }}>
                    {properties.map(p => (
                        <div key={p._id} className="property-card" style={{ boxShadow: 'var(--shadow-sm)' }}>
                            <div className="property-img-container">
                                <img src={p.image} className="property-img" alt={p.title} />
                            </div>
                            <div className="property-info" style={{ padding: '1rem' }}>
                                <h4>{p.title}</h4>
                                <p style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>Owner: {p.owner?.name} ({p.owner?.email})</p>
                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                                    <button onClick={() => handleAction(p._id, 'approve')} className="btn btn-primary" style={{ flex: 1, backgroundColor: 'var(--secondary)' }}>Approve</button>
                                    <button onClick={() => handleAction(p._id, 'reject')} className="btn btn-outline" style={{ flex: 1, color: 'red', borderColor: 'red' }}>Reject</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
            <h1 style={{ marginBottom: '2rem' }}>Dashboard ({user.role.toUpperCase()})</h1>
            
            <div style={{ background: 'var(--surface)', padding: '2rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
                {user.role === 'buyer' && renderBuyerDashboard()}
                {user.role === 'owner' && renderOwnerDashboard()}
                {user.role === 'admin' && renderAdminDashboard()}
            </div>
        </div>
    );
};

export default Dashboard;
