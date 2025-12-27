import './App.css'
import Layout from './Layout'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import About from './pages/About'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'

function App() {

  const routes = createBrowserRouter([
    {
      path: "/", element: <Layout/>, children: [
        {
          index: true, element: <Home/>
        },
        {path: 'about', element:<About/>},
        {path: 'portfolio', element: <Portfolio/>},
        {path: 'contact', element: <Contact/>},
      ]
    }
  ])


  return (
    <RouterProvider router={routes}/>
  )
}

export default App
