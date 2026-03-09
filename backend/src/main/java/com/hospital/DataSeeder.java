package com.hospital;

import com.hospital.model.Department;
import com.hospital.model.Doctor;
import com.hospital.repository.DepartmentRepository;
import com.hospital.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    @Override
    public void run(String... args) {
        if (departmentRepository.count() == 0) {
            // Create departments
            Department cardiology = departmentRepository
                    .save(new Department("Cardiology", "Heart and cardiovascular system care"));
            Department neurology = departmentRepository
                    .save(new Department("Neurology", "Brain and nervous system disorders"));
            Department orthopedics = departmentRepository
                    .save(new Department("Orthopedics", "Bone, joint, and muscle care"));
            Department pediatrics = departmentRepository
                    .save(new Department("Pediatrics", "Medical care for infants, children, and adolescents"));
            Department dermatology = departmentRepository
                    .save(new Department("Dermatology", "Skin, hair, and nail conditions"));
            Department ophthalmology = departmentRepository
                    .save(new Department("Ophthalmology", "Eye care and vision services"));

            // Create doctors
            doctorRepository.save(createDoctor("Dr. Rajesh Kumar", "Interventional Cardiologist", "9876543210",
                    "rajesh.kumar@hospital.com", cardiology));
            doctorRepository.save(createDoctor("Dr. Priya Sharma", "Cardiac Surgeon", "9876543211",
                    "priya.sharma@hospital.com", cardiology));
            doctorRepository.save(
                    createDoctor("Dr. Amit Patel", "Neurologist", "9876543212", "amit.patel@hospital.com", neurology));
            doctorRepository.save(createDoctor("Dr. Sneha Reddy", "Neurosurgeon", "9876543213",
                    "sneha.reddy@hospital.com", neurology));
            doctorRepository.save(createDoctor("Dr. Vikram Singh", "Orthopedic Surgeon", "9876543214",
                    "vikram.singh@hospital.com", orthopedics));
            doctorRepository.save(createDoctor("Dr. Ananya Gupta", "Sports Medicine Specialist", "9876543215",
                    "ananya.gupta@hospital.com", orthopedics));
            doctorRepository.save(createDoctor("Dr. Suresh Nair", "Pediatrician", "9876543216",
                    "suresh.nair@hospital.com", pediatrics));
            doctorRepository.save(createDoctor("Dr. Meera Iyer", "Pediatric Surgeon", "9876543217",
                    "meera.iyer@hospital.com", pediatrics));
            doctorRepository.save(createDoctor("Dr. Kavita Desai", "Dermatologist", "9876543218",
                    "kavita.desai@hospital.com", dermatology));
            doctorRepository.save(createDoctor("Dr. Arjun Menon", "Ophthalmologist", "9876543219",
                    "arjun.menon@hospital.com", ophthalmology));

            System.out.println("✅ Sample data seeded successfully!");
        }
    }

    private Doctor createDoctor(String name, String specialization, String phone, String email, Department department) {
        return new Doctor(name, specialization, phone, email, department);
    }
}
