import { Link } from "react-router-dom";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useSelector } from "react-redux";

export default function Nav68() {
    const selector=useSelector(state=>state.shop.items)
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container-fluid d-flex justify-content-between">
                <div>
                    <Link to="/" style={{ fontSize: '25px' }} className="navbar-brand">
                        HAJZ.ma
                    </Link>
                </div>
                <div>
                    <ul className="navbar-nav align-items-center">
                        <li className="nav-item">
                            <Link to="/add" className="nav-link">
                                Ajouter Voiture
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/delete" className="nav-link">
                                Supprimer Voiture
                            </Link>
                        </li>
                        <li className="nav-item text-white ms-3">
                            <Link to={'/ShopingCart'} className="btn btn-outline-primary d-flex">
                                <ShoppingCartIcon />
                                <div className="text-danger">{selector.length}</div>
                            </Link>
                            
                        </li>
                    </ul>
                </div>

            </div>
        </nav>
    );
}
