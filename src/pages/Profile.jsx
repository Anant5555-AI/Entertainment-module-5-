import React, { useEffect } from 'react';
import { User, LogOut, Bookmark, Clapperboard, Film, Tv } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import './Profile.css';

const Profile = () => {
    const { movies, user, logout } = useAppContext();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    const movieCount = movies.filter(m => m.isBookmarked && m.category === 'Movie').length;
    const seriesCount = movies.filter(m => m.isBookmarked && m.category === 'TV Series').length;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="page-container container profile-page">
            <h1 className="heading-l section-title">My Profile</h1>

            <div className="profile-grid">
                {/* User Card */}
                <div className="profile-card user-info-card glass">
                    <div className="avatar-wrapper">
                        {user.avatar ? (
                            <img src={user.avatar} alt="User Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                        ) : (
                            <User size={64} className="avatar-icon" />
                        )}
                    </div>
                    <h2 className="heading-m user-name">{user.name || 'User'}</h2>
                    <p className="body-m user-email">{user.email}</p>
                    <button className="logout-btn" onClick={handleLogout}>
                        <LogOut size={20} />
                        <span>Logout</span>
                    </button>
                </div>

                {/* Stats */}
                <div className="profile-stats">
                    <div className="stat-card glass">
                        <div className="stat-icon movie-color">
                            <Film size={32} />
                        </div>
                        <div className="stat-info">
                            <span className="heading-l">{movieCount}</span>
                            <span className="body-m">Movies Bookmarked</span>
                        </div>
                    </div>

                    <div className="stat-card glass">
                        <div className="stat-icon tv-color">
                            <Tv size={32} />
                        </div>
                        <div className="stat-info">
                            <span className="heading-l">{seriesCount}</span>
                            <span className="body-m">Series Bookmarked</span>
                        </div>
                    </div>

                    <div className="stat-card glass">
                        <div className="stat-icon total-color">
                            <Bookmark size={32} />
                        </div>
                        <div className="stat-info">
                            <span className="heading-l">{movieCount + seriesCount}</span>
                            <span className="body-m">Total Collection</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
