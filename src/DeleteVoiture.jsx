import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { deleteVoiture } from './store/voitureSlice'

export default function DeleteVoiture() {
    const selector=useSelector(state=>state.voiture.voitures)
    const [marque,SetMarque]=useState()
    const dispatch=useDispatch()
    const navigate=useNavigate()
    const HandleDelete=()=>{
        dispatch(deleteVoiture({Marque:marque}))
        navigate('/')
    }
    return (
    <div className='container mt-2'>
        <h2>Supprimer une voiture :</h2>
        <div className='mt-3  d-flex ms-4 gap-2'>
            <h5>Choisissez une voiture : </h5>
            <select className='form-control w-25' onChange={(e)=>SetMarque(e.target.value)}>
                <option value="">choisir une voiture</option>
                {selector.map(e=><option value={e.Marque}>{e.Marque}</option>)}
            </select>
            {marque ?<button className='btn btn-danger' onClick={HandleDelete}>Supprimer</button>:<button className='btn btn-danger' disabled>Supprimer</button>}
        </div>

    </div>
  )
}
