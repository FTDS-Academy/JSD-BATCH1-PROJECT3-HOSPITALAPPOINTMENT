import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';

function Navbar() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { path: '/', label: 'Home', icon: '🏠' },
        { path: '/doctors', label: 'Doctors', icon: '👨‍⚕️' },
        { path: '/book-appointment', label: 'Book Appointment', icon: '📅' },
        { path: '/my-appointments', label: 'My Appointments', icon: '📋' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🏥</span>
                    <span className="logo-text">MediCare</span>
                </Link>

                <button
                    className={`hamburger ${menuOpen ? 'active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
                    {navLinks.map((link) => (
                        <li key={link.path}>
                            <Link
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                <span className="nav-icon">{link.icon}</span>
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
