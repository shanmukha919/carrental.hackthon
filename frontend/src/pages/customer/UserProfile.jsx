import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

const UserProfile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState({
        name: '',
        email: '',
        licenseUrl: '',
        avatarUrl: ''
    });
    const [previewUrl, setPreviewUrl] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) {
            setUser(storedUser);
            if (storedUser.licenseUrl) {
                setPreviewUrl(storedUser.licenseUrl);
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 500000) { // 500KB limit
                alert("File is too large! Please upload separate image smaller than 500KB.");
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                setPreviewUrl(reader.result);
                setUser((prev) => ({ ...prev, licenseUrl: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 500000) {
                alert("Image too large (max 500KB)");
                return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setUser((prev) => ({ ...prev, avatarUrl: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        // Update user in localStorage
        const storedUser = JSON.parse(localStorage.getItem('user'));
        const updatedUser = { ...storedUser, ...user };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setMessage('Profile updated successfully!');

        // Dispatch event for Navbar update if needed
        window.dispatchEvent(new Event('storage'));

        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <div className="user-profile-container fade-in">
            <div className="profile-card">
                <div className="profile-header">
                    <div className="profile-avatar-container">
                        <div className="profile-avatar" onClick={() => document.getElementById('avatar-upload').click()}>
                            {user.avatarUrl ? (
                                <img src={user.avatarUrl} alt="Profile" />
                            ) : (
                                user.name ? user.name.charAt(0).toUpperCase() : 'U'
                            )}
                            <div className="avatar-overlay">
                                <span>📷</span>
                            </div>
                        </div>
                        <input
                            type="file"
                            id="avatar-upload"
                            accept="image/*"
                            style={{ display: 'none' }}
                            onChange={handleAvatarChange}
                        />
                    </div>
                    <h2>{user.name || 'User Profile'}</h2>
                    <p className="profile-email-sub">{user.email}</p>
                </div>

                <div className="profile-details-grid">
                    <div className="detail-item">
                        <span className="detail-icon">👤</span>
                        <div className="detail-text" style={{ flex: 1 }}>
                            <label>Full Name</label>
                            <input
                                type="text"
                                className="profile-edit-input"
                                value={user.name}
                                onChange={(e) => setUser(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="Enter your full name"
                            />
                        </div>
                    </div>

                    <div className="detail-item">
                        <span className="detail-icon">✉️</span>
                        <div className="detail-text">
                            <label>Email Address</label>
                            <p>{user.email}</p>
                        </div>
                    </div>
                </div>

                <div className="profile-field license-section">
                    <label>Driving License</label>
                    <div className="license-upload-area">
                        {previewUrl ? (
                            <div className="license-preview">
                                <img src={previewUrl} alt="Driving License" />
                                <button className="btn-remove" onClick={() => { setPreviewUrl(''); setUser({ ...user, licenseUrl: '' }) }}>Remove</button>
                            </div>
                        ) : (
                            <div className="upload-placeholder">
                                <span style={{ fontSize: '3rem' }}>🪪</span>
                                <p>Upload your Driving License</p>
                                <input type="file" accept="image/*" onChange={handleFileChange} />
                            </div>
                        )}
                    </div>
                    {/* Add fallback instructions if needed */}
                    <p className="text-muted small">Required for booking. Max size 500KB.</p>
                </div>

                {message && <div className="success-message">{message}</div>}

                <button className="btn btn-primary save-profile-btn" onClick={handleSave}>Save Profile</button>
            </div>
        </div>
    );
};

export default UserProfile;
