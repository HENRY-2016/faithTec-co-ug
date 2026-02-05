import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {navLinks} from './NavigationLinks';
import useCustomToast from '../hooks/useToast';
import { LogoIcon } from '../assets';

const SideBar = ({ collapsed }) => {
    const location = useLocation();
    const showToast = useCustomToast();
    const [userRole, setUserRole] = useState("");

    useEffect(() => {
        const userString = sessionStorage.getItem("UserDetails");
        if (!userString) {
            showToast("Error", "No User Role Found", "error");
            return;
        }

        try {
            const user = JSON.parse(userString);
            if (user) {
                setUserRole(user.userRole || "");
            } else {
                showToast("Error", "User role not found in user details", "error");
            }
        } catch (error) {
            showToast("Error", "Failed to parse user details", "error");
        }
    }, [showToast]);

    const isActive = (path) => {
        return location.pathname === path ? 'active' : '';
    };

    const renderNavigationLinks = () => {

        return (
            <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
                <div className="sidebar-header">
                    {!collapsed && (
                        <>
                            <div>
                                <img src={LogoIcon} className="company-logo" alt="Prime Group Logo" />
                            </div>
                        </>
                    )}
                    {collapsed && (
                        <div className="collapsed-logo">
                            <img src={LogoIcon} className="company-logo-small" alt="Logo" />
                        </div>
                    )}
                </div>
                <div className="sidebar-menu">
                    {navLinks.map((item, index) => (
                        <Link 
                            key={index}
                            to={item.path} 
                            className={`menu-item ${isActive(item.path)}`}
                            aria-current={isActive(item.path) ? 'page' : undefined}
                            title={collapsed ? item.name : ""}
                        >
                            {item.icon} 
                            {!collapsed && <span>{item.name}</span>}
                        </Link>
                    ))}
                </div>
            </div>
        );
    };

    return renderNavigationLinks();
};

export default SideBar;