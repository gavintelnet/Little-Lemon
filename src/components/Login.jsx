import { useState } from 'react'
import style from '../styles/Login.module.css'
export const SignIn = ({handleA}) =>{
    return(
        <>
            <h1 className={style.formLabel}>SIGN-IN</h1>
            <p className={style.formDescription} >enter your login and password!</p>
            <div className={style.formInputsContainer}>
                <input type="email" name="email" id="emailInput" placeholder='Email' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <input type="password" name='password' id='pwd'placeholder='Password' className={style.formInputs} />
            </div>
            <div className={`${style.formInputsContainer}`}>
                <a href="#" className={style.forgotPassword}>Forgot Password?</a>
            </div>
            <div className={style.formInputsContainer}>
                <button type='submit' className={style.loginInbtn}>Login</button>
            </div>
            <div className={`${style.loginWithOthersContainer} ${style.formInputsContainer}`}>
                <ul className={style.loginWithOthersList} >
                    <li className={style.loginWithOther}><a href="#" title='Google login'>Google</a></li>
                    <li className={style.loginWithOther}><a href="#" title='GitHub login'>GitHub</a></li>
                </ul>
            </div>
            <div className={style.formSignOptionsContainer}>
                <p className={style.formSignOption}>Don't have an account? <a href="#" className={style.formSignUp} onClick={()=>handleA('sign-up')}>Sign Up</a></p>
            </div>
        </>
    )
}
export const SignUp = ({handleA}) =>{
    return(
        <>
            <h1 className={style.formLabel}>SIGN-UP</h1>
            <p className={style.formDescription} >enter your details!</p>
            <div className={style.formInputsContainer}>
                <input type="text" name="first name" id="firstName" placeholder='First name' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <input type="text" name="last name" id="LastName" placeholder='Last name' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <input type='tel' name="mobile number" id="mobileNumber" placeholder='Mobile number' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <input type="email" name="email" id="emailInput" placeholder='Email' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <input type="password" name='password' id='pwd'placeholder='Password' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <input type="password" name='re enter password' id='reEnterpwd'placeholder='Re-enter Password' className={style.formInputs} />
            </div>
            <div className={style.formInputsContainer}>
                <button type='submit' className={style.loginInbtn}>Sign Up</button>
            </div>
            <div className={`${style.loginWithOthersContainer} ${style.formInputsContainer}`}>
                <ul className={style.loginWithOthersList} >
                    <li className={style.loginWithOther}><a href="#" title='Google login'>Google</a></li>
                    <li className={style.loginWithOther}><a href="#" title='GitHub login'>GitHub</a></li>
                </ul>
            </div>
            <div className={style.formSignOptionsContainer}>
                <p className={style.formSignOption}>If you have an account? <a href="#" className={style.formSignUp} onClick={()=>handleA('sign-in')}>Sign In</a></p>
            </div>
        </>
    )
}
export default function Login(){

    let [sign ,setSign] = useState('sign-up')
    return(
        <>
            <section className={style.loginFormContainer} >
                <form action="" className={style.loginForm}>
                    {
                        sign === "sign-in"?
                        <SignIn handleA={setSign}/>
                        :
                       <SignUp handleA={setSign}/> 
                    }
                    
                </form>
            </section>
        </>
    )
}