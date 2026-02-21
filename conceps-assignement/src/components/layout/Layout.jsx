import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const PAGE_TITLES = {
  '/dashboard': 'Dashboard',
  '/orders': 'Orders',
  '/products': 'Products',
  '/list': 'Employees',
  '/registration': 'Registration',
};

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const pageTitle = PAGE_TITLES[location.pathname]
    || (location.pathname.startsWith('/products/') ? 'Product Detail' : '');

  const shellClass = [
    'app-shell',
    collapsed ? 'sidebar-collapsed' : '',
    mobileOpen ? 'mobile-open' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={shellClass}>
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed(c => !c)}
        mobileOpen={mobileOpen}
        onOverlayClick={() => setMobileOpen(false)}
      />

      <div className="app-main">
        <Topbar
          onMenuClick={() => {
            if (window.innerWidth <= 768) setMobileOpen(o => !o);
            else setCollapsed(c => !c);
          }}
          pageTitle={pageTitle}
        />
        <div className="page-content animate-fadein">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
