import React from 'react'
import { Button } from '../ui/Button'
const Header = () => {
  return (
    <div className='p-3 shadow-sm flex justify-between items-center px-5 '>
   <img src="/wanderway.svg"/>
   <div>
    <Button>Sign In</Button>
   </div>
    </div>
  )
}

export default Header