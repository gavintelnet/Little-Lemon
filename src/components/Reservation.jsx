import style from '../styles/Reservation.module.css'
import img1 from '../assets/images/indoor.jfif'
import img2 from  '../assets/images/bar.jpg'
import { MdTableRestaurant } from "react-icons/md";
export default function Reservation(){
    return(
        <section className={style.formConatiner}>
            <form className={style.reservationForm}>
                <div className={style.inputsOutsideConatiner}>
                    <h1 className={style.formLabel}>Table Reservation</h1>
                    <div className={style.formInputsContainer}>
                        <p className={`${style.reservationFormLabels}`}>Seating Preference</p>
                        <div className={style.seatingInputsConatiner}>
                            <div className={style.radioInputsContainer}>
                                <label htmlFor="indoorSeating" className={style.reservationFormRadioLabels}>Indoor Seating</label>
                                <input type="radio" id='indoorSeating' name='seating-preference' className={style.reservationFormRadioInputs} />
                            </div>
                            <div className={style.radioInputsContainer}>
                                <label htmlFor="outdoorSeating" className={style.reservationFormRadioLabels}>Outdoor Seating</label>
                                <input type="radio" id='outdoorSeating' name='seating-preference' className={style.reservationFormRadioInputs} />
                            </div>
                            <div className={style.radioInputsContainer}>
                                <label htmlFor="noPreference" className={style.reservationFormRadioLabels}>No Preference</label>
                                <input type="radio" id='noPreference' name='seating-preference' className={style.reservationFormRadioInputs} />
                            </div>
                        </div>
                    </div>
                    <div className={style.formInputsContainer}>
                        <label htmlFor="select-date" className={style.reservationFormLabels}>select date</label>
                        <input type="date" name="date input" id="select-date"  className={style.reservationFormInputs} />
                    </div>
                    <div className={style.formInputsContainer}>
                        <label htmlFor="select-time" className={style.reservationFormLabels}>select time</label>
                        <input type="time" name="time input" id="select-time" className={style.reservationFormInputs} />
                    </div>
                    <div className={style.formInputsContainer}>
                        <label htmlFor="selectTable" className={style.reservationFormLabels}>select table</label>
                        <select name="category" id="selectTable" className={style.reservationFormInputs} >
                            <option value disabled selected>table type</option>
                            <optgroup label="For Couples" className={style.reservationFormInputs}>
                                <option value="Booths">Booths</option>
                                <option value="High-top-table">High Top Table</option>
                                <option value="Bar-seating">Bar Seating </option>
                            </optgroup>
                            <optgroup label="For Families" className={style.reservationFormInputs}>
                                <option value="Round">Round Table</option>
                                <option value="Square">Square Table</option>
                                <option value="Bench">Bench Seating</option>
                                <option value="Communal">Communal Table</option>
                            </optgroup>
                            <optgroup label='Other Options' className={style.reservationFormInputs}>
                                <option value="Loose-seating">Loose Seating</option>
                                <option value="Private-dining">Private Dining</option>
                            </optgroup>
                        </select>
                    </div>
                    <div className={style.formInputsContainer}>
                            <figure className={style.formImageContainer}>
                                <img src={img1} alt="" className={style.reservationImg} />
                                <img src={img2} alt="" className={style.reservationImg}/>
                            </figure>
                </div>
                </div>
                <div className={`${style.submitBtnConatiner}`}>
                    <button type='submit' className={`${style.bookBtn}`}>Book Now</button>
                </div>
            </form>
        </section>
    )
}