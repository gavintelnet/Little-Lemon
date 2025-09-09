import { createContext, useState } from "react";
export const Context = createContext({
    page:"",
    menuButtonStyle:"",
    handleMenuButtonStyle:()=>{},
    setPage:()=>{}
})
export default function ContextProvider(props){
    const [page,setSelectedPage] = useState("Home");
    const [menuButtonStyle,setMenuButtonStyle]=useState('show');
    const handleMenuButtonStyle = (style) =>{
        setMenuButtonStyle(style)
    }
    const setPage =(ev)=>{
        setSelectedPage(ev.currentTarget.dataset.value)
        setMenuButtonStyle('show')
}
    return(
        <Context.Provider value={
            {
                page,
                setPage,
                menuButtonStyle,
                handleMenuButtonStyle,
            }
        }>
            {props.children}
        </Context.Provider>
    )
}