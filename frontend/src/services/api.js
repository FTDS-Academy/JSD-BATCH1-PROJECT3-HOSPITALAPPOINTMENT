import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Department APIs
export const getDepartments = () => api.get('/departments');

// Doctor APIs
export const getDoctors = () => api.get('/doctors');
export const getDoctorById = (id) => api.get(`/doctors/${id}`);
export const getDoctorsByDepartment = (departmentId) => api.get(`/doctors/department/${departmentId}`);

// Appointment APIs
export const bookAppointment = (data) => api.post('/appointments', data);
export const getAppointmentsByEmail = (email) => api.get(`/appointments/patient/email/${email}`);
export const cancelAppointment = (id) => api.put(`/appointments/${id}/cancel`);

export default api;
