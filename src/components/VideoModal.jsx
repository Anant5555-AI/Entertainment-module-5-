import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import './VideoModal.css';

const VideoModal = ({ videoKey, onClose }) => {
    const [loading, setLoading] = useState(true);

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!videoKey) return null;

    return (
        <div className="video-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose} aria-label="Close video">
                    <X size={24} color="white" />
                </button>

                <div className="video-wrapper">
                    {loading && <div className="video-loader">Loading Trailer...</div>}
                    <iframe
                        src={`https://www.youtube.com/embed/${videoKey}?autoplay=1&rel=0`}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="video-iframe"
                        onLoad={() => setLoading(false)}
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default VideoModal;
