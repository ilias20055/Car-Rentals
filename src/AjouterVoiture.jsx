import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addVoiture } from "./store/voitureSlice"

export default function AjouterVoiture() {
    const [data, SetData] = useState({})
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [id, SetId] = useState(false)
    const SelectorId = useSelector(state => state.voiture.voitures.find(e => e.id === id))
    const HandlChange = (e) => {
        const { value, files, name } = e.target
        if (name === 'image') {
            SetData({ ...data, [name]: files[0] })
        } else {
            SetData({ ...data, [name]: value })
        }
        if (name === 'id') {
            SetId(value)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(addVoiture(data))
        navigate('/')
    }
    return (
        <div className="container">
            <div>
                <h2>Ajouter une nouvelle voiture :</h2>
            </div>
            <div className="mt-3 d-flex justify-content-center">
                <div className="shadow rounded mt-3 w-75 px-5 pt-3 pb-3">
                    <div className="d-flex flex-column gap-2 mb-2">
                        <label className="fw-bold">id:</label>
                        <input type="text" className="form-control" name="id" onChange={HandlChange} />
                        {SelectorId && <p className="text-danger small">Cet id deja exists dans la base de donner</p>}
                    </div>

                    <div className="d-flex flex-column gap-2 mb-2">
                        <label className="fw-bold">Marque:</label>
                        <input type="text" className="form-control" name="Marque" onChange={HandlChange} />
                    </div>
                    <div className="d-flex flex-column gap-2 mb-2">
                        <label className="fw-bold">Type de carburant:</label>
                        <div className="form-check">
                            <input type="radio" value="Disel" className="form-check-input" name="TypeCarburant" onChange={HandlChange} />
                            <label className="form-check-label" htmlFor="Disel">Disel</label>
                        </div>
                        <div className="form-check">
                            <input type="radio" value="Essence" className="form-check-input" name="TypeCarburant" onChange={HandlChange} />
                            <label className="form-check-label" htmlFor="Essence">Essence</label>
                        </div>
                    </div>
                    <div className="d-flex flex-column gap-2 mb-2">
                        <label className="fw-bold">Prix de location:</label>
                        <input type="text" className="form-control" name="PrixLocation" onChange={HandlChange} />
                    </div>
                    <div className="d-flex flex-column gap-2 mb-2">
                        <label className="fw-bold">Image:</label>
                        <input type="file" className="form-control" name="image" onChange={HandlChange} />
                    </div>
                </div>

            </div>
            <div className="mt-3 d-flex justify-content-center">
                {SelectorId || !id ? <button className="btn btn-primary w-75" disabled>Ajouter</button> : <button className="btn btn-primary w-75" onClick={handleSubmit}>Ajouter</button>}
            </div>
        </div>

    )
}
