import Card from "../components/ui/Card";
function Services(){
    const Details =[
        {heading:"Modern React Websites",sub:"We build fast, responsive, and scalable React websites optimized for performance, accessibility, and real-world usage across all devices.",classname:"ri-code-s-slash-line"},
        {heading:"Advanced UI Animations & Interactions",sub:"Motions that brings interfaces to life,Smooth interactions without performance cost.",classname:"ri-magic-line"},
        {heading:"3D  Experiences & visuals",sub:"Interactive 3D models and immersive visuals to make your product stand out and feel cutting-edge.",classname:"ri-bard-fill"},
        {heading:"End-to-End Backend Development",sub:"From authentication to scalable APIs, we handle complete backend architecture.",classname:"ri-server-line"},
        {heading:"Microservices & System Architecture",sub:"We design modular, scalable backend systems that grow with your business.",classname:"ri-node-tree"},
        {heading:"Deployment & Optimization",sub:"We deploy, optimize, and monitor your product for speed, stability, and scalability.",classname:"ri-rocket-line"}
    ]
    return (
        <>
        <div style={{fontWeight:"bold",fontSize:"30px",margin:"0 30px"}}>Our Services</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"30px"}}>
           {Details.map((item, index) => (
          <Card
            key={index}
            heading={item.heading}
            sub={item.sub}
            classname={item.classname}
          />
        ))}
        </div>
        
        </>
    )
    
}
export default Services;