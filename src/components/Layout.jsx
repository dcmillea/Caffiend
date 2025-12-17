import { useState } from "react";
import Modal from "./Modal";
import Authentication from "./Authentication";
import { UseAuth } from "../context/AuthContext";

export default function Layout(props) {
  const { children } = props;

  const [showModal, setShowModal] = useState(false);

  const { globalUser, logout } = UseAuth();
  
  const header = (
    <header>
      <div>
        <h1 className='text-gradient'>CAFFIEND</h1>
        <p>For Coffee Insatiates</p>
      </div>
      {globalUser ? 
      (<button onClick={logout}>
        <p>Logout</p>
      </button>) : 
      (<button onClick={() => { setShowModal(true); }}>
        <p>Sign up free</p>
        <i className="fa-solid fa-mug-hot"></i>
      </button>)}
    </header>
  )

  const footer = (
    <footer>
      <p><span className='text-gradient'>Caffiend</span> was made by <a target="_blank" href="https://www.github.com/dcmillea">Daniel Millea</a> 
      <br /> 
        using the <a target="_blank" href="https://www.fantacss.smoljames.com">FantaCSS</a> library. <br />Check out the project on <a target="_blank" href="https://www.github.com/dcmillea">Github</a></p>
    </footer>
  )

  return (
    <>
      {showModal && (<Modal handleCloseModal={() => {setShowModal(false)}}>
        <Authentication handleCloseModal={() => {setShowModal(false)}}/>
      </Modal>)}
      {header}
      <main>
        {children}
      </main>
      {footer}
    </>
  )
}