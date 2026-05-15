import './FormStyles.css';
import Modal from './Modal';
import { Component, useState } from 'react';   
import MyComponent from './MyComponent';
export default function LoanForm({title}){
    const [errorMessage, setErrorMessage] = useState(null);
     const [loanInputs, setLoanInputs] = useState({
        name: '',
        phone: '',
        age: '',
        isEmployee: false,
        salary: '',
    });
    const [showModal, setshowModal] = useState(false);
    const btnIsDisabled= loanInputs.name =="" || loanInputs.age==""||loanInputs.phone=="";
    // let btnClassed="";
    // if(btnIsDisabled){
    //     btnClassed="disabled";
    // }else{
    //     btnClassed="";
    // }
    function handleFormSubmit(event){
        event.preventDefault();
        setErrorMessage(null);
        if(loanInputs.age<18 || loanInputs.age>100){
            setErrorMessage("You must be at least 18 years old to apply for a loan.");
        }else if(loanInputs.phone.length < 10){
            setErrorMessage("Please enter a valid phone number.");
        }
        setshowModal(true);
        
    }
    function handleDivClick(){
        if(showModal){
            setshowModal(false);
        }
    }
    function handlePhoneNumberInputChange(value){
        setLoanInputs({...loanInputs, phone: value});
    }
    function handleAgeInputChange(value){
        setLoanInputs({...loanInputs, age: value});
    }
    function handleNameInputChange(value){
        setLoanInputs({...loanInputs, name: value});
    }
    
    return(
         <div onClick={handleDivClick}    className="flex" style={{  flexDirection:"column"}}>
            <h1>{title}</h1>
            <form id='loan-form' style={{ flexDirection:'column' }}>
                <h1>Loan Form</h1>
                <hr></hr>

                <MyComponent inputName="phone" handleChange={handleNameInputChange} value={loanInputs.name} />    

                {/* <label for="name">Name:</label><br></br>
                <input value={loanInputs.name} onChange={(event) => {
                    setLoanInputs({...loanInputs, name: event.target.value});
                }} ></input><br></br> */}



                <MyComponent inputName="phone" handleChange={handlePhoneNumberInputChange} value={loanInputs.phone} />    
                 {/* <label for="phone">Phone Number:</label><br></br>
                <input value={loanInputs.phone} onChange={(event) => {
                    setLoanInputs({...loanInputs, phone: event.target.value});
                }} ></input><br></br> */}
                <MyComponent inputName="AGE" handleChange={handleAgeInputChange} value={loanInputs.age} />    

                {/* <label for="age">Age:</label><br></br>
                <input value={loanInputs.age} onChange={(event) => {
                    setLoanInputs({...loanInputs, age: event.target.value});
                }} ></input><br></br> */}

                <label style={{ marginTop:"5px" }} >Are You an employee?</label><br></br>
                <input type="checkbox" checked={loanInputs.isEmployee} onChange={(event) => {
                    setLoanInputs({...loanInputs, isEmployee: event.target.checked});
                }} ></input><br></br>


                <label >Salary:</label><br></br>
                <select value={loanInputs.salary} onChange={(event) => {
                    setLoanInputs({...loanInputs, salary: event.target.value});
                }}>
                    <option  >less than 500$</option>
                    <option  >500$ - 1000$</option>
                    <option  >more than 1000$</option>
                </select>

                <button className={btnIsDisabled ?"disabled":""}  onClick={handleFormSubmit} disabled={btnIsDisabled} id='submit-loan-btn' style={{ marginTop:"20px" }} >Submit</button>


            </form>
        <Modal errorMessage={errorMessage} isVisible={showModal} />
        </div>
    );
}