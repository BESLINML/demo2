import AllCourses from "./AllCourses";
import { useParams } from "react-router-dom";
import Login from "../Pages/Login";
import { Link } from "react-router-dom";


export default function Filtercourse(){
    const {id}=useParams();

    const course=AllCourses.find((item)=>item.id===Number(id));

    if(!course){
        return(
            <h2>Course not found</h2>
        )
    }

    return(
        <div className="filtercourse">
            <div className="filter-bg" style={{backgroundImage:`url(${course.bgimage})`}}>
               <h1>{course.course}</h1>
               <div className="filter-bgcont">
                  <h5>Duration : {course.duration}</h5>
                  <h5>Qualification : {course.eligibility}</h5>
                  
                </div>
            </div>
            <div className="filter-content">
                <h4>Skill Covered : </h4>
                {course.skillcovered.map((skill,index)=>(
                    <h5 key={index}>{skill}</h5>
                ))}
                <h3>Description : </h3>
                <p>{course.summary}</p>
                <div className="filter-last">
                  <h4>Total Fees : {course.fees}/-</h4>
                  
                  <Link to="/Login"
                  state={{
                    coursename:course.course,
                    duration:course.duration,
                    fees:course.fees
                  }}>
                  <button>Apply Now</button>
                  </Link>
                </div>
            </div>
        </div>

    );
}