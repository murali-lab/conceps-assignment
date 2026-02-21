import {
  ChevronLeft, ChevronRight,
  FileText,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingCart,
  Users
} from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const NAV_LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/list', label: 'Employees', icon: Users },
  { to: '/registration', label: 'Registration', icon: FileText },
];

export default function Sidebar({ collapsed, onToggle, mobileOpen, onOverlayClick }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/signin'); };

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={onOverlayClick} />
      )}

      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-brand-logo">CM</div>
          <span className="sidebar-brand-name">Conceps</span>
        </div>

        <nav className="sidebar-nav">
          {NAV_LINKS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `sidebar-nav-link${isActive ? ' active' : ''}`
              }
            >
              <Icon size={18} className="nav-link-icon" />
              <span className="nav-link-text">{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="sidebar-nav-link" onClick={handleLogout}>
            <LogOut size={18} className="nav-link-icon" />
            <span className="nav-link-text">Logout</span>
          </button>
        </div>
      </aside>

      <button
        className="sidebar-toggle-btn"
        onClick={onToggle}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
      </button>
    </>
  );
}
