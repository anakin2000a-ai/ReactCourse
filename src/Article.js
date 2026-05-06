// export default function Article(props) {
//     const name= props.name;
//     const email= props.email;
//     return (
//         <>
//             <div style={{
//                 background:"white",
//                 boxShadow:"0px 10px 10px gray",
//                 color:"black",
//                 margin:"10px"
//             }}>
//                 {/* <p>{props.name}</p> */}
//                 <p>{name}</p>
//                 <p>{email}</p>
//                 <p>2000 </p>
//                 <hr/>
//                 <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, voluptate.</p>
//             </div>
//         </>
//     );
// }
// //other way
export default function Article({name,email,content="no content",children}) {
 
    return (
        <>
            <div style={{
                background:"white",
                boxShadow:"0px 10px 10px gray",
                color:"black",
                margin:"10px"
            }}>
                 <p>{name}</p>
                <p>{email}</p>
                <p>2000 </p>
                <hr/>
                <p>{content}</p>
                <p>{children}</p>
            </div>
        </>
    );
}
