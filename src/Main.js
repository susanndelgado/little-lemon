import React,{useReducer} from 'react';
import {Routes,Route,useNavigate} from 'react-router-dom';
import HomePage from './HomePage';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';
import {fetchAPI,submitAPI} from './api';
export function initializeTimes(){return fetchAPI(new Date());}
export function updateTimes(state,action){return action.date ? fetchAPI(new Date(action.date+'T12:00:00')) : state;}
export default function Main(){const [availableTimes,dispatch]=useReducer(updateTimes,undefined,initializeTimes);const navigate=useNavigate();function submitForm(data){if(submitAPI(data)){navigate('/confirmed');return true;}return false;}return <main><Routes><Route path="/" element={<HomePage/>}/><Route path="/booking" element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm}/>}/><Route path="/confirmed" element={<ConfirmedBooking/>}/></Routes></main>;}
