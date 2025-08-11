import { Button, Navbar, NavbarContent, NavbarItem } from '@nextui-org/react';
import React from 'react';
import { Link } from "react-router-dom";
import { useAuth } from '../context/AuthContext';
import '../App.css';

const MyNavbar: React.FC = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <Navbar
      shouldHideOnScroll
      className="fixed top-0 left-0 right-0 z-10"
      style={{
        backgroundColor: "transparent",
        borderBottom: "none",
        boxShadow: "none",
        padding: "10px 20px",
        backdropFilter: "none",
        top: 0,
      }}
    >
      <NavbarContent>
        <NavbarItem>
          <Link to="/" className="nav-items" style={{ textDecoration: "none" }}>
            <Button className="nav-items">Homepage</Button>
          </Link>
        </NavbarItem>
        <NavbarItem isActive>
          <Link to =  {isLoggedIn ? "/tourism" : "/login"} className="nav-items" style={{ textDecoration: "none" }}>
            <Button className="nav-items">Tourism</Button>
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link to =  {isLoggedIn ? "/students" : "/login"} className="nav-items" style={{ textDecoration: "none" }}>
            <Button className="nav-items">Students</Button>
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link to =  {isLoggedIn ? "/business" : "/login"} className="nav-items" style={{ textDecoration: "none" }}>
            <Button className="nav-items">Businesses</Button>
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link to =  {isLoggedIn ? "/job" : "/login"} className="nav-items" style={{ textDecoration: "none" }}>
            <Button className="nav-items">Job Applications</Button>
          </Link>
        </NavbarItem>
      </NavbarContent>
      {!isLoggedIn ? (
        <NavbarContent justify="end">
          <NavbarItem>
            <Link to="/login">
              <Button className="nav-login">Login</Button>
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link to="/signin">
              <Button className="nav-signup">Sign Up</Button>
            </Link>
          </NavbarItem>
        </NavbarContent>
      ) : (
        <NavbarContent justify="end">
          <NavbarItem>
            <Button onClick={logout} className="nav-login">Logout</Button>
          </NavbarItem>
        </NavbarContent>
      )}
    </Navbar>
  );
};

export default MyNavbar;
