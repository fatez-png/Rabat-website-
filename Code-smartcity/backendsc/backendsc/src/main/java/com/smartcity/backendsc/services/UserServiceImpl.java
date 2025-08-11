package com.smartcity.backendsc.services;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.BeanUtils;
import org.springframework.stereotype.Service;

import com.smartcity.backendsc.entities.UserEntity;
import com.smartcity.backendsc.models.User;
import com.smartcity.backendsc.repositories.UserRepository;

@Service
public class UserServiceImpl implements UserService {

    private UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public User saveUser(User user) {
        UserEntity userEntity = new UserEntity();
        userEntity.setEmail(user.getEmail());
        userEntity.setFullname(user.getFullname());
        userEntity.setPassword(user.getPassword());
        userEntity.setRole(user.getRole());
        userRepository.save(user);
        return user;
    }

    @Override
    public List<User> getAllUsers() {
        List<User> userEntities = userRepository.findAll();
        List<User> users = userEntities.stream().map(userEntity -> {
            User user = new User();
            BeanUtils.copyProperties(userEntity, user);
            return user;
        }).collect(Collectors.toList());
        return users;
    }

    @Override
    public User updateUser(int id, User user) {
        User userEntity = userRepository.findById(id).get();
        BeanUtils.copyProperties(user, userEntity);
        userRepository.save(userEntity);
        return user;
    }

    @Override
    public User getUserById(int id) {
        User userEntity = userRepository.findById(id).get();
        User user = new User();
        BeanUtils.copyProperties(userEntity, user);
        return user;
    }

    @Override
    public boolean deleteUser(int id) {
        userRepository.deleteById(id);
        return true;
    }

}
