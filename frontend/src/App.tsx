import { BrowserRouter } from "react-router"
import { NavigationRoutes } from "./routes"
import { TodoContextProvider } from "./context/TodoContext"
import { ToastContainer } from "react-toastify"

const App = () => {
  return (
   <>
    <BrowserRouter>
    <TodoContextProvider>
      <ToastContainer/>
    <NavigationRoutes/>
    </TodoContextProvider>
    </BrowserRouter>
   
   </>
  )
}

export default App