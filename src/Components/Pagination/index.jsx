import style from './Pagination.module.scss'

function Pagination({ currentPage, totalPages , onPageChange }) {
    return (
        <div>
            <ul className={style.list}>
            <button onClick={() => onPageChange(1)}>First</button>
            <button className={currentPage===1 ? style.disable : ""} onClick={() => onPageChange(currentPage - 1)}>Previous</button>
                {Array(totalPages).fill().map((_, index) => {
                    const pageNum = index + 1;
                    const isActive = currentPage -1 ;
                    return (
                    <li className={style.item} key={index}>
                        <button className={index === isActive  ? style.active : ""} onClick={() => onPageChange(pageNum)}>{pageNum}</button>
                    </li>
                        )
                    }
                )}
            <button className={currentPage===totalPages ? style.disable : ""} onClick={() => onPageChange(currentPage + 1)}>Next</button>
            <button onClick={() => onPageChange(totalPages)}>Last</button>
            </ul>
        </div>
    )
}

export default Pagination;