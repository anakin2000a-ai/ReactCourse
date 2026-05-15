import './FormStyles.css';
import Modal from './Modal';
export default function LoanForm(){
    return(
        <div className="flex" style={{  flexDirection:"column"}}>
            <form id='loan-form' style={{ flexDirection:'column' }}>
                <h1>Loan Form</h1>
                <hr></hr>

                <label for="name">Name:</label><br></br>
                <input  ></input><br></br>

                 <label for="phone">Phone Number:</label><br></br>
                <input  ></input><br></br>

                <label for="age">Age:</label><br></br>
                <input  ></input><br></br>

                <label style={{ marginTop:"5px" }} >Are You an employee?</label><br></br>
                <input type="checkbox"  ></input><br></br>


                <label >Salary:</label><br></br>
                <select>
                    <option  >less than 500$</option>
                    <option  >500$ - 1000$</option>
                    <option  >more than 1000$</option>
                </select>

                <button id='submit-loan-btn' style={{ marginTop:"20px" }} >Submit</button>


            </form>
        <Modal />
        </div>
    );
}