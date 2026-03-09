import { useState } from 'react';
import { getAppointmentsByEmail, cancelAppointment } from '../services/api';

function MyAppointments() {
    const [email, setEmail] = useState('');
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [cancelling, setCancelling] = useState(null);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setLoading(true);
        setSearched(true);
        try {
            const res = await getAppointmentsByEmail(email.trim());
            setAppointments(res.data);
        } catch (error) {
            console.error('Error fetching appointments:', error);
            setAppointments([]);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
        setCancelling(id);
        try {
            await cancelAppointment(id);
            // Refresh assignments
            const res = await getAppointmentsByEmail(email.trim());
            setAppointments(res.data);
        } catch (error) {
            console.error('Error cancelling appointment:', error);
        } finally {
            setCancelling(null);
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'PENDING': return 'status-pending';
            case 'CONFIRMED': return 'status-confirmed';
            case 'CANCELLED': return 'status-cancelled';
            default: return '';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'PENDING': return '⏳';
            case 'CONFIRMED': return '✅';
            case 'CANCELLED': return '❌';
            default: return '📋';
        }
    };

    return (
        <div className="my-appointments-page">
            <section className="page-header">
                <h1>My <span className="gradient-text">Appointments</span></h1>
                <p>Look up your appointments using your email address</p>
            </section>

            <section className="section">
                <div className="search-container">
                    <form onSubmit={handleSearch} className="search-form">
                        <div className="search-input-group">
                            <span className="search-icon">🔍</span>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                                required
                            />
                            <button type="submit" className="btn btn-primary" disabled={loading}>
                                {loading ? 'Searching...' : 'Search'}
                            </button>
                        </div>
                    </form>
                </div>

                {loading && (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Fetching your appointments...</p>
                    </div>
                )}

                {!loading && searched && appointments.length === 0 && (
                    <div className="empty-state">
                        <span className="empty-icon">📋</span>
                        <h3>No appointments found</h3>
                        <p>No appointments were found for this email address.</p>
                    </div>
                )}

                {!loading && appointments.length > 0 && (
                    <div className="appointments-list">
                        <h3 className="results-title">
                            Found {appointments.length} appointment{appointments.length > 1 ? 's' : ''}
                        </h3>
                        {appointments.map((apt) => (
                            <div key={apt.id} className={`appointment-card ${getStatusClass(apt.status)}`}>
                                <div className="appointment-header">
                                    <div className="appointment-id">#{apt.id}</div>
                                    <span className={`status-badge ${getStatusClass(apt.status)}`}>
                                        {getStatusIcon(apt.status)} {apt.status}
                                    </span>
                                </div>
                                <div className="appointment-body">
                                    <div className="appointment-detail">
                                        <span className="detail-label">👨‍⚕️ Doctor</span>
                                        <span className="detail-value">{apt.doctor?.name}</span>
                                    </div>
                                    <div className="appointment-detail">
                                        <span className="detail-label">🏥 Department</span>
                                        <span className="detail-value">{apt.doctor?.department?.name}</span>
                                    </div>
                                    <div className="appointment-detail">
                                        <span className="detail-label">📅 Date</span>
                                        <span className="detail-value">{apt.date}</span>
                                    </div>
                                    <div className="appointment-detail">
                                        <span className="detail-label">🕐 Time</span>
                                        <span className="detail-value">{apt.time}</span>
                                    </div>
                                </div>
                                {apt.status !== 'CANCELLED' && (
                                    <div className="appointment-footer">
                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleCancel(apt.id)}
                                            disabled={cancelling === apt.id}
                                        >
                                            {cancelling === apt.id ? 'Cancelling...' : '❌ Cancel Appointment'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default MyAppointments;
