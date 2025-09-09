import style from '../styles/OrderOnline.module.css'
import img from '../assets/images/Gajar ka halwa.jpg'
import { FiSearch } from "react-icons/fi";
export default function OrderOnline(){
    return(
        <>
            <h1 className={style.OrderOnlineLabel}>Our Delicious Menu</h1>
            <div className={style.OrderOnlineActions}>
                <form action="/search" method='get' role='search'className={style.searchForm}>
                    <div className={style.searchBarContainer}>
                        <label htmlFor="itemSearch"><FiSearch /></label>
                        <input type="search" name="search bar" id="itemSearch" placeholder='Search in Menu' />
                    </div>
                    <button type='submti' className={style.searchBtn}>Search</button>
                </form>
                <ul className={style.orderOnlineCateogriesList}>
                    <li className={style.cateogries}><button className={`${style.cateogriyBtn} ${style.activeBtn}`}>All</button></li>
                    <li className={style.cateogries}><button className={`${style.cateogriyBtn}`}>Breakfast</button></li>
                    <li className={style.cateogries}><button className={`${style.cateogriyBtn}`}>Lunch</button></li>
                    <li className={style.cateogries}><button className={`${style.cateogriyBtn}`}>Dinner</button></li>
                    <li className={style.cateogries}><button className={`${style.cateogriyBtn}`}>Shakes</button></li>
                    <li className={style.cateogries}><button className={`${style.cateogriyBtn}`}>Deserts</button></li>
            </ul>
            </div>
            <ul className={style.itemsList}>
                <li className={style.items}>
                    <article className={style.itemContainer}>
                        <figure className={style.itemImageContainer}>
                            <img src={img} alt="gajar ka halwa" className={style.itemImage} />
                        </figure>
                        <div className={style.itemDetails}>
                            <h3 className={style.itemName}>Item Name</h3>
                            <p className={style.itemDescription}>Item Description</p>
                            <h2 className={style.itemPrice}>&#8377;220</h2>
                            <p className={style.itemRating}>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                            </p>
                            <p className={style.itemDeliveryTime}>Deliver in <strong>31 min</strong></p>
                            <p className={style.itemDiscount}>34% off</p>
                            <button className={style.cartBtn}>Add to Cart</button>
                        </div>
                    </article>
                </li>
                <li className={style.items}>
                    <article className={style.itemContainer}>
                        <figure className={style.itemImageContainer}>
                            <img src={img} alt="gajar ka halwa" className={style.itemImage} />
                        </figure>
                        <div className={style.itemDetails}>
                            <h3 className={style.itemName}>Item Name</h3>
                            <p className={style.itemDescription}>Item Description</p>
                            <h2 className={style.itemPrice}>&#8377;220</h2>
                            <p className={style.itemRating}>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                            </p>
                            <p className={style.itemDeliveryTime}>Deliver in <strong>31 min</strong></p>
                            <p className={style.itemDiscount}>34% off</p>
                            <button className={style.cartBtn}>Add to Cart</button>
                        </div>
                    </article>
                </li>
                <li className={style.items}>
                    <article className={style.itemContainer}>
                        <figure className={style.itemImageContainer}>
                            <img src={img} alt="gajar ka halwa" className={style.itemImage} />
                        </figure>
                        <div className={style.itemDetails}>
                            <h3 className={style.itemName}>Item Name</h3>
                            <p className={style.itemDescription}>Item Description</p>
                            <h2 className={style.itemPrice}>&#8377;220</h2>
                            <p className={style.itemRating}>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                            </p>
                            <p className={style.itemDeliveryTime}>Deliver in <strong>31 min</strong></p>
                            <p className={style.itemDiscount}>34% off</p>
                            <button className={style.cartBtn}>Add to Cart</button>

                        </div>
                    </article>
                </li>
                <li className={style.items}>
                    <article className={style.itemContainer}>
                        <figure className={style.itemImageContainer}>
                            <img src={img} alt="gajar ka halwa" className={style.itemImage} />
                        </figure>
                        <div className={style.itemDetails}>
                            <h3 className={style.itemName}>Item Name</h3>
                            <p className={style.itemDescription}>Item Description</p>
                            <h2 className={style.itemPrice}>&#8377;220</h2>
                            <p className={style.itemRating}>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                                <i className="bi bi-star-fill"></i>
                            </p>
                            <p className={style.itemDeliveryTime}>Deliver in <strong>31 min</strong></p>
                            <p className={style.itemDiscount}>34% off</p>
                            <button className={style.cartBtn}>Add to Cart</button>
                        </div>
                    </article>
                </li>
            </ul>
        </>
    )
}