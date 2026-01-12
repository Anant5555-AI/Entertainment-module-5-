import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clapperboard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Auth.css';

const Signup = () => {
    const navigate = useNavigate();
    const { signup } = useAppContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [repeatPassword, setRepeatPassword] = useState('');
    const [error, setError] = useState('');

    const handleSignup = (e) => {
        e.preventDefault();
        if (!email || !password || !repeatPassword) {
            setError('Please fill in all fields');
            return;
        }
        if (password !== repeatPassword) {
            setError('Passwords do not match');
            return;
        }
        signup(email, password);
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-logo">
                <Clapperboard color="#fc4747" size={48} />
            </div>
            <div className="auth-card">
                <h1 className="heading-l mb-4">Sign Up</h1>
                {error && <p className="error-message body-s" style={{ color: 'var(--color-red)', marginBottom: '1rem' }}>{error}</p>}
                <form className="auth-form" onSubmit={handleSignup}>
                    <div className="input-group">
                        <input
                            type="email"
                            placeholder="Email address"
                            className="auth-input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <input
                            type="password"
                            placeholder="Password"
                            className="auth-input"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <input
                            type="password"
                            placeholder="Repeat Password"
                            className="auth-input"
                            value={repeatPassword}
                            onChange={(e) => setRepeatPassword(e.target.value)}
                        />
                    </div>
                    <button className="btn-primary body-m">Create an account</button>
                </form>
                <p className="body-m text-center mt-4">
                    Already have an account? <Link to="/login" className="auth-link">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
