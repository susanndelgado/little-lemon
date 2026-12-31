import React from 'react';
import {Link} from 'react-router-dom';
import Nav from './Nav';
export default function Header(){return <header className="wrap header"><Link to="/"><img src="/assets/logo.svg" alt="Little Lemon home"/></Link><Nav/></header>;}
