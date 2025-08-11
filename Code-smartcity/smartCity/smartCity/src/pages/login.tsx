import * as React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from "@nextui-org/react";
import { useAuth } from '../context/AuthContext';
import "../styling/login.css";

const LogIn: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8081/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: "include",
      });

      if (response.ok) {
        const data = await response.json();
        login(data.name, data.role);
        if (data.role.includes("ADMIN")) {
        
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        setError("Invalid Credentials");
      }
    } catch (error) {
      console.error("An unexpected error happened", error);
      setError("An unexpected error happened. Please try again later.");
    }
  };

  return (
    <div className="login-container">
      <h1 className="title">Login</h1>
      <form onSubmit={handleSubmit} className="login-form">
        <Input
          name="email"
          label={<span style={{ color: '#19222b', fontWeight: 600 }}>Email</span>}
          placeholder="Enter your email"
          variant="underlined"
          value={formData.email}
          onChange={handleChange}
          className="input"
        />
        <Input
          name="password"
          label={<span style={{ color: '#19222b', fontWeight: 600 }}>Password</span>}
          placeholder="Enter your password"
          type="password"
          variant="underlined"
          value={formData.password}
          onChange={handleChange}
          className="input"
        />
        <Button type="submit" className="button">
          Login
        </Button>
      </form>
      {message && <p>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default LogIn;
