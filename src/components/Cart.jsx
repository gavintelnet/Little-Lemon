import { useContext } from 'react';
import  style from '../styles/Cart.module.css'
import { Context } from '../store/ContextProvider';
import EmptyCart from './EmptyCart'
import FilledCart from './FilledCart';
export default function Cart(){
    let {setPage} =useContext(Context)
    let cart = 1
    return(
        <>
            {cart===0?
                <EmptyCart/>
                :
                <FilledCart/>
            }
        </>
    )
}