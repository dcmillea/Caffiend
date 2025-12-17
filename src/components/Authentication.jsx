import { useState } from "react"
import { UseAuth } from "../context/AuthContext";

export default function Authentication(props) {

  const { handleCloseModal } = props;

  const [isSigningUp, setIsSigningUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [invalidSignIn, setinvalidSignIn] = useState(false);
  
  const {signup, login} = UseAuth();

  async function handleAuthenticate() {
    if(!email || !email.includes('@') || !password || password.length < 6 || isAuthenticating) {
      setinvalidSignIn(true);
      return alert('Please enter a valid email and password (6+ characters).');
    }

    try {
      setIsAuthenticating(true);
      setinvalidSignIn(false);
      if(isSigningUp) {
        await signup(email, password);
      } else {
        await login(email, password);
      }
      handleCloseModal();
    } catch (error) {
      console.log(error.message);
      setinvalidSignIn(true);
    } finally {
      setIsAuthenticating(false);
    }
  }

  return (
    <>
      <h2 className="sign-up-text">{isSigningUp ? 'Sign Up' : "Log in"}</h2>
      <p>{isSigningUp ? 'Create an account!' : 'Sign in to your account!'}</p>
      {invalidSignIn && (
        <div><p style={{color: 'red'}}>Invalid email or password.</p></div>
      )}
      <input value={email} onChange={(e) => {setEmail(e.target.value)}} placeholder="Email" />
      <input value={password} onChange={(e) => {setPassword(e.target.value)}} placeholder="*********" type="password" />
      <button onClick={handleAuthenticate}><p>{isAuthenticating ? 'Authenticating...' : 'Submit'}</p></button>
      <hr />
      <div className="register-content">
        <p>{isSigningUp ? 'Already have an account?' : 'Don\'t have an account?'}</p>
        <button onClick={() => setIsSigningUp(!isSigningUp)}><p>{isSigningUp ? 'Log in' : "Sign in"}</p></button>
      </div>
    </>
  )
}