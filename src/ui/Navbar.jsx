import {Link} from "react-router-dom";

function NavBar( {links, setCurrentPage } ) {

    const handleNavClick = (link) => {
        setCurrentPage(link.toLowerCase())
    }

    return (
        <nav className="navbar">
            <ul>
                {links.map((link, index) => (
                    <li key={index}>
                        <Link
                            to={link === 'Home' ? '/': `/${link.toLowerCase()}`}
                            aria-label={link === 'Home' ? "page" : undefined}
                        >
                            {link}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default NavBar;