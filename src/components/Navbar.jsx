import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Film, Tv, Bookmark, User, Clapperboard } from 'lucide-react';
import './Navbar.css';

import { useAppContext } from '../context/AppContext';

const Navbar = () => {
    const { user } = useAppContext();
    return (
        <nav className="navbar">
            <div className="navbar__logo">
                <Clapperboard color="#fc4747" size={32} />
            </div>

            <div className="navbar__links">
                <NavLink to="/" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
                    <LayoutGrid size={24} />
                </NavLink>
                <NavLink to="/movies" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
                    <Film size={24} />
                </NavLink>
                <NavLink to="/tv-series" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
                    <Tv size={24} />
                </NavLink>
                <NavLink to="/bookmarks" className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
                    <Bookmark size={24} />
                </NavLink>
            </div>

            <div className="navbar__profile">
                <NavLink to={user ? "/profile" : "/login"} className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
                    {user && user.avatar ? (
                        <img src={user.avatar} alt="Profile" style={{ width: 24, height: 24, borderRadius: '50%', border: '1px solid white' }} />
                    ) : (
                        <User size={24} />
                    )}
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
