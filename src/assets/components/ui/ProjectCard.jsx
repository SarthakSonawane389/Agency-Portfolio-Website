function ProjectCard({heading}){
    return(
        <div>
         <div  style={{height:"330px",width:"300px",border:"1px solid black",borderRadius:"20px",margin:"10px 20px",padding:"10px",flexShrink:"0"}}>
            <img style={{objectFit:"cover",height:"150px",width:"300px"}} src="https://plus.unsplash.com/premium_photo-1752497523879-b56ea12fc3e8?w=600&auto=format&fit=crop&q=60" alt="" />
            <h2>{heading}</h2>
            <p style={{lineHeight:"1"}}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae quibusdam blanditiis ipsum excepturi officiis dolore repudiandae, cumque voluptates hic reprehenderit.</p>
            <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                <button>Visit</button>
                <button>Github</button>
            </div>
         </div>
        </div>
    )
}
export default ProjectCard;