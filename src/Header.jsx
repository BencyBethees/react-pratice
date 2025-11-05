import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";




const Header = () => {
  return (
    <>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">Navbar</Navbar.Brand>
          <Nav className="me-auto">
           <Link style={{textDecoration: "none"}} to={'/'}>Home</Link>
           <Link style={{textDecoration: "none"}} to={'/Contact'}>Contact</Link>
           <Link style={{textDecoration: "none"}} to={'/About'}>About</Link>
           <Link style={{textDecoration: "none"}} to={'/Blog'}>Blog</Link>
           <Link style={{textDecoration: "none"}} to={'/Testimony'}>Testimony</Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
};

export default Header;
