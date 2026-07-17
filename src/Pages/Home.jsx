import AllCourses from "../Products/AllCourses"
import { Link } from "react-router-dom"


export default function Home(){
    return(
        <div>
            <div className="hero-banner" style={{backgroundImage:"url('/home.png')"}}>
              <div className="hero-content">
                <h1>LAUNCH YOUR CAREER WITH YAZHL CLOUD TECHNOLOGIES</h1>
                <p>Kickstart your career with industry-focused internship programs designed to build practical skills, hands-on experience, and confidence. Learn from experienced mentors, work on real-world projects, and prepare for a successful future in the IT industry.</p>
                <button>Start your Journey</button>
              </div>
                <div className="hero-tab">
                  <div className="hero-t">
                    <i class="bi bi-buildings"></i>
                    <h4>300+ Companies</h4>
                  </div>
                  <div className="hero-t">
                    <i class="bi bi-rocket"></i>
                    <h4>6+ Years of Excellence</h4>
                  </div>
                  <div className="hero-t">
                    <i class="bi bi-people-fill"></i>
                    <h4>2L+ Students Trained</h4>
                  </div>
                  <div className="hero-t">
                    <i class="bi bi-graph-up-arrow"></i>
                    <h4>500+ Placements Every Year</h4>
                  </div>
                </div>
            </div>

            <div className="specials">
                <h2>Why Students Choose Us ?</h2>
                <div className="special-grid">
                <div className="special-card">
                    <h1>💼</h1>
                    <h5>Real-Time Projects</h5>
                </div>
                <div className="special-card">
                    <h1>👨‍🏫</h1>
                    <h5>Expert Mentorship</h5>
                </div>
                <div className="special-card">
                    <h1>📜</h1>
                    <h5>Internship Certificate</h5>
                </div>
                <div className="special-card">
                    <h1>💻</h1>
                    <h5>Hands-on Training</h5>
                </div>
                <div className="special-card">
                    <h1>🎯</h1>
                    <h5>Career Guidance</h5>
                </div>
                <div className="special-card">
                    <h1>🏆</h1>
                    <h5>Placement Assistance</h5>
                </div>
                <div className="special-card" >
                    <h1>🤝</h1>
                    <h5>Industry Exposure</h5>
                </div>
                <div className="special-card">
                    <h1>📚</h1>
                    <h5>Lifetime Learning Resources</h5>
                </div>
                </div>
            </div>
             
             <div className="home-courselist">
                <h1>Our Courses</h1>
            <div className="home-course">
              
                {AllCourses.map((course)=>
                <Link
                key={course.id}
                to={`/Filtercourse/${course.id}`}
                style={{textDecoration:"none", color:"inherit"}}
                >
                    <div className="course-card">
                        <img src={course.photo} alt={course.course} />
                        <h3>{course.course}</h3>
                        <h6>Duration: {course.duration}</h6>
                        <h6>Fees: {course.fees}</h6>
                    </div>
                </Link>
                
                )}
            </div>
            </div>

        </div>
    )
}