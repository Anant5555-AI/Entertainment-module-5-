import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Clapperboard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import './Auth.css';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAppContext();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }
        login(email, password);
        navigate('/');
    };

    return (
        <div className="auth-page">
            <div className="auth-logo">
                <Clapperboard color="#fc4747" size={48} />
            </div>
            <div className="auth-card">
                <h1 className="heading-l mb-4">Login</h1>
                {error && <p className="error-message body-s" style={{ color: 'var(--color-red)', marginBottom: '1rem' }}>{error}</p>}
                <form className="auth-form" onSubmit={handleLogin}>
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
                    <button className="btn-primary body-m">Login to your account</button>
                </form>
                <p className="body-m text-center mt-4">
                    Don't have an account? <Link to="/signup" className="auth-link">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
