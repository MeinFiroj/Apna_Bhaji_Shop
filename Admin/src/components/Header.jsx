import React from 'react'

const Header = () => {
    let shopOwnername = 'Firoj Shaikh'
  return (
    <header className='bg-(--secondary-clr) py-2 px-4 md:px-6 flex flex-col md:flex-row w-full'>
        <h2 className='uppercase text-sm sm:text-[16px] md:text-lg font-medium'>admin dashboard</h2>
        <div className='flex items-center justify-between md:flex-col md:items-end flex-1'>
            <h5 className='sm:text-lg md:text-xl'>Welcome, {shopOwnername}</h5>
            <button className='text-sm sm:text-[16px] text-red-700'>
                Logout
            </button>
        </div>
    </header>
  )
}

export default Header