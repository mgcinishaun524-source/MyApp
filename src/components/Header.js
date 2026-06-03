import React from 'react'
import styled from 'styled-components'

const Nav = styled.nav`
  background: white;
  height: 70px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 40px;
  border-bottom: 2px solid #0052a3;
`

const Logo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #0052a3;
  cursor: pointer;
`

const NavLinks = styled.div`
  display: flex;
  gap: 20px; 
`

const NavLink = styled.a`
  color: #0052a3;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`

const Header = () => {
  return (
    <Nav>
      <Logo>MyApp</Logo>
      <NavLinks>
        <NavLink href="#home">Home</NavLink>
        <NavLink href="#about">About</NavLink>
        <NavLink href="#services">Services</NavLink>
        <NavLink href="#contact">Contact</NavLink>
      </NavLinks>
    </Nav>
  )
}

export default Header