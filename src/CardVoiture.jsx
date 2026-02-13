import { Link } from "react-router-dom";

export default function CardVoiture({info}) {
  return (
    <div className='card' style={{width:'18rem'}}>
        <img src={info.image instanceof File ?URL.createObjectURL(info.image) :info.image} alt="error" className='card-img-top h-50 p-1' />
        <div className='card-body'>
            <h5 className='card-title'>{info.Marque}</h5>
            <p className='card-text'>{info.TypeCarburant}</p>
            <p className='card-text'>{info.PrixLocation} DH</p>
            <Link to={`Details/${info.id}`} className="btn btn-outline-primary">Details</Link>
        </div>
    </div>
  )
}
