import { Link } from "react-router-dom"
export default function NotFound (){
    return(
        <>
            <h1>404 (Not Found)</h1>
            <h3>The url you visited is not define</h3>
            <Link to="/">
                <button>Return to the home page</button>
            </Link>
        </>
    )
}