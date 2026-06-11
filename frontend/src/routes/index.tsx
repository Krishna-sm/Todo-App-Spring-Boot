import { Route, Routes } from "react-router" 
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"

export const NavigationRoutes= ()=>{
    return (
        <>
            <Routes>
                <Route path="/" Component={HomePage} />
                <Route path="/about" Component={AboutPage} />
            </Routes>
        
        </>
    )
}