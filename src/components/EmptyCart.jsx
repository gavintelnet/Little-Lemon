import { useContext } from 'react';
import  style from '../styles/EmptyCart.module.css'
import { GiShoppingCart } from "react-icons/gi";
import { Context } from '../store/ContextProvider';
export default function Cart(){
    let {setPage} =useContext(Context)
    return(
        <section className={style.emptyCart}>
            <ul className={style.emptyCartList}>
                <li className={style.emptyCartDetails}>
                    <GiShoppingCart />
                    <h1>Empty Cart</h1>
                    <p>go to <a href="#" data-value="OrderOnline" onClick={setPage}>order online</a> to add items</p>
                </li>
            </ul>
        </section>
    )
}