package com.smartcity.backendsc.services;

import java.util.List;

import com.smartcity.backendsc.models.User;

public interface UserService {

    User saveUser(User user);

    List<User> getAllUsers();

    User updateUser(int id, User user);

    User getUserById(int id);

    boolean deleteUser(int id);
    
}
