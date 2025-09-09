import { useContext, useState } from 'react'
import  Logo from '../assets/Logo.svg'
import style from '../styles/Header.module.css'
import { CiMenuBurger } from "react-icons/ci";
import { IoIosHome } from "react-icons/io";
import { FcAbout } from "react-icons/fc";
import { GiShoppingCart } from "react-icons/gi";
import { Context } from '../store/ContextProvider'
import { BsTelephoneForwardFill } from "react-icons/bs";
import { TiShoppingCart } from "react-icons/ti";
import { FaCalendarAlt } from "react-icons/fa";
import { IoLogIn } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
const Header = (ev) =>{
    let[menuButton , setMenuButton] = useState('show')
    const handleMenuButton = (str) =>{
        setMenuButton(str);
    }
   let {page,setPage,menuButtonStyle,handleMenuButtonStyle} = useContext(Context)
    return(
        <header className={style.mainHeader}>
            <figure id={style.mainHeaderLogo}>
                <img src={Logo} alt="Littile Lemon Logo" />
            </figure>
            <nav id={style.mainHeaderMenuListContainer}>
                {menuButtonStyle === "show"?
                <CiMenuBurger className={style.headerMenuButton} onClick={()=>handleMenuButtonStyle('cross')}/>:
                <FaTimes className={style.headerMenuButton} onClick={()=>handleMenuButtonStyle('show')}/>
                }
                <ul id={menuButtonStyle === 'cross'?style.showHeaderMainMenuList:""} className={style.mainHeaderMenuList}>
                    <li className={style.mainHeaderMenuListItems} id={page === "Home" ? style.activeLink : ""}><a href='#' data-value="Home"  onClick={setPage} ><IoIosHome className={style.menuIcons}/>Home</a></li>
                    <li className={style.mainHeaderMenuListItems} id={page === "AboutUs" ? style.activeLink : ""}><a href='#' data-value="AboutUs" onClick={setPage}><FcAbout className={style.menuIcons}/>About</a></li>
                    <li className={style.mainHeaderMenuListItems} id={page === "Cart" ? style.activeLink : ""}><a href='#' data-value="Cart" onClick={setPage}><TiShoppingCart className={style.menuIcons}/>Cart</a></li>
                    <li className={style.mainHeaderMenuListItems} id={page === "OrderOnline" ? style.activeLink : ""}><a href='#' data-value="OrderOnline" onClick={setPage}><BsTelephoneForwardFill className={style.menuIcons} />Order Online</a></li>
                    <li className={style.mainHeaderMenuListItems} id={page === "Reservation" ? style.activeLink : ""}><a href='#' data-value="Reservation" onClick={setPage}><FaCalendarAlt className={style.menuIcons} />Reservation</a></li>
                    <li className={style.mainHeaderMenuListItems} id={page === "Login" ? style.activeLink : ""}><a href='#' data-value="Login" onClick={setPage}><IoLogIn className={style.menuIcons} />Login</a></li>
                </ul>
            </nav>
        </header>
    )
}
export default Header;