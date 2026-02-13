import { useSelector } from "react-redux"
import CardVoiture from "./CardVoiture"

export default function Voiture() {
    const selector = useSelector(state => state.voiture.voitures)
    return (
        <div className="container">
            <div className="d-flex justify-content-center row gap-2 mt-4">
                <h1 className="ps-5">List des Voiture :</h1>
                {selector.map(e => <CardVoiture info={e} />)}
            </div>
        </div>
    )
}
