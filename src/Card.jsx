function Card({title,price}){
    return(
        <div style={{border:"3px solid red",height:"100px",width:"200px"}}>
            <h2 style={{textAlign:"center", marginTop:"20px"}}>{title}</h2>
            <p style={{textAlign:"center", marginTop:"20px"}}>{price}</p>
            
        </div>
    )
}
export default Card;
