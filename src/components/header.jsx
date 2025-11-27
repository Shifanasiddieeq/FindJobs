import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";

import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div>
        <nav className='py-4 flex justify-between items-center'>
            <Link>
            <img src='/joblogo.jpg' className='h-20'/>
           
            </Link>
            <button variant ='outline'>Login</button>
            {/* <SignedOut>
        <SignInButton/>
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn> */}
        </nav>
    </div>
  )
}

export default Header