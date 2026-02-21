import { Menu, Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Avatar from '../common/Avatar';

export default function Topbar({ onMenuClick, pageTitle }) {
  const { theme, toggleTheme } = useTheme();
  const { user }               = useAuth();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="topbar-hamburger"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>
        {pageTitle && (
          <span className="topbar-page-title">{pageTitle}</span>
        )}
      </div>

      <div className="topbar-right">
        <button
          className="topbar-icon-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`${theme === 'light' ? 'Dark' : 'Light'} mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        <div className="topbar-divider" />

        <div className="topbar-user">
          <Avatar name={user?.name} size="sm" />
          <div>
            <div className="topbar-user-name">{user?.name || 'User'}</div>
            <div className="topbar-user-role">{user?.role || 'Admin'}</div>
          </div>
        </div>
      </div>
    </header>
  );
}
