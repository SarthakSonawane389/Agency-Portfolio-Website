function Card({heading,sub,classname}){
    return (
        <div style={{height:"330px", width:"290px",border:"1px solid black",margin:"30px 30px",borderRadius:"20px"}}>
            
            <div style={{padding:"20px",lineHeight:"1"}}>
         <i style={{}} class={classname}></i>
            <h1>{heading}</h1>
            <h3 style={{fontWeight:"normal",paddingBottom:"10px",fontsize:"medium"}}>{sub}</h3>
            <button style={{borderRadius:"10px",width:"100px",height:"30px",border:"none"}}>Get Started</button>
            </div>
        </div>
    )
}
export default Card;