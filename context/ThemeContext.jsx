import { createContext,useState ,useEffect} from "react";


// create a context for the theme
export const ThemeContext = createContext();


// create a provider component
export const ThemeProvider = ({children}) =>{

    const [theme,setTheme] = useState(false);

    const handleToggleChangeTheme = () => {
        setTheme( prev => !prev);
    }

    return (
        <ThemeContext.Provider value={{theme,handleToggleChangeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}


