import { NavLink } from "react-router";
import style from './AdminSidebar.module.scss'

const link = [
    {
        to: '/admin',
        title: 'Dashboard'
    },
    {
        to: 'user',
        title: 'user'
    },
    {
        to: 'setting',
        title: 'setting'
    },
]
function AdminSidebar() {
 return (
    <aside className={style.aside}>
        <nav>
            <ul className={style.list}>
                {link.map((item, index) => 
                    <li className={style.item} key={index}>
                        <NavLink to={item.to}>{item.title}</NavLink>
                    </li>
                )}
            </ul>
        </nav>
    </aside>
 )
}

export default AdminSidebar;