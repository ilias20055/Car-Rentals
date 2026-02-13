import { Provider } from 'react-redux'
import { VoitureStore } from './store/VoitureStore'
import Voiture from './Voiture'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DetailsVoiture from './DetailsVoiture'
import Nav68 from './nav68'
import AjouterVoiture from './AjouterVoiture'
import DeleteVoiture from './DeleteVoiture'
import ShopingCart from './ShopingCart'

export default function Main99() {
  return (
    <Provider store={VoitureStore}>
      <BrowserRouter>
        <Nav68 />
        <Routes>
          <Route path={'/'} element={<Voiture />} />
          <Route path={'/ShopingCart'} element={<ShopingCart />} />
          <Route path={'/add'} element={<AjouterVoiture />} />
          <Route path={'delete'} element={<DeleteVoiture />} />
          <Route path={'/Details/:id'} element={<DetailsVoiture />} />
        </Routes>
      </BrowserRouter>

    </Provider>
  )
}
