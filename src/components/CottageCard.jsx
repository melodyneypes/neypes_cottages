function CottageCard({name, image, inclusion, price}){
    return (
        <div className="card">
            <img src={image} alt={name}/>
            <h2>{name}</h2>
            <p>{inclusion}</p>
            <p>{price}</p>
            <button onClick={() => alert(`Booking ${title}...`)}>Book Now</button>
        </div>
    )
}
export default CottageCard;