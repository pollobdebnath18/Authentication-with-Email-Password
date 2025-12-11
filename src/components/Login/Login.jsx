import React,{ useState } from "react";
import {  signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../../firebase.init'
import {Link } from 'react-router'


const Login = () => {
    const [errorMessage,setErrorMessage] = useState('')
    const [success , setSuccess] = useState(false);
    const handleLogin=e=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email,password);

        setErrorMessage('');
        setSuccess(false);
        //Login user 
        signInWithEmailAndPassword(auth, email, password)
        .then(result=>{
            console.log(result.user);
            setSuccess(true);
        })
        .catch(error=>{
            console.log(error);
            setErrorMessage(error.message);
        })
    }

  return (
    <div>
      <h2 className="text-center font-bold text-3xl">This is Login</h2>

      <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl">
        <div className="card-body">
          <form className="fieldset" onSubmit={handleLogin}>
            <label className="label">Email</label>
            <input type="email" name="email" className="input" placeholder="Email" />
            <label className="label">Password</label>
            <input type="password" name="password" className="input" placeholder="Password" />
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </form>
          <p>New to this website? Please <Link className="text-blue-500" to='/register'>Register</Link></p>
          {
            errorMessage && <p className="text-red-500">{errorMessage}</p>
          }
          {
            success && <p className="text-green-500">Login Successfully</p>
          }
        </div>
      </div>
    </div>
  );
};

export default Login;
