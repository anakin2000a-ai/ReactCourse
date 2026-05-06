export default function Post({postName="no name", bodyPost="no content"}){
    return(
        <div style={{
            padding:"10px",border:"solid teal 5px",  margin:"20px"
        }}>
            <h1>{postName}</h1>
            <hr />
            <p>{bodyPost}</p>

        </div>
    )
}