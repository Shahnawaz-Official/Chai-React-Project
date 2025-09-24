import React, { useState } from 'react'
import { ThemeProvider } from './context/Theme'

function App() {
 const {themeMode, setthemeMode} = useState("light")

 const darkTheme = ()=> {
  setthemeMode("ligth")
 }
 const lightTheme = ()=> {
  setthemeMode("dark")
 }
 useEffect(() => {
     const removeBg = document.querySelector("html").classList.remove("light","dark");
     const addBg = document.querySelector("html").classList.add(themeMode)
 }, [themeMode])
 
  return (
    <ThemeProvider value={{themeMode ,darkTheme,lightTheme}}>
    <div className='flex flex-wrap min-h-screen items-center'>
      <div className='w-full'>
        <div className='w-full max-w-sm mx-auto flex justify-end mb-4'>
          {/* {thenmebutton} */}
        </div>
        <div className='w-full max-w-sm mx-auto '>
          {/* card */}
        </div>
      </div>
    </div>
    </ThemeProvider>
  )
}

export default App