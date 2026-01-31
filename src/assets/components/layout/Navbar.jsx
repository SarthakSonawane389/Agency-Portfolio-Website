import { Link } from "react-router-dom";
function Navbar(){
    return (
        <nav style={{width:"full",height:"80px"}}> 
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 18px",margin:"10px 20px",borderRadius:"30px",border:"1px solid black"}} >
            <strong>SV Technologies</strong>
            <div style={{display:"flex",justifyContent:"center",gap:"20px"}}>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/projects">Projects</Link>
            </div>
        </div>
        </nav>
    );
}
export default Navbar;