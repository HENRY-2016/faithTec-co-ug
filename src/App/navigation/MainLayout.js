import React, { useState } from 'react';
import SideBar from './SideBar';
import TopBar from './TopBar';
import './Navigation.css';

const MainLayout = ({ children }) => {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(!isSidebarCollapsed);
    };

    return (
        <div className="container">
            <SideBar collapsed={isSidebarCollapsed} />
            <div className={`main-content ${isSidebarCollapsed ? 'collapsed' : ''}`}>
                <TopBar 
                    onToggleSidebar={toggleSidebar} 
                    isSidebarCollapsed={isSidebarCollapsed} 
                />
                {children}
            </div>
        </div>
    );
};

export default MainLayout;