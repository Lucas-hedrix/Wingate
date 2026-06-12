import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const DashboardLayout = ({ links, userRole, userName, pageTitle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', position: 'relative' }}>
      {/* Mobile Overlay */}
      <div 
        className={`sidebar-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <Sidebar 
        links={links} 
        userRole={userRole} 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />
      
      <div className="dashboard-main" style={{ flex: 1, marginLeft: '280px', display: 'flex', flexDirection: 'column', transition: 'margin 0.3s' }}>
        <Header 
          userName={userName} 
          title={pageTitle} 
          onMenuClick={() => setIsMobileMenuOpen(true)} 
        />
        
        <main className="dashboard-content" style={{ padding: '40px', flex: 1, overflowY: 'auto' }}>
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
