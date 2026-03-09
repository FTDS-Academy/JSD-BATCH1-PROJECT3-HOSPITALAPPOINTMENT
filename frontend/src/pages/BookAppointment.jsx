import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { getDoctors, getDepartments, bookAppointment } from '../services/api';

function BookAppointment() {
    const [doctors, setDoctors] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        patientName: '',
        patientAge: '',
        patientGender: '',
        patientPhone: '',
        patientEmail: '',
        doctorId: searchParams.get('doctor') || '',
        date: '',
        time: '',
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [docRes, deptRes] = await Promise.all([getDoctors(), getDepartments()]);
                setDoctors(docRes.data);
                setDepartments(deptRes.data);
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            await bookAppointment({
                ...form,
                patientAge: parseInt(form.patientAge),
                doctorId: parseInt(form.doctorId),
            });
            setSuccess(true);
            setForm({
                patientName: '',
                patientAge: '',
                patientGender: '',
                patientPhone: '',
                patientEmail: '',
                doctorId: '',
                date: '',
                time: '',
            });
        } catch (err) {
            setError(err.response?.data || 'Failed to book appointment. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    // Get tomorrow's date as minimum selectable date
    const getTomorrowDate = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return tomorrow.toISOString().split('T')[0];
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (success) {
        return (
            <div className="success-page">
                <div className="success-card">
                    <div className="success-icon">✅</div>
                    <h2>Appointment Booked Successfully!</h2>
                    <p>Your appointment has been scheduled. You will receive a confirmation shortly.</p>
                    <div className="success-actions">
                        <button onClick={() => navigate('/my-appointments')} className="btn btn-primary">
                            View My Appointments
                        </button>
                        <button onClick={() => setSuccess(false)} className="btn btn-outline">
                            Book Another
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="book-appointment-page">
            <section className="page-header">
                <h1>Book an <span className="gradient-text">Appointment</span></h1>
                <p>Fill in the details below to schedule your visit</p>
            </section>

            <section className="section">
                <div className="booking-container">
                    <form onSubmit={handleSubmit} className="booking-form">
                        {error && <div className="error-alert">{error}</div>}

                        <div className="form-section">
                            <h3>👤 Patient Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="patientName">Full Name *</label>
                                    <input
                                        type="text"
                                        id="patientName"
                                        name="patientName"
                                        value={form.patientName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="patientEmail">Email Address *</label>
                                    <input
                                        type="email"
                                        id="patientEmail"
                                        name="patientEmail"
                                        value={form.patientEmail}
                                        onChange={handleChange}
                                        placeholder="your@email.com"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="patientAge">Age *</label>
                                    <input
                                        type="number"
                                        id="patientAge"
                                        name="patientAge"
                                        value={form.patientAge}
                                        onChange={handleChange}
                                        placeholder="Age"
                                        min="1"
                                        max="120"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="patientGender">Gender *</label>
                                    <select
                                        id="patientGender"
                                        name="patientGender"
                                        value={form.patientGender}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="patientPhone">Phone Number *</label>
                                    <input
                                        type="tel"
                                        id="patientPhone"
                                        name="patientPhone"
                                        value={form.patientPhone}
                                        onChange={handleChange}
                                        placeholder="Phone number"
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>👨‍⚕️ Appointment Details</h3>
                            <div className="form-grid">
                                <div className="form-group form-group-full">
                                    <label htmlFor="doctorId">Select Doctor *</label>
                                    <select
                                        id="doctorId"
                                        name="doctorId"
                                        value={form.doctorId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose a doctor</option>
                                        {departments.map((dept) => (
                                            <optgroup key={dept.id} label={dept.name}>
                                                {doctors
                                                    .filter((d) => d.department?.id === dept.id)
                                                    .map((doc) => (
                                                        <option key={doc.id} value={doc.id}>
                                                            {doc.name} — {doc.specialization}
                                                        </option>
                                                    ))}
                                            </optgroup>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="date">Preferred Date *</label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        value={form.date}
                                        onChange={handleChange}
                                        min={getTomorrowDate()}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="time">Preferred Time *</label>
                                    <select
                                        id="time"
                                        name="time"
                                        value={form.time}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Time</option>
                                        <option value="09:00 AM">09:00 AM</option>
                                        <option value="09:30 AM">09:30 AM</option>
                                        <option value="10:00 AM">10:00 AM</option>
                                        <option value="10:30 AM">10:30 AM</option>
                                        <option value="11:00 AM">11:00 AM</option>
                                        <option value="11:30 AM">11:30 AM</option>
                                        <option value="12:00 PM">12:00 PM</option>
                                        <option value="02:00 PM">02:00 PM</option>
                                        <option value="02:30 PM">02:30 PM</option>
                                        <option value="03:00 PM">03:00 PM</option>
                                        <option value="03:30 PM">03:30 PM</option>
                                        <option value="04:00 PM">04:00 PM</option>
                                        <option value="04:30 PM">04:30 PM</option>
                                        <option value="05:00 PM">05:00 PM</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-lg btn-block"
                            disabled={submitting}
                        >
                            {submitting ? 'Booking...' : '📅 Confirm Appointment'}
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default BookAppointment;
