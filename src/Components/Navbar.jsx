import React from 'react'
import { navLinks } from '../Constants/index.js'



const Navbar = () => {
  return (
    <header>
        <nav>
           <img src="/logo.svg" alt="Apple logo" /> 
           <ul>
            {navLinks.map((item) => (
                <li key={item.label}>
                    <a href={item.label}>{item.label}</a>
                </li>
            ))}
           </ul>
           <div className="flex-center gap-3">
            <button>
                <img src="/search.svg" alt="Search icon" />
            </button>
            <button>
                <img src="/cart.svg" alt="Cart icon" />
            </button>
           </div>
        </nav>
    </header>
  )
}

export default Navbar
