export default function MyComponent({value, handleChange, inputName}){
    return(
        <>
            <label for="phone"> {inputName}:</label><br></br>
            <input value={value} onChange={(event) => {
                handleChange(event.target.value);
            }} ></input><br></br>
        </>
       
    );

}