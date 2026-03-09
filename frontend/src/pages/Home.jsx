import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getDepartments, getDoctors } from '../services/api';

function Home() {
    const [departments, setDepartments] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [deptRes, docRes] = await Promise.all([getDepartments(), getDoctors()]);
                setDepartments(deptRes.data);
                setDoctors(docRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const deptIcons = {
        'Cardiology': '❤️',
        'Neurology': '🧠',
        'Orthopedics': '🦴',
        'Pediatrics': '👶',
        'Dermatology': '🧴',
        'Ophthalmology': '👁️',
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <div className="hero-badge">🏥 Trusted Healthcare Partner</div>
                    <h1>Your Health, <span className="gradient-text">Our Priority</span></h1>
                    <p className="hero-subtitle">
                        Experience world-class medical care with our team of expert doctors.
                        Book your appointment today and take the first step towards better health.
                    </p>
                    <div className="hero-actions">
                        <Link to="/book-appointment" className="btn btn-primary btn-lg">
                            📅 Book Appointment
                        </Link>
                        <Link to="/doctors" className="btn btn-outline btn-lg">
                            👨‍⚕️ Our Doctors
                        </Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <span className="stat-number">{doctors.length}+</span>
                            <span className="stat-label">Expert Doctors</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">{departments.length}</span>
                            <span className="stat-label">Departments</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">24/7</span>
                            <span className="stat-label">Emergency</span>
                        </div>
                        <div className="stat">
                            <span className="stat-number">10K+</span>
                            <span className="stat-label">Happy Patients</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section className="section departments-section">
                <div className="section-header">
                    <h2>Our <span className="gradient-text">Departments</span></h2>
                    <p>Comprehensive medical care across specialized departments</p>
                </div>
                <div className="departments-grid">
                    {departments.map((dept) => (
                        <div key={dept.id} className="department-card">
                            <div className="dept-icon">{deptIcons[dept.name] || '🏥'}</div>
                            <h3>{dept.name}</h3>
                            <p>{dept.description}</p>
                            <Link to={`/doctors?dept=${dept.id}`} className="card-link">
                                View Doctors →
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Doctors Section */}
            <section className="section featured-doctors-section">
                <div className="section-header">
                    <h2>Meet Our <span className="gradient-text">Expert Doctors</span></h2>
                    <p>Qualified professionals dedicated to your wellbeing</p>
                </div>
                <div className="doctors-grid">
                    {doctors.slice(0, 4).map((doctor) => (
                        <div key={doctor.id} className="doctor-card">
                            <div className="doctor-avatar">
                                {doctor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                            </div>
                            <h3>{doctor.name}</h3>
                            <p className="doctor-spec">{doctor.specialization}</p>
                            <p className="doctor-dept">{doctor.department?.name}</p>
                            <Link to={`/book-appointment?doctor=${doctor.id}`} className="btn btn-primary btn-sm">
                                Book Now
                            </Link>
                        </div>
                    ))}
                </div>
                <div className="section-footer">
                    <Link to="/doctors" className="btn btn-outline">View All Doctors →</Link>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="cta-content">
                    <h2>Need a Doctor Appointment?</h2>
                    <p>Book your appointment now and get the best medical care from our experienced professionals.</p>
                    <Link to="/book-appointment" className="btn btn-primary btn-lg">
                        Schedule Now →
                    </Link>
                </div>
            </section>
        </div>
    );
}

export default Home;
