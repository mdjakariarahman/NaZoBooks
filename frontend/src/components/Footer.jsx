import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-4 my-10 mt-40 text-sm'>
            <div>
                <img src={assets.logo} className='mb-5 w-32' alt="" />
                <p className='w-full md:w-2/3 text-gray-600'>
                    © 2025 Nazobooks – Your trusted online bookstore where stories come alive. From timeless classics to the latest bestsellers, Nazobooks is dedicated to bringing every reader closer to the books they love. Read more, discover more, and let every page inspire your next adventure.
                </p>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>
                    COMPANY
                </p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>
                    GET IN TOUCH
                </p>
                <ul className='flex flex-col gap-1 text-gray-600'>
                    <li>+8801351-987654</li>
                    <li>contact@nazobooks.com</li>
                </ul>
            </div>

        </div>

        <div>
            <hr />
            <p className='py-5 text-center text-sm'>
                © 2025 Nazobooks. All rights reserved.
            </p>
        </div>

    </div>
  )
}

export default Footer