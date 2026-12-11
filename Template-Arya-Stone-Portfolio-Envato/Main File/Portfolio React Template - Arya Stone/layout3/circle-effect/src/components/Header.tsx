import React from "react";

interface HeaderProps {
    toggleMenu: () => void;
    isOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleMenu, isOpen }) => {
    return (
        <div className="container stcikheader-main" id="mainHeader">
            <header>
                <div className="headet-maina">
                    <img className="header-girl-img" src="./images/home-images/header-girl-img.jpg"
                        alt="header-girl-img" />
                    <div>
                        <p className="headet-maina-arya">Arya Stone</p>
                        <p className="headet-maina-web">WEB & UI DESIGNER</p>
                    </div>
                </div>
                <div className="cont-heder-list-menu">
                    <div>
                        <p className="phone-text">PHONE:</p>
                        <a href="tel:+(01)5623894336" className="phone-num">
                            <p>+(01) 5623 894 336</p>
                        </a>
                    </div>
                    <div>
                        <p className="phone-text">EMAIL:</p>
                        <a href="mailto:hello@aryaStone.com" className="phone-num">
                            <p>hello@aryaStone.com</p>
                        </a>
                    </div>
                </div>
                <div className="aryaBtn-toggle-main mt-0">
                    <button className="aryaBtn hire-me-btn">
                        Hire Me <img src="./images/svg/hireMe-svg.svg" alt="hireMe-svg" />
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
