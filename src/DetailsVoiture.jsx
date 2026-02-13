import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useParams } from "react-router-dom"
import { addShop, deleteShop } from "./store/CardShopSlice"

export default function DetailsVoiture() {
    const { id } = useParams()
    const Selctor = useSelector(state => state.voiture.voitures)
    const Cart = useSelector(state => state.shop.items)
    const dispatch = useDispatch()
    const Voiture = Selctor.find(e => e.id === id)
    const inCart = Cart.find(item => item.id === Voiture.id);
    const [IsOpen, SetIsOpen] = useState(false)
    const HandlAddCart = (e) => {
        e.preventDefault()
        dispatch(addShop(Voiture))
    }
    const HandleDelte = (e) => {
        e.preventDefault()
        dispatch(deleteShop(Voiture))
    }
    return (<>
        <div className="container d-flex justify-content-center">
            <div className="shadow mt-5 w-75 d-flex bg-white p-2 rounded">
                <div className="w-50">
                    <img src={Voiture.image instanceof File ? URL.createObjectURL(Voiture.image) : Voiture.image} height={'200px'} onClick={() => SetIsOpen(true)} className="rounded" /><br />
                    <Link to={'/'} className="btn btn-primary mt-2">Retour a la liste</Link>
                </div>
                <div className="w-50  p-3">
                    <h2>{Voiture.Marque}</h2>
                    <h5>Type de Carburant : {Voiture.TypeCarburant}</h5>
                    <h5>Prix de Location : {Voiture.PrixLocation} DH</h5>
                    <p className="text-muted">Stock : {inCart ? inCart.stock : Voiture.stock}</p>
                    {!inCart ? <button className="btn btn-outline-success" onClick={HandlAddCart}>Ajouter au Panier</button> :
                        <div className="container d-flex mt-2 gap-3">
                            <button className="btn btn-danger px-3" onClick={HandleDelte}>-</button><h5 className="mt-2">{inCart.quantity}</h5><button className="btn btn-success px-3" onClick={HandlAddCart}>+</button>
                        </div>
                    }
                </div>
                {IsOpen && (
                    <div
                        onClick={() => SetIsOpen(false)}
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100vw",
                            height: "100vh",
                            backgroundColor: "rgba(0,0,0,0.8)",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer",
                        }}>p
                        <img src={Voiture.image instanceof File ? URL.createObjectURL(Voiture.image) : Voiture.image} style={{ maxWidth: "90%", maxHeight: "90%" }} />
                    </div>
                )}
            </div>
        </div>
    </>
    )
}
