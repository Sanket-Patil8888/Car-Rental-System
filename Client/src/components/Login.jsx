import React from 'react'
import { useAppContext } from '../context/appContext.js';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Login = () => {

    const {setShowLogin, axios, setToken} = useAppContext()
    const navigate = useNavigate()

    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const onSubmitHandler = async (event) => {
        try {
            event.preventDefault();
            const {data} = await axios.post(`/api/user/${state}`, {name, email, password})
            if(data.success) {
                setToken(data.token)
                localStorage.setItem('token', data.token)
                setShowLogin(false)
                toast.success(state === 'login' ? 'Logged in successfully' : 'Account created successfully')
                navigate('/')
            }
            else {
                toast.error(data.message)
            }
        } catch (error) {
            console.error('Login error:', error)
            toast.error(error.response?.data?.message || error.message || 'Authentication failed')
        }
    }

  return (
    <div onClick={() => setShowLogin(false)} className='fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-700 bg-black/50 backdrop-blur-sm'>
       <form onSubmit={onSubmitHandler} onClick={(e) => e.stopPropagation()} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-88 text-gray-700 rounded-2xl shadow-2xl border border-gray-200 bg-white">
            <p className="text-2xl font-bold m-auto text-gray-900">
                <span className="text-primary">User</span> {state === "login" ? "Login" : "Sign Up"}
            </p>
            {state === "register" && (
                <div className="w-full">
                    <p className='font-medium text-gray-800'>Name</p>
                    <input onChange={(e) => setName(e.target.value)} value={name} placeholder="Enter your name" className="border-2 border-gray-300 rounded-lg w-full p-3 mt-1 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" type="text" required />
                </div>
            )}
            <div className="w-full ">
                <p className='font-medium text-gray-800'>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="Enter your email" className="border-2 border-gray-300 rounded-lg w-full p-3 mt-1 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" type="email" required />
            </div>
            <div className="w-full ">
                <p className='font-medium text-gray-800'>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="Enter your password" className="border-2 border-gray-300 rounded-lg w-full p-3 mt-1 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" type="password" required />
            </div>
            {state === "register" ? (
                <p className='text-gray-700'>
                    Already have account? <span onClick={() => setState("login")} className="text-primary cursor-pointer hover:underline font-medium">click here</span>
                </p>
            ) : (
                <p className='text-gray-700'>
                    Create an account? <span onClick={() => setState("register")} className="text-primary cursor-pointer hover:underline font-medium">click here</span>
                </p>
            )}
            <button type="submit" className="bg-primary hover:bg-primary-dull transition-all text-white w-full py-3 rounded-lg cursor-pointer font-semibold shadow-md hover:shadow-lg transform hover:scale-105">
                {state === "register" ? "Create Account" : "Login"}
            </button>
        </form>
    </div>
  )
}

export default Login
