import Services from "../Sections/Services";
import About from "./About";
import Projects from "./Projects";
function Home(){
    return(
        <>
        <div style={{height:"442px",display:"flex",flexDirection:"column",alignItems:"center",paddingTop:"140px"}} >
            <h1 style={{fontSize:"70px",width:"600px",lineHeight:"1"}}>Designed to grow with you.</h1>
            <button>Contact us</button>
        </div>
         <div style={{width:"full",height:"800px",marginTop:"0px",padding:"10px 10px"}}>
             <Services />
        </div>
        <div style={{width:"full",height:"450px",marginTop:"15px",padding:"10px 10px"}}>
             <Projects />
        </div>
        <div style={{marginTop:"50px"}}>
            <About/>
        </div>
        </>
    )
}
export default Home;