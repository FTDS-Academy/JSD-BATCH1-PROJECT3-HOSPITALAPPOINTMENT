package com.hospital.controller;

import com.hospital.model.Appointment;
import com.hospital.model.Doctor;
import com.hospital.model.Patient;
import com.hospital.service.AppointmentService;
import com.hospital.service.DoctorService;
import com.hospital.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @Autowired
    private PatientService patientService;

    @Autowired
    private DoctorService doctorService;

    @GetMapping
    public List<Appointment> getAllAppointments() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getAppointmentById(@PathVariable Long id) {
        return appointmentService.getAppointmentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/patient/{patientId}")
    public List<Appointment> getAppointmentsByPatientId(@PathVariable Long patientId) {
        return appointmentService.getAppointmentsByPatientId(patientId);
    }

    @GetMapping("/patient/email/{email}")
    public List<Appointment> getAppointmentsByEmail(@PathVariable String email) {
        return appointmentService.getAppointmentsByPatientEmail(email);
    }

    @PostMapping
    public ResponseEntity<?> createAppointment(@RequestBody Map<String, Object> request) {
        try {
            // Extract patient info
            String patientName = (String) request.get("patientName");
            int patientAge = (int) request.get("patientAge");
            String patientGender = (String) request.get("patientGender");
            String patientPhone = (String) request.get("patientPhone");
            String patientEmail = (String) request.get("patientEmail");
            Long doctorId = Long.valueOf(request.get("doctorId").toString());
            String date = (String) request.get("date");
            String time = (String) request.get("time");

            // Find or create patient
            Optional<Patient> existingPatient = patientService.getPatientByEmail(patientEmail);
            Patient patient;
            if (existingPatient.isPresent()) {
                patient = existingPatient.get();
            } else {
                patient = new Patient(patientName, patientAge, patientGender, patientPhone, patientEmail);
                patient = patientService.savePatient(patient);
            }

            // Find doctor
            Optional<Doctor> doctor = doctorService.getDoctorById(doctorId);
            if (doctor.isEmpty()) {
                return ResponseEntity.badRequest().body("Doctor not found");
            }

            // Create appointment
            Appointment appointment = new Appointment();
            appointment.setPatient(patient);
            appointment.setDoctor(doctor.get());
            appointment.setDate(date);
            appointment.setTime(time);
            appointment.setStatus(Appointment.AppointmentStatus.PENDING);

            Appointment saved = appointmentService.saveAppointment(appointment);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error creating appointment: " + e.getMessage());
        }
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelAppointment(@PathVariable Long id) {
        try {
            Appointment cancelled = appointmentService.cancelAppointment(id);
            return ResponseEntity.ok(cancelled);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
