import React from "react";
import { Link } from "react-router-dom";

interface HeaderProps {
    toggleMenu: () => void;
    isOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleMenu, isOpen }) => {
    return (
        <div className="container" id="mainHeader">
            <header>
                <Link to="/">
                    <img className="logo" src="./images/svg/logo.svg" alt="logo" />
                </Link>

                <div className="aryaBtn-toggle-main mt-0">
                    <button className="aryaBtn hire-me-btn">
                        Hire Me
                        <img src="./images/svg/hireMe-svg.svg" alt="hireMe-svg" />
                    </button>

                    <button id="menu-toggle" className="menu-toggle-button" onClick={toggleMenu}>
                        <span className={`hamburger ${isOpen ? "is-active" : ""}`} id="hamburger-1">
                            <span className="line"></span>
                            <span className="line"></span>
                            <span className="line"></span>
                        </span>
                    </button>
                </div>
            </header>
        </div>
    );
};

export default Header;
