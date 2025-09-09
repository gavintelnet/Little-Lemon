import Header from "./components/Header"
import Home from "./components/Home"
import Footer  from "./components/footer"
import { Context } from "./store/ContextProvider"
import { useContext } from "react"
import AboutUs from "./components/AboutUs"
import Cart from './components/Cart'
import OrderOnline from './components/OrderOnline'
import Reservation from './components/Reservation'
import Login from './components/Login';
function App() {
  let {page}=useContext(Context)
  const renderPageContent =(whichPage)=>{
    switch (whichPage) {
      case "Home":
        return <Home/>
      case "AboutUs":
        return <AboutUs/>
      case "Cart":
        return <Cart/>
      case "OrderOnline":
        return <OrderOnline/>
      case "Reservation":
        return <Reservation/>
      case "Login":
        return <Login/>
      default:
        return <Home/>
    }
  }
  return (
    <>
    <Header/>
    <main>
      {renderPageContent(page)}
    </main>
    <Footer/>
    </>
  )
}
export default App
