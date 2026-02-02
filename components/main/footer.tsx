import React from 'react'

export const Footer = () => {
  return (
    <div className='w-full mt-24'>
        <div className='w-full max-w-6xl mx-auto py-8 bg-purple-700 rounded-md items-center justify-center flex flex-col gap-2 p-4'>
            <h2 className='text-3xl'>Want to Know More</h2>
            <p className='w-1/2 text-center'>Get notified when ever we drop a new update, add a new feature or are in need of any services by joining our news letter</p>
            <form className='flex mt-2 gap-2 items-center'>
                <input className="p-2 bg-(--background) outline-0 focus:ring-2 transition-all duration-300 ring-purple-300 rounded-md min-w-80 h-9" placeholder="Email" />
                <button className='to-purple-600 from-yellow-600 p-2 rounded-md border-purple-700 border px-4 bg-linear-120 cursor-pointer'>Join Newsletter</button>
            </form>
        </div>

        <div className="mt-24 py-12 bg-(--bg-secondary) p-4">
            <div>
            <h1>Flearnaxy</h1>
            </div>
        </div>
    </div>
  )
}
