package com.fullStack.FullStack_backend.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import com.fullStack.FullStack_backend.model.User;
import com.fullStack.FullStack_backend.service.UserService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;


@RestController
@CrossOrigin("http://localhost:5173")
public class UserController {
    
    @Autowired
    private UserService service;

    @PostMapping("/add")
    public User newUser(@RequestBody User newUser) {
        service.saveEntry(newUser);
        return newUser;
    }
    
    @GetMapping("/getAll")
    public List<User> getAll() {
        return service.getAll();
    }
    
    @GetMapping("/{myId}")
    public Optional<User> getById(@PathVariable Long myId) {
        return service.getById(myId);
    }

    @DeleteMapping("/{myId}")
    public boolean deleteById(@PathVariable Long myId){
        service.deleteById(myId);
        return true;
    }

    @PutMapping("/{id}")
    public User updateById(@PathVariable Long id, @RequestBody User newUser) {
        User old = service.getById(id).orElse(null);

        if (old != null) {
            old.setName(newUser.getName() != null && !newUser.getName().equals("") ? newUser.getName() : old.getName());
            old.setEmail(newUser.getEmail() != null && !newUser.getEmail().equals("") ? newUser.getEmail() : old.getEmail());
            old.setUsername(newUser.getUsername() != null && !newUser.getUsername().equals("") ? newUser.getUsername() : old.getUsername());
        }

        service.saveEntry(old);
        return old;
    }
    
}
