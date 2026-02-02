"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { ThemeToggler } from '../animatex/themetoggler'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className=' flex items-center fixed top-0 md:top-2 max-w-6xl h-fit mx-auto 
   bg-(--bg-secondary) flex-col md:flex-row
    z-20 w-full right-0 left-0  md:rounded-full justify-between p-2.5'>
       <div className='flex justify-between items-center w-full md:w-fit'>
          <Link href="/">
              <Image src="/file.svg" alt="Flearnaxy Blog" width={20} height={20} />
          </Link>
          <span onClick={() => setIsOpen(!isOpen)} className='md:hidden flex p-2'>
            {
              isOpen ?
              <X size={22}/> :
              <Menu size={22}/>
            }
          </span>
       </div>
        <div className={cn('md:flex-row flex flex-col gap-8 transition-all duration-300 items-start md:mt-0 justify-start w-full md:w-fit md:items-center',
          isOpen ? "h-[340px] overflow-hidden" : "h-0 md:h-fit overflow-hidden"
        )}>
          <Link className="" href={"/"}>Posts</Link>
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
          <span>Faqs</span>
          <span className='md:hidden flex'>
          <ThemeToggler simple/>
          </span>
          
        </div>

       


        <span className='md:flex hidden'>
          <ThemeToggler simple/>
        </span>
    </div>
  )
}

export default NavBar