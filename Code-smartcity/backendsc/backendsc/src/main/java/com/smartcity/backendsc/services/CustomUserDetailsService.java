// package com.smartcity.backendsc.services;

// import com.smartcity.backendsc.models.User;
// import com.smartcity.backendsc.repositories.UserRepository;

// import org.springframework.security.core.userdetails.UserDetails;
// import org.springframework.security.core.userdetails.UserDetailsService;
// import org.springframework.security.core.userdetails.UsernameNotFoundException;
// import org.springframework.stereotype.Service;

// import java.util.Optional;

// @Service
// public class CustomUserDetailsService implements UserDetailsService
// {
//     private final UserRepository userRepository;

//     public CustomUserDetailsService(UserRepository userRepository)
//     {
//         this.userRepository = userRepository;
//     }

//     @Override
//     public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException
//     {
//         Optional<User> userOptional = userRepository.findByUsername(username);
//         if (userOptional.isEmpty())
//         {
//             throw new UsernameNotFoundException("User not found");
//         }
//         User user = userOptional.get();

//         return org.springframework.security.core.userdetails.User.builder()
//                 .username(user.getUsername())
//                 .password(user.getPassword())
//                 .roles(user.getRole().name())
//                 .build();
//     }
// }
