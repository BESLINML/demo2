import { useLocation } from "react-router-dom"
import { useState } from "react";


export default function Login(){
   
    const {state}=useLocation();
    const [submited, setSubmited]=useState(false);

    const handlesubmit = (e)=>{
        e.preventDefault();
        setSubmited(true);
    };
   
    return(

    <div className="log" >
        {submited ? (
            <div className="login-af">
            <div className="login-after">
                <h1> 🎉 Application Submitted Successfully</h1>
                
                <h4>Our Team Will Contact You Soon 📞</h4>

            </div>
            </div>
        ):(
            <div className="login">
        <form onSubmit={handlesubmit}>
            <label htmlFor="">Name </label>
            <input type="text" id="name" name="name" required/> 

            <label htmlFor="">Phone Number </label>
            <input type="tel" id="phone" name="phone" required/>  

            <label htmlFor="">Mail ID </label>
            <input type="email" id="email" required/>  

            <label htmlFor="">College Name</label>
            <input type="text" id="collegename"/>  

            <label htmlFor="">Department  </label>
            <input type="text" id="Department" />  

            <label htmlFor="">Year oF Studing  </label>
            <select name="year" id="year">
                <option value="1st Year">1st Year</option>
                <option value="2nd Year"> 2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="Final Year">Final Year</option>
            </select>

            <button type="submit">Submit</button>

        </form>

    
        <div className="login-course">
            {state && (
                <div>
                  <h2>Selected Course</h2>
                  <h5>{state.coursename}</h5>
                  <h5>{state.duration}</h5>
                  <h5>{state.fees}/-</h5>
                </div>
            )}
        </div>
        </div>
       )}
    </div>
    )
}