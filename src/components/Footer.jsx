import style from '../styles/Footer.module.css';
import footerLogo from '../assets/footer_Logo.png'
import { useState } from 'react';
import { Context } from '../store/ContextProvider';
import { useContext } from 'react';
export default function Footer(){
  let {page,setPage} =  useContext(Context)
    return(
        <footer>
            <div className={style.backOnTopButtonBox} >
                < button type='submit'aria-label="Back to top" onClick={()=>{
                        const scroller =
                        document.querySelector(`.${style.homePage}`) || // Home page wrapper
                        document.getElementById("root") ||              // app root
                        document.scrollingElement; 
                        scroller.scrollTo({top:0,behavior:'smooth'})
                    }}
                >
                    <i className="bi bi-arrow-up "></i>
                    <span>back on top</span>
                </button>
            </div>
            <section className={style.mainFooter}>
                <section className={style.footerLogoContainer}>
                    <figure>
                        <img src={footerLogo} alt="Little Lemon Logo" />
                        <figcaption>&#169; copyright - 2025</figcaption>
                    </figure>
                </section>
                <section className={style.footerMainNavLinks}>
                    <p className={style.footerLabels}>Navigation Links</p>
                    <ul className={style.footerLinksTextContainerBox}>
                        <li className={style.footerLinksContainer}><a href='#' data-value="Home"  onClick={setPage} className={style.footerLinks}>Home</a></li>
                        <li className={style.footerLinksContainer}><a href='#' data-value="AboutUs" onClick={setPage} className={style.footerLinks}>About</a></li>
                        <li className={style.footerLinksContainer}><a href='#' data-value="Cart" onClick={setPage} className={style.footerLinks}>Cart</a></li>
                        <li className={style.footerLinksContainer}><a href='#' data-value="OrderOnline" onClick={setPage} className={style.footerLinks}>Order Online</a></li>
                        <li className={style.footerLinksContainer}><a href='#' data-value="Reservation" onClick={setPage} className={style.footerLinks}>Reservation</a></li>
                        <li className={style.footerLinksContainer}><a href='#' data-value="Login" onClick={setPage} className={style.footerLinks}>Login</a></li>
                    </ul>
                </section>
                <section className={style.footerContactUsLink}>
                    <p className={style.footerLabels}>Contact Us</p>
                    <ul className={style.footerLinksTextContainerBox}>
                        <li className={style.footerContactUsText}><strong>Address:- </strong>
                            Near New Bus Stand, kurukeshetra,
                            haryana
                        </li>
                        <li className={style.footerContactUsText}><strong>Phone:- </strong>+121221-092</li>
                        <li className={style.footerContactUsText}><strong>Gmail:- </strong>litleLemon@gmail.com</li>
                    </ul>
                </section>
                <section className={style.footerSocialMediaLink}>
                    <p className={style.footerLabels}>Social Media Links</p>
                    <ul className={style.footerLinksTextContainerBox}>
                        <li className={style.footerLinksContainer}><a href="https://github.com/BruceWayne-code/Coursera/tree/main/Peer%20Graded%20Assignments/UX%20and%20UI/Little%20Lemon" target='_blank' className={style.footerLinks}>GitHub</a></li>
                    </ul>
                </section>
            </section>
        </footer>
    )
}