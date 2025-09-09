import style from  '../styles/FilledCard.module.css';
import gajarKaHalwa from '../assets/images/Gajar ka halwa.jpg'

export default function(){
    return(
        <section className={style.filledCart}>
            <button className={`${style.cartProceedBuybtn} ${style.cartBtn}`}>Proceed to Buy (1 item)</button>
            <ul className={style.cartList}>
                <li className={style.cartItems}>
                    <div className={style.itemActionContainer}>
                        <figure>
                            <img src={gajarKaHalwa} alt="cart item image" className={style.itemImage}/>
                            <figcaption className={style.itemBtnContainer}>
                                <div className={style.viceVersaBtnContainer}>
                                    <button className={style.popBtn}>-</button>
                                    <output className={style.btnOutput}>1</output>
                                    <button className={style.pushBtn}>+</button>
                                </div>
                                <button className={`${style.seeMoreLikeThisBtn} ${style.cartBtn}`}>See more like this</button>
                            </figcaption>
                        </figure>
                    </div>
                    <div className={style.itemProperties}>
                        <div className={style.itemTexts}>
                            <h3 className={style.itemName}>Item name how this masde </h3>
                            <h2 className={style.itemPrice}>$23</h2>
                            <p className={style.itemTime}>In <strong style={{color:"cornflowerblue"}}>32 min</strong></p>
                            <p className={style.itemDiscount}>Item discount</p>
                        </div>
                        <div className={style.TextBtnsContainer}>
                            <div className={style.inputBtnConatiner}>
                                <input type="checkbox" name="fast-delivery" id='cartFastDeliveryBtn' className={style.cartFastDeliveryBtn}/>
                                <label htmlFor="cartFastDeliveryBtn">Fast delivery</label>
                            </div>
                            <button className={`${style.delBtn} ${style.cartBtn}`}>Delete</button>
                        </div>
                    </div>
                </li>
            </ul>
            <ul className={style.billDetails}>
                <li className={`${style.billItems} ${style.billSummary}`}>
                    <h3 className={style.billItemsLabel}>Items</h3>
                    <p className={style.billItemsPrice}>$345.0</p>
                </li>
                <li className={`${style.billItems} ${style.billSummary}`}>
                    <h3 className={style.billDeliveryLabel}>Delivery</h3>
                    <p className={style.billDeliveryPrice}>$3</p>
                </li>
                <li className={`${style.billItems} ${style.billSummary}`}>
                    <h3 className={`${style.billTotalLabel}`}>Total</h3>
                    <p className={`${style.billTotalPrice}`}>$348.0</p>
                </li>
                <li className={`${style.billItems} ${style.billSummary}`}>
                    <h3 className={`${style.billDiscountLabel}`}>Promotion Applied</h3>
                    <p className={`${style.billDiscountAmount}`}>$22</p>
                </li>
                <li className={`${style.billOrderTotal} ${style.billSummary}`}>
                    <h3 className={`${style.billOrderTotalLabel}`}>Order Total</h3>
                    <p className={`${style.billOrderTotalAmount}`}>$326.0</p>
                </li>
            </ul>
        </section>
    )
}