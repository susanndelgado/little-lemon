import React from 'react';
import {Link} from 'react-router-dom';
export default function Footer(){return <footer><div className="wrap footer"><img src="/assets/logo.svg" alt="Little Lemon"/><div><h2>Navigation</h2><Link to="/">Home</Link><Link to="/booking">Reservations</Link></div><div><h2>Contact</h2><p>Chicago</p></div><div><h2>Social Media</h2><p>Little Lemon</p></div></div></footer>;}
