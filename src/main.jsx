import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import store from './redux/store.js'
import {Provider} from "react-redux"
import { createBrowserRouter, RouterProvider} from "react-router-dom"
import About from './pages/About.jsx'
import Contatti from './pages/Contatti.jsx'
import Cards from './pages/Cards.jsx'
import Card from './pages/Card.jsx'
import CardNoNavbar from './pages/CardNoNavbar.jsx'
import CardsChildren from './pages/CardsChildren.jsx' 
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contatti",
    element: <Contatti />,
  },
  { 
    path: "/cards",
    element: <Cards />,
  },
   {
    path: "/cards/:cardID",
    element: <Card />,
  },
  {
    path: "/cards-children",              /* con i dettagli nella stessa pagina */
    element: <CardsChildren />,
    children: [
      { 
        path: ":cardID",
        element: <CardNoNavbar /> }  
    ]
  },
 
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
        {/* versione senza il router pagina di entrata      <App /> */}
        <RouterProvider router={router} />     {/* versione con il router */}
    </Provider>
  </StrictMode>,
)
