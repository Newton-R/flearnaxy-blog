"use client"
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import Image from 'next/image'
import { motion } from 'motion/react';
import Link from 'next/link';

export const BlogCard = () => {
    const description = "Welcome to the Fleanaxy Blog. Get the latest news and updates from the world of technology and fleanaxy as a whole."
  return (
    <motion.div whileHover={"hovered"} initial={"rest"} className='w-full h-full rounded-lg p-4'>
        <div className='w-full h-[250px] rounded-lg overflow-hidden mb-3'>
            <motion.div layout 
            variants={{
                "hovered": {
                    scale: 1.3
                },
                "rest": {
                    scale: 1
                }
            }}
            transition={{duration: 0.4}}
            className='w-full h-full'>
                <Image src="/pic2.jpg" alt="Flearnaxy Blog" width={350} height={250} className='w-full h-full object-cover' />
            </motion.div>
        </div>
        <div className='flex items-center justify-between mb-0.5'>
        <Link href="/4" className='text-2xl font-bold'>Flearnaxy Blog</Link>
        <motion.div
        variants={{
            "hovered": {
                opacity: 1
            },
            "rest": {
                opacity: 0
            }
        }} 
        className='flex items-center gap-2'>
            <span className='hover:text-purple-700 cursor-pointer'><ThumbsUp size={18}/></span>
            <span className='hover:text-purple-700 cursor-pointer'><ThumbsDown size={18}/></span>
        </motion.div>
        </div>
        <p className='text-sm text-gray-500'>
          {
            description.split(" ").slice(0, 20).join(" ")
          }
          <span className='hover:underline ml-2 font-bold cursor-pointer'>More</span>
        </p>
        
        </motion.div>
    );
};
