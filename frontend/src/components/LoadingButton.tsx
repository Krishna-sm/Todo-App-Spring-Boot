import  { type ButtonHTMLAttributes, type ReactNode } from 'react'


interface ILoadingButton extends ButtonHTMLAttributes<HTMLButtonElement>{
    children:ReactNode
    loading?: boolean
}

const LoadingButton = ({children,loading,className,...props}:ILoadingButton) => {
  return (
    <button  {...props} className={className??'w-full py-2 bg-orange-500 text-white rounded-md hover:cursor-pointer hover:bg-orange-600 transition-all duration-300'}  disabled={loading}>{children}</button>
  )
}

export default LoadingButton