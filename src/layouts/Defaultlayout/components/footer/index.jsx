import { NavLink } from 'react-router';
import style from './Footer.module.scss'

function Footer() {
    return (
        <>
            <div className={style.wrap}>
                <NavLink to={"/contact"}>contact</NavLink>
                <NavLink to={"/privacy"}>privacy</NavLink>
            </div>
            <footer className={style.footer}>
                <div className={style.container}>
                    <div className={style.item}>
                        <p>About</p>
                        <ul>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                        </ul>
                    </div>
                    <div className={style.item}>
                        <p>Company</p>
                        <ul>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                        </ul>
                    </div>
                    <div className={style.item}>
                        <p>Policy</p>
                        <ul>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                        </ul>
                    </div>
                    <div className={style.item}>
                        <p>Follow us</p>
                        <ul>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                            <li>...</li>
                        </ul>
                    </div>
                </div>
                    <p className={style.text}>copyright by</p>
            </footer>
        </>
    )
}

export default Footer;