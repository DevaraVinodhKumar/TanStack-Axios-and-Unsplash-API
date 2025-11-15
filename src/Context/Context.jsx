import { useEffect } from "react";
import { createContext, useContext, useState } from "react";

//create context
export const AppContext = createContext();

//This is function for theme
const getInitialMode = () => {
    //This matchMedia is window function
    const preferDarkMode = window.matchMedia("(prefers-color-scheme:dark)").matches;

    const storedDarkMode = localStorage.getItem('darkTheme');

    if(storedDarkMode === null){
        return preferDarkMode;
    }

    return storedDarkMode === 'true';

}

//provider
export const AppProvider = ({children}) => {
    const [isDarkThem,setIsDarkThem] = useState(getInitialMode());
    const [searchTerm,setSearchTerm] = useState('cat');
    //function for toggleTheme
    const toggleDarkTheme = () => {
        const newDarkTheme = !isDarkThem;
        setIsDarkThem(newDarkTheme);

        //Store to localStorage here 'darkThem' is key
        localStorage.setItem('darkThem',newDarkTheme);
    }
 
    //React willNot handle directly Dom elements, so that's why i am using useEffect here.
    useEffect(() => {
        document.body.classList.toggle("dark-theme",isDarkThem);
    },[isDarkThem])

    return(
        <AppContext.Provider value={{isDarkThem,toggleDarkTheme,setSearchTerm,searchTerm}}>
            {children}
        </AppContext.Provider>
    )
}


//Here I'm exporting Globally
export const useGlobalContext = () => useContext(AppContext);