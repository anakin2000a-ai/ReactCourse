import { Link } from "react-router-dom";
import {postsContext} from "./contexts/postsContext";
import { useContext } from "react";
export default function PostsList() {
    const posts = useContext(postsContext);
    let postsList = posts.map((post) => {
        return (
            <Link  key={post.id} to={`/postDetails/${post.id}`}>
                <div style={{ background:"lightblue", margin:"10px", padding:"10px", borderRadius:"20px" }}>
                    <h2>{post.title}</h2>
                    <p>{post.body}</p>
                </div>
            </Link>
           
        );
    });
    return <> {postsList}</>
}
