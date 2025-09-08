import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import Loading from "../../Components/Loading";

import style from './PostDetail.module.scss'
function PostDetail() {
    const param = useParams();
    const navigate = useNavigate();
    const [post , setPost] = useState(null)
    const [comment, setComment] = useState([])
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${param.id}`)
        .then((res) => res.json()
        )
        .then((post) => {
            if (Object.keys(post).length === 0) {
          // nếu không có post thì về trang NotFound
          navigate("/*", { replace: true });
        } else {
            setPost(post)
        }
        }
    )
    }, [param.id, navigate])
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${param.id}/comments`)
        .then((res) => res.json())
        .then((comment) => {
            setComment(comment)
        })
    }, [])
    return (
        post && comment ? (
            <div className={style.wrap}>
                <p>userId: {post.userId}</p>
                <p>title: {post.title}</p>
                <p>body: {post.body}</p>
                <ul className={style.list}>
                {comment.map((item) => 
                    <li key={item.id}>
                        <p>Name: {item.name}</p>
                        <p>{item.body}</p>
                        <p>Email: {item.email}</p>
                    </li>
                )}
                </ul>
            </div>
        ) : (<Loading/>)
    )
}

export default PostDetail;