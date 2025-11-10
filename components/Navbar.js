import Link from "next/link";
import {usePathname} from "next/navigation";
import {useRouter} from "next/router";

export default function Navbar({ links } ) {

    // use usePathname to determine the current value for active link
    const router = useRouter();
    const { pathname } = router || {};

    return (
        <nav className="navbar">
            <ul>
                {links.map((link, index) => {
                    //link name to their coresponding paths
                    const href = link === 'Home' ? '/' : `/${link.toLowerCase()}`;
                    // Set aria-current
                    const isActive = pathname === href || (link === 'Products' && pathname.startsWith('/product'))

                    return (
                        <li key={index}>
                            <Link href={href} aria-current={isActive ? 'page' : undefined}>
                                {link}
                            </Link>
                        </li>
                    )
                })}
            </ul>
        </nav>
    );
}