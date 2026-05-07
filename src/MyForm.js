// import { useState } from "react"
// export default function MyForm(){
//     const [nameInput,setNameInput] = useState("");
    
//     const [emailInput, setEmailInput] = useState("");
 
//     return(
//         <form onSubmit={(event)=>{
//             event.preventDefault();
//             const bodyParam={
//                 "name":nameInput,
//                 "email":emailInput
//             }
//         }}>
//             <label>Name:</label>
//             <input value={nameInput} onChange={(event) => setNameInput(event.target.value)}/>
//             <hr></hr>
//             <label>Email:</label>
//             <input value={emailInput} onChange={(event) => setEmailInput(event.target.value)}/>
//             <hr></hr>
//             <button type="submit">Submit</button>
        
//         </form>
//     )
// }

// import { useState } from "react"
// export default function MyForm(){
//     const [formInput, setFormInput] = useState({
//         name:"",
//         email:""
//     });
//     return(
//         <form onSubmit={(event)=>{
//             event.preventDefault();
//             const bodyParam={
//                 "name":formInput.name,
//                 "email":formInput.email
//             }
//         }}>
//             <label>Name:</label>
//             <input value={formInput.name} onChange={(event) => setFormInput({name: event.target.value, email:formInput.email})}/>
//             <hr></hr>
//             <label>Email:</label>
//             <input value={formInput.email} onChange={(event) => setFormInput({email: event.target.value, name:formInput.name})}/>
//             <hr></hr>
//             <button type="submit">Submit</button>
        
//         </form>
//     )
// }


import { useState } from "react"
export default function MyForm(){
    const [formInput, setFormInput] = useState({
        name:"",
        email:"",
        generalInfo:"",
        isStudent:false,
        country:"",
        status:""
    });
    function handleCheckBoxChanged(event){
        if(event.target.checked ==true){
            setFormInput({...formInput,isStudent:{...formInput, isStudent:true}})
        }else{
            setFormInput({...formInput,isStudent:{...formInput, isStudent:false}})

        }
    }
    return(
        <form onSubmit={(event)=>{
            event.preventDefault();
            const bodyParam={
                "name":formInput.name,
                "email":formInput.email,
                
            }
        }}>
            <label>Name:</label>
            <input value={formInput.name} onChange={
                (event) =>  {
                    // const newFormInput={...formInput};
                    // newFormInput.name=event.target.value;
                    // setFormInput(newFormInput);
                    setFormInput({...formInput, name: event.target.value})
                }
                }/>
            <hr></hr>
            <label>Email:</label>
            <input value={formInput.email} onChange={(event) => setFormInput({...formInput, email: event.target.value})  }/>
            <hr></hr>
            <textarea 
            onChange={(event)=>{
                setFormInput({...formInput,generalInfo:event.target.value})
            }}
            >
                {formInput.generalInfo}
            </textarea>
            {/* <textarea value={formInput.generalInfo}
            onChange={(event)=>{
                setFormInput({...formInput,generalInfo:event.target.value})
            }}
            /> */}

            <label>are you student </label>
            <input type="checkbox" checked={formInput.isStudent.checked} onChange={handleCheckBoxChanged } />
            <select value={formInput.country} onChange={(event)=>{
                setFormInput({...formInput,country:event.target.value})
            }}>
                <option>ks</option>
                <option>eg</option>
                <option>ae</option>
            </select>
                
            <input value="student" type="radio" name="status" checked={formInput.status=="student"}
            onChange={(event)=>{
                setFormInput({...formInput,status:event.target.value})
            }} />
            <input value="teacher" type="radio" name="status" checked={formInput.status=="teacher"}
            onChange={(event)=>{
                setFormInput({...formInput,status:event.target.value})
            }} />
            <button type="submit">Submit</button>
        
        </form>
    )
}