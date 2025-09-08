import style from './Loading.module.scss'

function Loading() {
    return (
        <div className={style.container}>
            <span className={style.item} style={{ "--delay": "0s" }}>L</span>
            <span className={style.item} style={{ "--delay": "0.2s" }}>O</span>
            <span className={style.item} style={{ "--delay": "0.4s" }}>A</span>
            <span className={style.item} style={{ "--delay": "0.6s" }}>D</span>
            <span className={style.item} style={{ "--delay": "0.8s" }}>E</span>
            <span className={style.item} style={{ "--delay": "1s" }}>R</span>
        </div>
    )
}

export default Loading;