import {Link} from "react-router-dom";
export default function Hello() {
    return (
        <>
            <h1>hello world</h1>
            <Link to="/">
                <div style={{ background:"orange", padding:"10px" , borderRadius:"20px" }}>Go to home page</div>

            </Link>
        </>
    )
}  