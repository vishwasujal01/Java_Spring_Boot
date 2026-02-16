package com.fullStack.FullStack_backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fullStack.FullStack_backend.model.User;
import com.fullStack.FullStack_backend.repository.UserRepository;

@Service  // semantically best practices
public class UserService {

    @Autowired
    private UserRepository repository;

    public void saveEntry(User myEntry){
        repository.save(myEntry);
    }
    
    public List<User> getAll(){
        return repository.findAll();
    }

    public Optional<User> getById(Long myId){
        return repository.findById(myId);
    }

    public void deleteById(Long myId){
        repository.deleteById(myId);
    }
    
}
