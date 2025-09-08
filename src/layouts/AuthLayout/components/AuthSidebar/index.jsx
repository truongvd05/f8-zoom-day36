import style from './AuthSidebar.module.scss'
import { NavLink } from "react-router";


const NavLinkAuth = [
    {
        to: '/login',
        title : "Đăng nhập"
    },
    {
        to: '/register',
        title : "Đăng Ký"
    },
    {
        to: '/forgot-password',
        title : "Quên mật khẩu"
    }
]
function AuthSidebar() {
    return <aside className={style.sidebar}>
        <nav>
            <ul className={style.list}>
                {NavLinkAuth.map((item,index) => 
                <li key={index}>
                <NavLink to={item.to}>{item.title}</NavLink>
                </li>
                )}
            </ul>
        </nav>
    </aside>
}

export default AuthSidebar;