import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import {
    Nav,
    Logo,
    MenuButton,
    NavLinks,
    NavLink,
    ActionButton,
} from './NavbarStyles';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <Nav>
            <Logo>
                <img src="/images/logo.svg" alt="Tiffin Box" />
            </Logo>            <MenuButton onClick={toggleMenu}>
                {isMenuOpen ? <FaTimes /> : <FaBars />}
            </MenuButton>

            <NavLinks isOpen={isMenuOpen}>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/menu">Menu</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/contact">Contact</NavLink>
                <ActionButton to="/order">Order Now</ActionButton>
            </NavLinks>
        </Nav>
    );
};

export default Navbar;