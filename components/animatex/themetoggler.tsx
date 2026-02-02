"use client"
import React, { useState } from 'react'
import { ThemeProvider , useTheme} from 'next-themes'
import { AnimatePresence, motion as m, Variants } from 'motion/react'
import { cn } from '@/lib/utils'
import { Moon, Sun, SunDim } from 'lucide-react'


interface ThemeToggleProps {
    simple?: boolean
}


export const ThemeWrapper = ({children}:{children:React.ReactNode}) => {
  return (
    <ThemeProvider
    attribute="class"
    defaultTheme='system'
    enableSystem={true}
    disableTransitionOnChange
        >
        {children}
    </ThemeProvider>
  )
}

export const ThemeToggler = ({simple = false}: ThemeToggleProps) => {
  const { theme, setTheme} = useTheme()
  const LightIconVariants: Variants = {
    "hidden": {
      x: -8,
      opacity: 0,
      scale: 0.98
    },
    "visible": {
      x: 0,
      opacity: 1,
      scale: 1
    }

  }

  const DarkIconVariants: Variants = {
    "hidden": {
      x: 8,
      opacity: 0,
      scale: 0.98
    },
    "visible": {
      x: 0,
      opacity: 1,
      scale: 1
    }

  }

  const ThemeControl = () => {
    if(theme === "light"){
      setTheme("dark")
    }else{
      setTheme("light")
    }
  }

  const MakeTransition = () => {
    if(!document.startViewTransition) ThemeControl()
    document.startViewTransition(ThemeControl)
  }

  const ThemeSwitch = () => {
    if(simple){
        ThemeControl()
    }else{
        MakeTransition()
    }
  }
  return (
    <div onClick={ThemeControl} className='p-2 cursor-pointer'>
        {
          theme === "light" ?
          <SunDim size={20}/> :
          <Moon size={20}/>
        }
    </div>
  )
}


