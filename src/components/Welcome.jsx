import React from 'react'
import gptImage from "./gpt.png";

const Welcome = ({toggle}) => {
  return (
    <div className='h-screen w-full border flex flex-col justify-center items-center bg-cover ' style={{ backgroundImage: `url(${gptImage})` }}>
      
      <div
        className="absolute inset-0 bg-cover bg-center blur-[2px] scale-100"
        style={{ backgroundImage: `url(${gptImage})` }}
      ></div>
      
      
      <div className='flex flex-col justify-center items-center rounded-2xl p-8 py-10 bg-[rgb(33,33,33)] text-white z-10' >
        <h1 className='text-3xl mb-5'>Welcome back</h1>
        <p>Log in or sign up to get smarter responses,</p>
        <p className='mb-9'>upload files and images, and more.</p>
        <button className='font-semibold border border-[rgb(94,94,94)] rounded-4xl px-20 py-3 bg-[rgb(44,44,44)] cursor-pointer hover:bg-[rgb(66,66,66)]'><i class="ri-google-fill"></i>   Continue with Google</button><br />
        <button className='font-semibold border border-[rgb(94,94,94)] rounded-4xl px-21 py-3 bg-[rgb(44,44,44)] cursor-pointer hover:bg-[rgb(66,66,66)]'><i class="ri-apple-fill"></i>  Continue with Apple</button><br />
        <button className='font-semibold border border-[rgb(94,94,94)] rounded-4xl px-21 py-3 bg-[rgb(44,44,44)] cursor-pointer hover:bg-[rgb(66,66,66)]'><i class="ri-phone-line"></i>  Continue with Phone</button>
        <p className='my-5  font-semibold text-[rgb(77,77,77)]'>---------------------  OR   ----------------------</p>
        
       <form className='flex flex-col justify-center items-center rounded-2xl  bg-[rgb(33,33,33)] text-white' action=""> 

        <input className='text-left  font-semibold border border-[rgb(90,90,90)] rounded-4xl px-18 py-3 bg-[rgb(44,44,44)] cursor-pointer hover:bg-[rgb(66,66,66)]' type="email" placeholder='Email address' required/><br />
        <button className='gap-1 text-black font-semibold border rounded-4xl px-34 py-3 bg-white cursor-pointer hover:bg-gray-100'>Continue</button> <br />
       </form>

        <button onClick={toggle} className='underline text-sm cursor-pointer font-semibold'>Stay logged out</button>

      </div>
    </div>
  )
}

export default Welcome
