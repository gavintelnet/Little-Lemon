import style from '../styles/AboutUs.module.css';
import restaurantImage1 from '../assets/images/restaurant1.jpg';
import restaurantImage2 from '../assets/images/restaurant2.jpg';
export default function AboutUs(){
    return(
        <>
            <section className={style.aboutUs} id={style.aboutUs}>
                <article>
                    <h2>Little Lemon</h2>
                    <h3>Kurukshetra</h3>
                    <p>Discover the soul of Haryana at Little Lemon! Dive into our rustic Haryanvi menu, featuring fresh ingredients, wholesome rotis, and the robust flavors of this incredible region. From sweet delights to hearty meals, we offer the best of Haryanvi cuisine in Kurukshetra.</p>
                </article>
                <figure>
                    <img src={restaurantImage1} alt="Little Lemon backyard design"/>
                    <img src={restaurantImage2} alt="Little lemon interior look"/>
                </figure>
            </section>
        </>
    )
}