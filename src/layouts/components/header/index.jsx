import Navigation from '../../Navigation';
import style from './Header.module.scss';

function Header() {
    return <div className={style.container}>
        <div className={style.wrap}>
            <img className={style.img} src="https://logos-world.net/wp-content/uploads/2020/11/GitHub-Symbol.png" alt="logo git" />
            <Navigation/>
        </div>
    </div>
}

export default Header;