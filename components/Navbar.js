import Link from "next/link";
import {usePathname} from "next/navigation";
import {useRouter} from "next/router";
import LoginForm from "@/components/LoginForm";
import {useContext} from "react";
import {AuthContext} from "@/components/AuthContext";

export default function Navbar({ links } ) {

    // use usePathname to determine the current value for active link
    const router = useRouter();
    const { pathname } = router || {};
    const isActive = (pathname) => router.pathname === pathname;
    const {user, logout} = useContext(AuthContext);


    return (
        <nav className="navbar">
            <ul style={{display: 'flex', alignItems: 'center', width: '100%'}}>

                {links.map((link, index) => {
                    const href = link === 'Home' ? '/' : `/${link.toLowerCase()}`;
                    return (
                        <li key={index}>
                            <Link href={href}>
                                {link}
                            </Link>
                        </li>
                    );
                })}

                <li style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem'}}>
                    {user ? (
                        <>
                            <span style={{color: 'white', fontSize: '0.9rem'}}>
                                Hello, {user.email}
                            </span>

                            {user.role === 'admin' && (
                                <Link href="/dashboard" className={'dashboard-link'}>
                                    Admin panel
                                </Link>
                            )}

                            <button onClick={logout} style={{fontSize: '0.85rem', padding: '0.5rem 1rem'}}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <LoginForm/>
                    )}
                </li>

            </ul>
        </nav>
    );
}