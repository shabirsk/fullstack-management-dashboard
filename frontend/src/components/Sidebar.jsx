import { NavLink } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlineClipboardList, HiOutlineChartBar, HiX, HiMenu } from 'react-icons/hi';
import { useState } from 'react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { to: '/', label: 'Dashboard', icon: HiOutlineViewGrid },
    { to: '/records', label: 'Records', icon: HiOutlineClipboardList },
    { to: '/analytics', label: 'Analytics', icon: HiOutlineChartBar },
  ];

  return (
    <>
      <button className="sidebar-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <HiX size={24} /> : <HiMenu size={24} />}
      </button>

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <h2>ManagePro</h2>
          <p>Dashboard</p>
        </div>
        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              <link.icon size={20} />
              <span>{link.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p>&copy; 2026 ManagePro</p>
        </div>
      </aside>
      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}
    </>
  );
}
