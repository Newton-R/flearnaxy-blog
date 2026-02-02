import { Clock, ThumbsDown, ThumbsUp } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const BlockDetailsPage = () => {
  return (
    <div className='flex w-full mt-30 max-w-6xl mx-auto p-4'>
       <div className="flex gap-4 flex-col md:flex-row w-full mx-auto">
            <div className='flex-1 h-[500px] rounded-md overflow-hidden'>
                <Image src="/pic2.jpg" width={500} height={700} alt="Post image" className='w-full h-full object-cover'/>
            </div>
            <div className='flex-1'>
              <div className='flex justify-between mb-3'>
                <span className='flex gap-2 text-neutral-600 items-center'><Clock size={16}/> 12/12/2029</span>
                <div className='flex gap-2 items-center'>
                    <span className='hover:text-purple-700 cursor-pointer'><ThumbsUp size={18}/></span>
                    <span className='hover:text-purple-700 cursor-pointer'><ThumbsDown size={18}/></span>
                </div>
              </div>
                <h1 className='text-4xl'>Fleanaxy Blog</h1>
                <p className='mt-3 text-neutral-400'>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos ducimus veniam nostrum sapiente mollitia, exercitationem aliquam sequi sit nulla, cupiditate reprehenderit delectus quod pariatur asperiores iste ipsam quas expedita laborum voluptatum dolorem perspiciatis optio praesentium voluptates. Vel fuga rerum tempora, voluptatum eius voluptatibus aliquid esse error maxime, ducimus quasi soluta.
                </p>
                <div>

                </div>
            </div>
        </div>
    </div>
  )
}

export default BlockDetailsPage