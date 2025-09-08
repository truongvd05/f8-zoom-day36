import { useCallback, useEffect, useState } from "react";
import { NavLink, useSearchParams } from "react-router";

import style from './Posts.module.scss'
import Pagination from "../../Components/Pagination";
import Loading from "../../Components/Loading";

function Posts() {
    const [params, setParams] = useSearchParams();
    const [page, setPage] = useState(() => {
        return +params.get("page") || 1
    })
    const [posts, setPosts] = useState(null)
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts?_limit=20&_page=${page}`)
        .then((res) => res.json())
        .then((posts) => {
            setPosts(posts)
        })
    }, [page])
    const onPageChange = useCallback((num) => {
        setPage(num);
    })
    useEffect(() => {
        setParams(page <= 1 ? "" : {page})
    }, [page])
    return (
        <>
            {posts ?  (
                <div>
            <ul className={style.post}>
                {posts.map((item, index) => 
                    <li key={index}>
                        <NavLink to={`/posts/${item.id}`}>{item.title}</NavLink>
                    </li>
                )}
            </ul>
            <div>
                <Pagination 
                currentPage={page}
                totalPages={5}
                onPageChange={onPageChange}
                />
            </div>
        </div>) :
        (<Loading/>)}
        </>
        )
}

export default Posts;