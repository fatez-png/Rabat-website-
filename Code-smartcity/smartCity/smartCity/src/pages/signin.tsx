import * as React from 'react';
import { useState } from 'react';
import { Button, Input } from "@nextui-org/react";
import "../styling/signin.css";

const SignIn: React.FC = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState('');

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
      const response = await fetch("http://localhost:8081/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(data.message);
      } else {
        setMessage(data.message || "Registration failed");
      }
    } catch (error) {
      setMessage("An error occurred during registration");
      console.error("Error:", error);
    }
  };

  return (
    <div className="signin-container">
      <h1 className="title">Sign Up</h1>
      <form onSubmit={handleSubmit} className="signin-form">
        <Input
          name="fullname"
          label={<span style={{ color: '#19222b', fontWeight: 600 }}>FullName</span>}
          placeholder="Enter your full name"
          variant="underlined"
          value={formData.fullname}
          onChange={handleChange}
          className="input"
        />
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
          Sign Up
        </Button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default SignIn;
