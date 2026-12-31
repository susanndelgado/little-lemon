import React from 'react';
import {Link} from 'react-router-dom';
export default function Nav(){return <nav aria-label="Main navigation"><ul><li><Link to="/">Home</Link></li><li><a href="/#about">About</a></li><li><a href="/#menu">Menu</a></li><li><Link to="/booking">Reservations</Link></li><li><a href="/#menu">Order Online</a></li><li><span>Login</span></li></ul></nav>;}
