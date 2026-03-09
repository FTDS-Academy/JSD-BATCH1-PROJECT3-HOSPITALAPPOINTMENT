function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-section">
                        <h3 className="footer-title">
                            <span className="logo-icon">🏥</span> MediCare
                        </h3>
                        <p className="footer-desc">
                            Your trusted partner in health. We provide world-class medical services
                            with compassionate care.
                        </p>
                    </div>

                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="/">Home</a></li>
                            <li><a href="/doctors">Our Doctors</a></li>
                            <li><a href="/book-appointment">Book Appointment</a></li>
                            <li><a href="/my-appointments">My Appointments</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Contact Info</h4>
                        <ul className="footer-links">
                            <li>📍 123 Medical Street, Health City</li>
                            <li>📞 +91 98765 43210</li>
                            <li>✉️ info@medicare.com</li>
                            <li>🕐 Mon - Sat: 8AM - 8PM</li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h4>Emergency</h4>
                        <div className="emergency-box">
                            <span className="emergency-number">🚑 108</span>
                            <p>24/7 Emergency Services</p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2026 MediCare Hospital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
