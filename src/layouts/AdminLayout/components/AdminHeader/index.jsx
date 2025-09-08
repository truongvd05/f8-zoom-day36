import { NavLink } from 'react-router';
import style from './AdminHeader.module.scss'

function AdminHeader() {
    return (
        <header className={style.header}>
            <div className={style.container}>
                <img src="https://logos-world.net/wp-content/uploads/2020/11/GitHub-Symbol.png" alt="logo admin" />
                <ul>
                    <li className={style.item}><NavLink to="/">Home</NavLink></li>
                </ul>
            </div>
        </header>
    )
}

export default AdminHeader;