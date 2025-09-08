import style from './Navigation.module.scss'

import { NavLink } from 'react-router'

const NavItem = [
    {
        to: "/",
        title: "Home"
    },
    {
        to: "/about",
        title: "about"
    },
    {
        to: "/posts",
        title: "posts"
    },
    {
        to: "/login",
        title: "login"
    },
    {
        to: "/register",
        title: "register"
    },
    {
        to: "/admin",
        title: "adminSidebar"
    },
]

function Navigation() {
 return <div className={style.nav}>
    <ul className={style.list}>
        {NavItem.map((item, index) =>
        <li className={style.item} key={index}>
            <NavLink className={({isActive}) => isActive ? style.active : ""} to={item.to}>{item.title}</NavLink>
        </li>
        )}
    </ul>
 </div>
}

export default Navigation;