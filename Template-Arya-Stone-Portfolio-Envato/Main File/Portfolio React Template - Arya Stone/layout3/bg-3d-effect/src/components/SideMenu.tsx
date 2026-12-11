import React, { useEffect, useState } from "react";

const menuItems = [
    { label: "HOME", id: "home", icon: "./images/svg/home.svg" },
    { label: "ABOUT ME", id: "about", icon: "./images/svg/about.svg" },
    { label: "SERVICES", id: "services", icon: "./images/svg/services.svg" },
    { label: "PORTFOLIO", id: "portfolio", icon: "./images/svg/portfolio.svg" },
    { label: "TESTIMONIAL", id: "testimonial", icon: "./images/svg/testimonial.svg" },
    { label: "RESUME", id: "resume", icon: "./images/svg/resume.svg" },
    { label: "PRICING PLAN", id: "pricingPlan", icon: "./images/svg/pricingPlan.svg" },
    { label: "BLOG", id: "blog", icon: "./images/svg/blog.svg" },
    { label: "CONTACT", id: "contact", icon: "./images/svg/contact.svg" },
];

interface SideMenuProps {
    isOpen: boolean;
    closeMenu: () => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, closeMenu }) => {
    const [active, setActive] = useState("home");
    const [manualScroll, setManualScroll] = useState(false);

    const handleClick = (id: string) => {
        setManualScroll(true);
        setActive(id);
        closeMenu();

        const section = document.getElementById(id);
        section?.scrollIntoView({ behavior: "smooth" });

        setTimeout(() => setManualScroll(false), 900);
    };

    useEffect(() => {
        const sections = document.querySelectorAll("section");

        const observer = new IntersectionObserver(
            (entries) => {
                if (manualScroll) return;

                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActive(entry.target.id);
                    }
                });
            },
            { threshold: 0.40 }
        );

        sections.forEach((sec) => observer.observe(sec));

        return () => observer.disconnect();
    }, [manualScroll]);

    return (
        <>
            <div className="col-xxl-3 col-xl-3 col-lg-4">
                <div className={`side-menu-main ${isOpen ? "show" : ""}`}>
                    <div className="list-menu menu-list-main">
                        <ul className="side-menu-ul">
                            {menuItems.map((item) => (
                                <li key={item.id} className={active === item.id ? "active" : ""}>
                                    <button
                                        className="menu-btn"
                                        onClick={() => handleClick(item.id)}
                                    >
                                        {item.label}
                                        <img src={item.icon} alt={item.label} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Bottom Section */}
                    <div className="list-menu d-xl-none d-block">
                        <p className="phone-text">PHONE:</p>
                        <a href="tel:+(01)5623894336" className="phone-num">
                            +(01) 5623 894 336
                        </a>

                        <p className="phone-text">EMAIL:</p>
                        <a href="mailto:hello@aryaStone.com" className="phone-num">
                            hello@aryaStone.com
                        </a>

                        <div className="media-main">
                            <a href="https://www.facebook.com" className="media-icons">
                                <img src="./images/svg/facebook.svg" alt="facebook" />
                            </a>
                            <a href="https://www.instagram.com" className="media-icons">
                                <img src="./images/svg/insta.svg" alt="insta" />
                            </a>
                            <a href="https://x.com" className="media-icons">
                                <img src="./images/svg/twitter.svg" alt="twitter" />
                            </a>
                            <a href="https://www.behance.net" className="media-icons">
                                <img src="./images/svg/behance.svg" alt="behance" />
                            </a>
                            <a href="https://dribbble.com" className="media-icons">
                                <img src="./images/svg/dribbale.svg" alt="dribbale" />
                            </a>
                            <a href="https://www.linkedin.com" className="media-icons">
                                <img src="./images/svg/linkdin.svg" alt="linkdin" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SideMenu;
