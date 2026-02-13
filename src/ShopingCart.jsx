import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { useDispatch, useSelector } from 'react-redux';
import { addShop, deleteAll, deleteShop } from './store/CardShopSlice';
import { useNavigate } from 'react-router-dom';

export default function ShopingCart() {
  const selector = useSelector(state => state.shop.items)
  const dispatch = useDispatch()
  if (selector.length === 0) return <div class="alert alert-danger mt-5 container" role="alert"><h3 className=''>No items in your Shoping Cart 🛒</h3></div>
  return (
    <div className='container d-flex'>
      <div className=" mt-5">
        <h2 className="mb-4">Your Shopping Cart</h2>
        <div className="border rounded p-3 d-flex align-items-center justify-content-between gap-3 shadow-sm bg-white">
          {selector.length > 0 ?
            <div>
              {selector.map(e =>
                <div key={e.id} className="p-3 d-flex align-items-center justify-content-between gap-3 shadow-sm">
                  <div className='d-flex align-items-center justify-content-between gap-3'>
                    <img
                      src={e.image instanceof File ? URL.createObjectURL(e.image) :e.image}
                      alt="Produit"
                      className="rounded"
                      style={{ width: "120px", height: "90px", objectFit: "cover" }}
                    />
                    <div className="flex-grow-1">
                      <h5 className="mb-1">{e.Marque}</h5>
                      <p className="text-muted mb-0">Type Carburant : {e.TypeCarburant}</p>
                      {e.stock<=0? <p className='text-danger'>stock insufison : {e.stock}</p> :<p className='text-muted'>stock : {e.stock}</p>}
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <button className="btn btn-outline-danger btn-sm" onClick={()=>dispatch(deleteShop(e))}>-</button>
                      <span className="fw-bold">{e.quantity}</span>
                      <button className="btn btn-outline-success btn-sm" onClick={() => dispatch(addShop(e))} disabled={e.stock<=0}>+</button>
                    </div>
                    <h5 className="mb-0">{(e.PrixLocation*e.quantity).toLocaleString()}DH</h5>
                    <button className="btn btn-outline-danger btn-sm" onClick={()=>dispatch(deleteAll(e))}>
                      <DeleteOutlineIcon />
                    </button>
                  </div>
                </div>
              )}
            </div>
            : ''
          }
        </div>
      </div>
      <div>
      </div>
    </div>
  )
}
