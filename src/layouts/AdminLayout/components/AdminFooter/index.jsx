import style from './AdminFooter.module.scss'

function AdminFooter() {
    return (
        <footer className={style.footer}>
            <div className={style.container}>
                <p>Đây là footer</p>
                <span>CopyRight by</span>
            </div>
        </footer>
    )
}

export default AdminFooter;