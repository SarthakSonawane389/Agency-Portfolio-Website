import ProjectCard from "../components/ui/ProjectCard";
function Projects(){
    const Info =[{heading:"Nyay Setu"},{heading:"VS shop"},{heading:"Blog"},{heading:"Portfolio"},{heading:"3d Website"},{heading:"Ecommerce"}]
    return(
        <>
        <h1 style={{margin:"30px 10px"}}>Featured Projects</h1>
        <div className="hidden-scrollbar" style={{ 
          display: "flex",
          gap: "16px",
          overflowX: "auto",
          padding: "10px",
          }}>
            {Info.map((item,index) => (
                <ProjectCard key={index} heading={item.heading} />
            ))}
        </div>
       
        </>
    )
}
export default Projects;