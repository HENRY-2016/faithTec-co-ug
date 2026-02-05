import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faSignOutAlt, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';
import useCustomToast from '../hooks/useToast';
import { useNavigate } from 'react-router-dom';

const TopBar = ({ onToggleSidebar, isSidebarCollapsed }) => {
    const showToast = useCustomToast();
    const [userName, setUserName] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const userString = sessionStorage.getItem("UserDetails");
        if (!userString) {
            showToast("Error", "No User Role Found", "error");
            return;
        }
        
        try {
            const user = JSON.parse(userString);
            if (user) {
                setUserName(user.userName || "");
            } else {
                showToast("Error", "User role not found in user details", "error");
            }
        } catch (error) {
            showToast("Error", "Failed to parse user details", "error");
        }
    }, [showToast]);

    const handleLogOut = () => {
        sessionStorage.removeItem("UserDetails");
        showToast("User Log Out", "You have logged out successfully", "info");
        setTimeout(() => {navigate("/")}, 2000);
    }

    return (
        <div className="header">
            <div className="header-left">
                <button className="sidebar-toggle" onClick={onToggleSidebar}>
                    <FontAwesomeIcon icon={isSidebarCollapsed ? faBars : faTimes} />
                </button>
                <div className="user-profile">
                    <div className="user-avatar">AD</div>
                    <div className="welcome-text">
                        <h3>Welcome, {userName}</h3>
                        <p>Admin</p>
                    </div>
                </div>
            </div>
            <div className="header-actions">
                <button><FontAwesomeIcon icon={faBell} /> Notifications</button>
                <button onClick={handleLogOut}><FontAwesomeIcon icon={faSignOutAlt} /> Logout</button>
            </div>
        </div>
    );
};

export default TopBar;