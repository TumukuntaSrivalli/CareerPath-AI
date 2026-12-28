import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FileSearch,
  FileEdit,
  Briefcase,
  Compass,
  Layers,
  Map,
  ChevronDown,
  User as UserIcon,
  History as HistoryIcon,
  Settings as SettingsIcon,
  LogOut,
  Menu,
  X,
  Sparkles
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../context/AuthContext';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  // Dropdown states
  const [careerToolsOpen, setCareerToolsOpen] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Mobile sub-menus
  const [mobileToolsOpen, setMobileToolsOpen] = useState(true);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(true);

  // Refs for outside-click closing
  const careerToolsRef = useRef<HTMLDivElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (careerToolsRef.current && !careerToolsRef.current.contains(target)) {
        setCareerToolsOpen(false);
      }
      if (exploreRef.current && !exploreRef.current.contains(target)) {
        setExploreOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setUserDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCareerToolsOpen(false);
        setExploreOpen(false);
        setUserDropdownOpen(false);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setCareerToolsOpen(false);
    setExploreOpen(false);
    setUserDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    setUserDropdownOpen(false);
    navigate('/login', { replace: true });
  };

  // Active state helpers
  const isResumeActive = ['/analyze', '/editor', '/history'].includes(location.pathname);
  const isCareersActive =
    location.pathname.startsWith('/careers') ||
    ['/skills', '/roadmap', '/portfolio'].includes(location.pathname);

  // Dropdown items definition (clear, plain-English grouping)
  const resumeMenuItems = [
    {
      title: 'Analyze Resume',
      desc: 'Upload resume & get 100-point rubric breakdown',
      path: '/analyze',
      icon: <FileSearch size={18} />
    },
    {
      title: 'Resume Editor & PDF',
      desc: 'Rewrite bullets & export formatted PDF resumes',
      path: '/editor',
      icon: <FileEdit size={18} />
    },
    {
      title: 'Analysis History',
      desc: 'View your past resume scans & reports',
      path: '/history',
      icon: <HistoryIcon size={18} />
    }
  ];

  const careersMenuItems = [
    {
      title: '9 Career Paths',
      desc: 'Explore top tech roles & required stacks',
      path: '/careers',
      icon: <Compass size={18} />
    },
    {
      title: 'Skill Tracker',
      desc: 'Track skill gaps & learning progress',
      path: '/skills',
      icon: <Layers size={18} />
    },
    {
      title: 'Learning Roadmap',
      desc: '7-phase step-by-step career curriculum',
      path: '/roadmap',
      icon: <Map size={18} />
    },
    {
      title: 'GitHub Portfolio',
      desc: 'Import repos & showcase proof-of-work',
      path: '/portfolio',
      icon: <Briefcase size={18} />
    }
  ];

  return (
    <>
      <header className={styles.navbar}>
        {/* 1. Brand Logo */}
        <Link to="/" className={styles.brandLink} aria-label="CareerPathAI Home">
          <BrandLogo size={32} />
        </Link>

        {/* 2. Central Navigation Links */}
        <nav className={styles.navLinks} aria-label="Main Navigation">
          {/* Home */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
            }
          >
            Home
          </NavLink>

          {/* Logged-in App Navigation */}
          {isAuthenticated && (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                Dashboard
              </NavLink>

              {/* Resume Dropdown */}
              <div className={styles.navItemWrapper} ref={careerToolsRef}>
                <button
                  type="button"
                  className={`${styles.navDropdownTrigger} ${
                    isResumeActive || careerToolsOpen ? styles.navTriggerActive : ''
                  }`}
                  onClick={() => {
                    setCareerToolsOpen(!careerToolsOpen);
                    setExploreOpen(false);
                  }}
                  aria-expanded={careerToolsOpen}
                  aria-haspopup="true"
                >
                  <span>Resume</span>
                  <span
                    className={`${styles.dropdownChevron} ${
                      careerToolsOpen ? styles.dropdownChevronOpen : ''
                    }`}
                  >
                    <ChevronDown size={14} />
                  </span>
                </button>

                {careerToolsOpen && (
                  <div className={styles.dropdownPopover} role="menu">
                    {resumeMenuItems.map((item) => {
                      const isActive = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`${styles.dropdownItem} ${
                            isActive ? styles.dropdownItemActive : ''
                          }`}
                          role="menuitem"
                          onClick={() => setCareerToolsOpen(false)}
                        >
                          <div className={styles.dropdownIconBox}>{item.icon}</div>
                          <div className={styles.dropdownTextCol}>
                            <span className={styles.dropdownItemTitle}>{item.title}</span>
                            <span className={styles.dropdownItemDesc}>{item.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Careers Dropdown */}
              <div className={styles.navItemWrapper} ref={exploreRef}>
                <button
                  type="button"
                  className={`${styles.navDropdownTrigger} ${
                    isCareersActive || exploreOpen ? styles.navTriggerActive : ''
                  }`}
                  onClick={() => {
                    setExploreOpen(!exploreOpen);
                    setCareerToolsOpen(false);
                  }}
                  aria-expanded={exploreOpen}
                  aria-haspopup="true"
                >
                  <span>Careers</span>
                  <span
                    className={`${styles.dropdownChevron} ${
                      exploreOpen ? styles.dropdownChevronOpen : ''
                    }`}
                  >
                    <ChevronDown size={14} />
                  </span>
                </button>

                {exploreOpen && (
                  <div className={styles.dropdownPopover} role="menu">
                    {careersMenuItems.map((item) => {
                      const isActive =
                        item.path === '/careers'
                          ? location.pathname.startsWith('/careers')
                          : location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          className={`${styles.dropdownItem} ${
                            isActive ? styles.dropdownItemActive : ''
                          }`}
                          role="menuitem"
                          onClick={() => setExploreOpen(false)}
                        >
                          <div className={styles.dropdownIconBox}>{item.icon}</div>
                          <div className={styles.dropdownTextCol}>
                            <span className={styles.dropdownItemTitle}>{item.title}</span>
                            <span className={styles.dropdownItemDesc}>{item.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Mock Interview */}
              <NavLink
                to="/interview"
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                Mock Interview
              </NavLink>
            </>
          )}
        </nav>

        {/* 3. Right Side Actions */}
        <div className={styles.navRight}>
          <ThemeToggle />

          {isAuthenticated && user ? (
            /* Logged In: User Profile Avatar & Dropdown */
            <div className={styles.navItemWrapper} ref={userMenuRef}>
              <button
                type="button"
                className={styles.userTrigger}
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-expanded={userDropdownOpen}
                aria-haspopup="true"
                aria-label="User Account Menu"
              >
                <div className={styles.userAvatar}>
                  {user.full_name ? user.full_name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span>{user.full_name ? user.full_name.split(' ')[0] : 'Profile'}</span>
                {user.is_pro && (
                  <span
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 800,
                      background: 'var(--lime)',
                      color: '#0d1117',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      letterSpacing: '0.04em',
                      lineHeight: 1
                    }}
                  >
                    PRO
                  </span>
                )}
                <span
                  className={`${styles.dropdownChevron} ${
                    userDropdownOpen ? styles.dropdownChevronOpen : ''
                  }`}
                >
                  <ChevronDown size={13} />
                </span>
              </button>

              {userDropdownOpen && (
                <div className={styles.userDropdownPopover} role="menu">
                  <div className={styles.userDropdownHeader}>
                    <div className={styles.userName}>{user.full_name || 'User'}</div>
                    <div className={styles.userEmail}>{user.email}</div>
                  </div>

                  <Link
                    to="/onboarding"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <UserIcon size={15} />
                    <span>Profile</span>
                  </Link>

                  <Link
                    to="/history"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <HistoryIcon size={15} />
                    <span>History</span>
                  </Link>

                  <Link
                    to="/pricing"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <Sparkles size={15} />
                    <span>Plans &amp; Pricing</span>
                  </Link>

                  <Link
                    to="/settings"
                    className={styles.userDropdownLink}
                    role="menuitem"
                    onClick={() => setUserDropdownOpen(false)}
                  >
                    <SettingsIcon size={15} />
                    <span>Settings</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className={styles.signOutBtn}
                    role="menuitem"
                  >
                    <LogOut size={15} />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Logged Out: Single clean Auth CTA (no duplicate buttons or logout) */
            <Link to="/signup" className={styles.getStartedBtn}>
              <Sparkles size={14} />
              <span>Get Started</span>
            </Link>
          )}

          {/* Mobile Menu Hamburger Button */}
          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* 4. Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true">
          <NavLink
            to="/"
            end
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
            }
          >
            Home
          </NavLink>

          {isAuthenticated && (
            <>
              <NavLink
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
                }
              >
                Dashboard
              </NavLink>

              {/* Resume Accordion */}
              <button
                type="button"
                className={styles.mobileSectionHeader}
                onClick={() => setMobileToolsOpen(!mobileToolsOpen)}
                aria-expanded={mobileToolsOpen}
              >
                <span>Resume</span>
                <span
                  className={`${styles.dropdownChevron} ${
                    mobileToolsOpen ? styles.dropdownChevronOpen : ''
                  }`}
                >
                  <ChevronDown size={14} />
                </span>
              </button>
              {mobileToolsOpen && (
                <div className={styles.mobileSubLinks}>
                  {resumeMenuItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={styles.mobileSubLink}
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Careers Accordion */}
              <button
                type="button"
                className={styles.mobileSectionHeader}
                onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
                aria-expanded={mobileExploreOpen}
              >
                <span>Careers</span>
                <span
                  className={`${styles.dropdownChevron} ${
                    mobileExploreOpen ? styles.dropdownChevronOpen : ''
                  }`}
                >
                  <ChevronDown size={14} />
                </span>
              </button>
              {mobileExploreOpen && (
                <div className={styles.mobileSubLinks}>
                  {careersMenuItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileOpen(false)}
                      className={styles.mobileSubLink}
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </Link>
                  ))}
                </div>
              )}

              {/* Mock Interview */}
              <NavLink
                to="/interview"
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
                }
              >
                Mock Interview
              </NavLink>
            </>
          )}

          {/* Mobile Auth Actions */}
          <div className={styles.mobileAuthBlock}>
            {isAuthenticated && user ? (
              <>
                <div style={{ padding: '0 4px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  Signed in as <strong style={{ color: 'var(--text-primary)' }}>{user.full_name}</strong>
                </div>
                <Link
                  to="/onboarding"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  <UserIcon size={16} />
                  <span>Profile</span>
                </Link>
                <Link
                  to="/history"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  <HistoryIcon size={16} />
                  <span>History</span>
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setMobileOpen(false)}
                  className={styles.mobileSubLink}
                >
                  <SettingsIcon size={16} />
                  <span>Settings</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className={styles.signOutBtn}
                  style={{ padding: '10px 12px' }}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', marginTop: '6px' }}>
                <Link
                  to="/signup"
                  onClick={() => setMobileOpen(false)}
                  className={styles.getStartedBtn}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <Sparkles size={14} />
                  <span>Get Started</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
