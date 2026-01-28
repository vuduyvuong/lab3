package com.example.studentmanager.controller;

import com.example.studentmanager.entity.Student;
import com.example.studentmanager.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    // ✅ YÊU CẦU 5: Get ALL sinh viên
    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // ✅ YÊU CẦU 4: Get sinh viên theo ID
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id).orElse(null);
    }

    // ✅ YÊU CẦU 3: Search sinh viên theo tên
    @GetMapping("/search")
    public List<Student> searchStudent(@RequestParam String name) {
        return studentRepository.findByNameContainingIgnoreCase(name);
    }

    // ✅ YÊU CẦU 10: Thêm mới sinh viên
    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    // ✅ YÊU CẦU 6: Update sinh viên
    @PostMapping("/update/{id}")
    public Student updateStudent(
            @PathVariable Long id,
            @RequestBody Student newStudent) {

        Student student = studentRepository.findById(id).orElse(null);
        if (student == null) return null;

        student.setName(newStudent.getName());
        student.setAge(newStudent.getAge());
        student.setEmail(newStudent.getEmail());

        return studentRepository.save(student);
    }

    // ✅ YÊU CẦU 8: Xóa sinh viên
    @DeleteMapping("/{id}")
    public void deleteStudent(@PathVariable Long id) {
        studentRepository.deleteById(id);
    }
}
