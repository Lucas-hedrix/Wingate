import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

const DashboardLayout = ({ links, userRole, userName, pageTitle }) => {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar links={links} userRole={userRole} />
      
      <div style={{ flex: 1, marginLeft: '280px', display: 'flex', flexDirection: 'column' }}>
        <Header userName={userName} title={pageTitle} />
        
        <main style={{ padding: '40px', flex: 1, overflowY: 'auto' }}>
          <div className="animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
