import { coffeeOptions } from "../utils";
import { useState } from "react";
import Modal from "./Modal";
import Authentication from "./Authentication";
import { UseAuth } from "../context/AuthContext";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

export default function CoffeeForm(props) {
  const { isAuthenticated } = props;
  const [showModal, setShowModal] = useState(false);

  const [selectedCoffee, setSelectedCoffee] = useState(null);
  const [showCoffeeTypes, setShowCoffeeTypes] = useState(false);
  const [coffeeCost, setCoffeeCost] = useState(0);
  const [hour, setHour] = useState(0);
  const [min, setMin] = useState(0);

  const { globalData, setGlobalData, globalUser }  = UseAuth();

  async function handleSubmitForm() {
    if(!isAuthenticated) {
      setShowModal(true);
      return;
    }

    // define a guard clause for submitted forms
    if(!selectedCoffee) {
      console.log('No coffee selected — aborting')
      return;
    }

    if(!globalUser || !globalUser.uid) {
      setShowModal(true)
      return
    }

    try {
      // create new data object
      const newGlobalData = {...(globalData || {})};

      const nowTime = Date.now();
      const timeToSubtract = (Number(hour) * 60 * 60 * 1000) + (Number(min) * 60 * 1000);
      const timestamp = nowTime - timeToSubtract;

      const newData = {
        name: selectedCoffee,
        cost: coffeeCost
      }

      newGlobalData[timestamp] = newData;

      // update global state with new data object
      setGlobalData(newGlobalData);

      // persist the data in the firebase firestore
      const userRef = doc(db, 'users', globalUser.uid)
      const res = await setDoc(userRef, {
        [timestamp]: newData
      }, { merge: true })

      setSelectedCoffee(null);
      setCoffeeCost(0);
      setHour(0);
      setMin(0);
      setShowCoffeeTypes(false);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <>
    
      {showModal && (<Modal handleCloseModal={() => {setShowModal(false)}}>
          <Authentication handleCloseModal={() => {setShowModal(false)}} />
      </Modal>)}
      <div className='section-header'>
        <i className="fa-solid fa-pencil" />
        <h2>Start Tracking Today</h2>
      </div>
      <h4>Select coffee type</h4>
      <div className="coffee-grid">
        {coffeeOptions.slice(0, 5).map((option, optionIndex) => {
          return (
            <button onClick={() => {setSelectedCoffee(option.name); setShowCoffeeTypes(false)}} className={"button-card " + (option.name === selectedCoffee ? ' coffee-button-selected' : ' ')} key={optionIndex}>
              <h4>{option.name}</h4>
              <p>{option.caffeine} mg</p>
            </button>
          )
        })}
        <button onClick={() => {setShowCoffeeTypes(true); setSelectedCoffee(null)}} className={"button-card " + (showCoffeeTypes ? ' coffee-button-selected' : ' ')}>
          <h4>Other</h4>
          <p>n/a</p>
        </button>
      </div>
      {showCoffeeTypes && (
        <select onChange={(e) => {
          setSelectedCoffee(e.target.value)
        }} name="coffee-lits" id="coffee-list">
        <option value="">Select type</option>
        {coffeeOptions.map((option, optionIndex) => {
          return (
            <option value={option.name} key={optionIndex}>
              {option.name} ({option.caffeine}mg)
            </option>
          )
        })}
      </select>)}
      <h4>Add the cost ($)</h4>
      <input className="width-full" type="number" value={coffeeCost} onChange={(e) => {setCoffeeCost(parseFloat(e.target.value) || 0)}} placeholder="4.50" />
      <h4>Time since consumption</h4>
      <div className="time-entry">
        <div>
          <h6>Hours</h6>
          <select onChange={(e) => {
            setHour(parseInt(e.target.value, 10) || 0)
          }} id="hours-select">
            {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23].map((hour, hourIndex) => {
              return (
                <option key={hourIndex} value={hour}>{hour}</option>
              )
            })}
          </select>
        </div>
        <div>
          <h6>Mins</h6>
          <select onChange={(e) => {
            setMin(parseInt(e.target.value, 10) || 0)
          }} id="mins-select">
            {[0,5,10,15,30,45].map((min, minIndex) => {
              return (
                <option key={minIndex} value={min}>{min}</option>
              )
            })}
          </select>
        </div>
      </div>
      <button onClick={handleSubmitForm}>
        <p>Add Entry</p>
      </button>
    </>
  )
}