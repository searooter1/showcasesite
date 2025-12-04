
import {useContext, useEffect} from "react";
import {useRouter} from "next/router";
import Link from "next/link";
import {AuthContext} from "@/components/AuthContext";

export default function Dashboard(){
    const {user, loading} = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if(!loading){
            if(!user){
                router.push('/');
            }else if(user.role !== 'admin'){
                alert('Access to the dashboard denied');
                router.push('/');
            }
        }
    },[user, loading, router]);

    if(loading){
        return(
            <section className={'card'}>
                <p>loading dashboard</p>
            </section>
        );
    }

    if(!user || user.role !== 'admin'){
        return null;
    }

    return(
        <section className={'card'}>
            <h1>Admin dashboard</h1>
            <p>Welcome <strong>{user.email} (Admin)</strong></p>

            <div style={{marginTop: '1.5rem', display: 'grid', gap: '0.5rem'}}>
                <h3>Quick access</h3>

                <Link href='/products'>
                    <button style={{width: '100%', textAlignment: 'left'}}>
                        View all system posts
                    </button>
                </Link>

                <button disabled style={{opacity: 0.5}}>
                    Manager Users (possibly in 12.2)
                </button>

                <button disabled style={{opacity: 0.5}}>
                    Site Settings (Time constraints - possibly in 13.1)
                </button>
            </div>

            <div style={{marginTop: '1rem', padding: '1rem', background: '#fDfD9ff', borderRadius: '8px', fondSize: '0.9rem'}}>
                <p><strong>Admin Legend</strong></p>
                <ul style={{margin: "0.5rem 0", paddingLeft: '1`.2rem'}}>
                    <li>You can edit or delete <strong>any</strong> product from the products page</li>
                    <li>Authors can edit and delete <strong>only</strong> their own products</li>
                    <li>all actions in this lab are secured with jwt + RBAC</li>
                </ul>
            </div>
        </section>
    );
}