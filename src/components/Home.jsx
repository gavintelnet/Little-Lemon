import dish from '../assets/images/dish.png';
import jucies from '../assets/images/jucies.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import cholaBhature from '../assets/images/chola bhature.jpg';
import gulabJamun from '../assets/images/gulab jamun.jpg';
import gajarKaHalwa from '../assets/images/Gajar ka Halwa.jpg'
import style from '../styles/Home.module.css';
import customer1 from '../assets/customer/niko bellic.jpg';
import customer2 from '../assets/customer/tommy vercitti.jpg';
import customer3 from '../assets/customer/franklin.jpg';
import customer4 from '../assets/customer/claude.png';
import customer5 from '../assets/customer/cj.jpg';
import AboutUs from './AboutUs';
export default function Home(){
    return(
        <>
            <section className={style.homePageHeroBox}>
                <article className={style.homePageHeroArticle}>
                    <h1>
                        Little Lemon <span id={style.homePageHeroBlinkText}>_</span>
                    </h1>
                    <h2>
                        Kurukshetra
                    </h2>
                    <div className={style.homePageHeroArticleTextConatiner}>
                        <p>
                            Your new destination for authentic, traditional Haryana cuisine in the beautiful and cultured City. 
                        </p>
                        <figure className={style.homePageHeroImagesContainer}>
                            <img src={dish} alt="big thaali dish image" className={style.homePageHeroImages} />
                            <img src={jucies} alt="jucies image" className={style.homePageHeroImages} />
                        </figure>
                    </div>
                    <button className={style.homePageHeroArticleBookBtn}>Book a Table</button>
                </article>
            </section>
            <section className={style.mostLikedDishesBox}>
                    <h2 className={style.mostLikedDishesBoxlabel}>Most Liked Dishes</h2>
                    <hr />
                    <ul className={style.mostLikedDishesCards}>
                        <li className={style.likedDishes}>
                            <figure className={style.likedDish}>
                                <img src={gajarKaHalwa} alt="A bowl of Gajrela dessert made with carrots and milk" />
                                <figcaption className={style.dishDetail}>
                                    <h3 className={style.dishName}>Gajrela </h3>
                                    <p className={style.dishDescription}>A sweet Indian dessert made by placing grated carrots in a pot containing a specific amount of water, milk, sugar, and cardamom and then cooking with ghee while stirring regularly.</p>
                                    <p className={style.dishRating}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </p>
                                    <p className={style.dishPrice}>&#8377;220</p>
                                    <p className={style.dishDelivery}>FREE delivery <strong>31 min</strong></p>
                                    <button className={style.cartBtn}>Add to Cart</button>
                                </figcaption>
                            </figure>
                        </li>
                        <li className={style.likedDishes}>
                            <figure className={style.likedDish}>
                                <img src={gulabJamun} alt="" />
                                <figcaption className={style.dishDetail}>
                                    <h3 className={style.dishName}>Rasgulla</h3>
                                    <p className={style.dishDescription}>A popular South Asian dessert made of deep-fried balls of milk solids (or milk powder) soaked in a fragrant, sweet rose-flavored sugar syrup.</p>
                                    <p className={style.dishRating}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </p>
                                    <p className={style.dishPrice}>&#8377;220</p>
                                    <p className={style.dishDelivery}>FREE delivery <strong>31 min</strong></p>
                                    <button className={style.cartBtn}>Add to Cart</button>
                                </figcaption>
                            </figure>
                        </li>
                        <li className={style.likedDishes}>
                            <figure className={style.likedDish}>
                                <img src={cholaBhature} alt="" />
                                <figcaption className={style.dishDetail}>
                                    <h3 className={style.dishName}>Chhole bhature</h3>
                                    <p className={style.dishDescription}>A popular North Indian dish featuring spicy, tangy chickpea curry (chole) served with deep-fried, leavened bread (bhature), often accompanied by onions and chutney.</p>
                                    <p className={style.dishRating}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </p>
                                    <p className={style.dishPrice}>&#8377;220</p>
                                    <p className={style.dishDelivery}>FREE delivery <strong>31 min</strong></p>
                                    <button className={style.cartBtn}>Add to Cart</button>
                                </figcaption>
                            </figure>
                        </li>
                         <li className={style.likedDishes}>
                            <figure className={style.likedDish}>
                                <img src={gajarKaHalwa} alt="A bowl of Gajrela dessert made with carrots and milk" />
                                <figcaption className={style.dishDetail}>
                                    <h3 className={style.dishName}>Gajrela </h3>
                                    <p className={style.dishDescription}>A sweet Indian dessert made by placing grated carrots in a pot containing a specific amount of water, milk, sugar, and cardamom and then cooking with ghee while stirring regularly.</p>
                                    <p className={style.dishRating}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </p>
                                    <p className={style.dishPrice}>&#8377;220</p>
                                    <p className={style.dishDelivery}>FREE delivery <strong>31 min</strong></p>
                                    <button className={style.cartBtn}>Add to Cart</button>
                                </figcaption>
                            </figure>
                        </li>
                    </ul>
            </section>
            <section className={style.customerFeedbacksBox}>
                <h2 className={style.customerFeedbacksLabel}>Customers Feedbacks</h2>
                <ul className={style.customerFeedbacksCard}>
                    <li className={style.cutomerFeedbacks}>
                        <figure className={style.customerFeedback}>
                            <img src={customer1} alt="Customer Niko Bellic Image"/>
                            <figcaption className={style.customerFeedbackDetail}>
                                <h2 className={style.customerName}>Niko Bellic</h2>
                                <h3 className={style.feedbackLabel}>Review</h3>
                                <p className={style.feedbackText}>Delicious food served in a cozy ambiance, great experience.</p>
                                <p className={style.feedbackReview}>
                                    Rating:
                                    <span className={style.feedbackStar}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </span>
                                </p>
                            </figcaption>
                        </figure>
                    </li>
                     <li className={style.cutomerFeedbacks}>
                        <figure className={style.customerFeedback}>
                            <img src={customer2} alt="Customer Tommy Vercitti Image"/>
                            <figcaption className={style.customerFeedbackDetail}>
                                <h2 className={style.customerName}>Tommy Vercitti</h2>
                                <h3 className={style.feedbackLabel}>Review</h3>
                                <p className={style.feedbackText}>Delicious food served in a cozy ambiance, great experience.</p>
                                <p className={style.feedbackReview}>
                                    Rating:
                                    <span className={style.feedbackStar}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </span>
                                </p>
                            </figcaption>
                        </figure>
                    </li>
                     <li className={style.cutomerFeedbacks}>
                        <figure className={style.customerFeedback}>
                            <img src={customer3} alt="Customer Franklin Image"/>
                            <figcaption className={style.customerFeedbackDetail}>
                                <h2 className={style.customerName}>Franklin</h2>
                                <h3 className={style.feedbackLabel}>Review</h3>
                                <p className={style.feedbackText}>Delicious food served in a cozy ambiance, great experience.</p>
                                <p className={style.feedbackReview}>
                                    Rating:
                                    <span className={style.feedbackStar}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </span>
                                </p>
                            </figcaption>
                        </figure>
                    </li>
                     <li className={style.cutomerFeedbacks}>
                        <figure className={style.customerFeedback}>
                            <img src={customer4} alt="Customer Cluade Image"/>
                            <figcaption className={style.customerFeedbackDetail}>
                                <h2 className={style.customerName}>Claude</h2>
                                <h3 className={style.feedbackLabel}>Review</h3>
                                <p className={style.feedbackText}>Delicious food served in a cozy ambiance, great experience.</p>
                                <p className={style.feedbackReview}>
                                    Rating:
                                    <span className={style.feedbackStar}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </span>
                                </p>
                            </figcaption>
                        </figure>
                    </li>
                     <li className={style.cutomerFeedbacks}>
                        <figure className={style.customerFeedback}>
                            <img src={customer5} alt="Customer CJ Image"/>
                            <figcaption className={style.customerFeedbackDetail}>
                                <h2 className={style.customerName}>Cj</h2>
                                <h3 className={style.feedbackLabel}>Review</h3>
                                <p className={style.feedbackText}>Delicious food served in a cozy ambiance, great experience.</p>
                                <p className={style.feedbackReview}>
                                    Rating:
                                    <span className={style.feedbackStar}>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                        <i className="bi bi-star-fill"></i>
                                    </span>
                                </p>
                            </figcaption>
                        </figure>
                    </li>
                </ul>
            </section>
            <AboutUs></AboutUs>
        </>
    )
}