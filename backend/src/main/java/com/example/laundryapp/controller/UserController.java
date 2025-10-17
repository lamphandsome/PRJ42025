package com.example.laundryapp.controller;

import com.example.laundryapp.entity.User;
import com.example.laundryapp.repository.IAccountRepo;
import com.example.laundryapp.service.impl.AccountServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {
    @Autowired
    private IAccountRepo userRepo;

    @GetMapping
    public List<User> getAll() {
        return (List<User>) userRepo.findAll();
    }

    @GetMapping("/{id}")
    public User getById(@PathVariable int id) {
        return userRepo.findById(id).get();
    }

    @PutMapping("/{id}/password")
    public ResponseEntity<?> updatePassword(@PathVariable int id, @RequestBody Map<String, String> body) {
        userRepo.updatePassword(id, body.get("newPassword"));
        return ResponseEntity.ok(Map.of("message", "Đổi mật khẩu thành công"));
    }

    @PutMapping("/{id}/active")
    public ResponseEntity<?> toggleActive(@PathVariable int id, @RequestBody Map<String, String> body) {
        userRepo.updateActiveStatus(id, body.get("active"));
        return ResponseEntity.ok(Map.of("message", "Cập nhật trạng thái thành công"));
    }
}
