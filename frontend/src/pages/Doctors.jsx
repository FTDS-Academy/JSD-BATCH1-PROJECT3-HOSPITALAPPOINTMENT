import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getDoctors, getDepartments, getDoctorsByDepartment } from '../services/api';

function Doctors() {
    const [doctors, setDoctors] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [selectedDept, setSelectedDept] = useState('all');
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const res = await getDepartments();
                setDepartments(res.data);
            } catch (error) {
                console.error('Error fetching departments:', error);
            }
        };
        fetchDepartments();
    }, []);

    useEffect(() => {
        const deptParam = searchParams.get('dept');
        if (deptParam) {
            setSelectedDept(deptParam);
        }
    }, [searchParams]);

    useEffect(() => {
        const fetchDoctors = async () => {
            setLoading(true);
            try {
                let res;
                if (selectedDept === 'all') {
                    res = await getDoctors();
                } else {
                    res = await getDoctorsByDepartment(selectedDept);
                }
                setDoctors(res.data);
            } catch (error) {
                console.error('Error fetching doctors:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, [selectedDept]);

    return (
        <div className="doctors-page">
            <section className="page-header">
                <h1>Our <span className="gradient-text">Doctors</span></h1>
                <p>Find the right specialist for your needs</p>
            </section>

            <section className="section">
                <div className="filter-bar">
                    <button
                        className={`filter-btn ${selectedDept === 'all' ? 'active' : ''}`}
                        onClick={() => setSelectedDept('all')}
                    >
                        All
                    </button>
                    {departments.map((dept) => (
                        <button
                            key={dept.id}
                            className={`filter-btn ${selectedDept === String(dept.id) ? 'active' : ''}`}
                            onClick={() => setSelectedDept(String(dept.id))}
                        >
                            {dept.name}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading doctors...</p>
                    </div>
                ) : doctors.length === 0 ? (
                    <div className="empty-state">
                        <span className="empty-icon">👨‍⚕️</span>
                        <h3>No doctors found</h3>
                        <p>Try selecting a different department</p>
                    </div>
                ) : (
                    <div className="doctors-grid-full">
                        {doctors.map((doctor) => (
                            <div key={doctor.id} className="doctor-card-full">
                                <div className="doctor-card-header">
                                    <div className="doctor-avatar-lg">
                                        {doctor.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                                    </div>
                                    <div className="doctor-info">
                                        <h3>{doctor.name}</h3>
                                        <p className="doctor-spec">{doctor.specialization}</p>
                                        <span className="dept-badge">{doctor.department?.name}</span>
                                    </div>
                                </div>
                                <div className="doctor-card-body">
                                    <div className="doctor-detail">
                                        <span>📧</span>
                                        <span>{doctor.email}</span>
                                    </div>
                                    <div className="doctor-detail">
                                        <span>📞</span>
                                        <span>{doctor.phone}</span>
                                    </div>
                                </div>
                                <div className="doctor-card-footer">
                                    <Link
                                        to={`/book-appointment?doctor=${doctor.id}`}
                                        className="btn btn-primary btn-block"
                                    >
                                        📅 Book Appointment
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Doctors;
