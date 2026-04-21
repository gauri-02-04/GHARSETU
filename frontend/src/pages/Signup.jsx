import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Signup = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('buyer');
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleNameChange = (e) => {
        const value = e.target.value;
        if (/^[A-Za-z\s]*$/.test(value)) {
            setName(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        const trimmedName = name.trim();
        if (!trimmedName || trimmedName.length < 3) {
            setError('Full name must be at least 3 characters long.');
            return;
        }

        // Restrict to proper full names (at least First + Last name)
        const nameParts = trimmedName.toLowerCase().split(/\s+/);
        if (nameParts.length < 2) {
            setError('Please enter your proper full name (First and Last name).');
            return;
        }

        // Block common gibberish or test entries
        const blockedNames = ['xyz', 'abc', 'test', 'dummy', 'user', 'admin', 'qwe', 'asd'];
        if (nameParts.some(part => blockedNames.includes(part))) {
            setError('Please enter a valid, real human name.');
            return;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid Gmail address (example@gmail.com).');
            return;
        }
        
        if (password.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }

        if (!/\d/.test(password) || !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            setError('Password must contain at least one number and one special character.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        const res = await register(name, email, password, role);
        if (res.success) {
            navigate('/');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <h2 className="auth-title">Create an Account</h2>
                {error && <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={handleNameChange}
                            required
                            minLength="3"
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength="6"
                            placeholder="Min 6 chars, 1 number, 1 special char"
                        />
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            onPaste={(e) => {
                                e.preventDefault();
                            }}
                            required
                            placeholder="Confirm your password"
                        />
                    </div>
                    <div className="form-group">
                        <label>Account Type</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="buyer">Buyer (Looking to buy/rent)</option>
                            <option value="owner">Owner / Builder (Looking to list)</option>
                        </select>
                    </div>
                    <button type="submit" className="btn btn-primary auth-btn">Sign Up</button>
                    <div className="auth-link">
                        Already have an account? <Link to="/login">Login here</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
