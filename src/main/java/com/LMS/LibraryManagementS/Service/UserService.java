package com.LMS.LibraryManagementS.Service;

import com.LMS.LibraryManagementS.Entity.User;
import com.LMS.LibraryManagementS.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    @Autowired
    UserRepository userRepository;
    public List<User> getAllUser() {
        return userRepository.findAll();
    }

    public User getUserById(int id) {
        return userRepository.findById(id).orElse(null);
    }

    public User saveOrUpdate(User user) {
        return userRepository.save(user);
    }

    public void deleteUserById(int id) {
        userRepository.findById(id).orElse(null);
        userRepository.deleteById(id);
    }

    public long count() {
        return userRepository.count();
    }
}
