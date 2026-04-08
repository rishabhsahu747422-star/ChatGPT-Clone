import React, { useState } from 'react'
import Sidebar from './Sidebar'

const Home = () => {

    const [open,setOpen]=useState(true)
    
  return (
    <div>
      <div className=' h-[80%] relative bg-[rgb(33,33,33)] cookie'>
        <div className='flex  '>

            <div>{open ?
            <div className='py-2 w-full border-r border-[rgb(44,44,44)] h-screen flex flex-col justify-baseline items-center gap-5'>
                <button onClick={()=>setOpen(false)} className='text-white text-2xl cursor-e-resize p-1 px-3 rounded-xl hover:bg-[rgb(55,55,55)] ' ><i class="ri-openai-fill"></i></button>
                <div className='text-normal flex flex-col '>
                <button className='text-white text-xl cursor-pointer p-1 px-3 rounded-xl hover:bg-[rgb(55,55,55)]'><i class="ri-edit-box-line"></i></button>
                <button className='text-white text-xl cursor-pointer p-1 px-3 rounded-xl hover:bg-[rgb(55,55,55)]'><i class="ri-search-line"></i></button>
                <button className='text-white text-xl cursor-pointer p-1 px-3 rounded-xl hover:bg-[rgb(55,55,55)]'><i class="ri-multi-image-line"></i></button>
                
                
                </div>
            </div>
            :<Sidebar setOpen={setOpen} /> }
            </div>
            

            
            

            
            
            <div  className='h-16  w-full px-4 flex flex-col justify-between '>

                <div className='h-16  w-full px-4 flex justify-between '>
                    <div>
                    <h1 className='flex text-white text-xl font-semibold mt-3 rounded-xl px-3 py-1 cursor-pointer hover:bg-[rgb(66,66,66)] relative group'>ChatGPT <span className='font-normal text-[rgb(90,90,90)]'><i class="ri-arrow-down-s-line"></i></span>
                    {/*chat gpt menu */}
                    <div className='top-10 w-80 h-70 rounded-2xl text-white bg-[rgb(66,66,66)] absolute invisible group-hover:visible transition-all duration-300'>
                        <img className='rounded-t-2xl w-full h-[40%]' src="https://chatgpt.com/cdn/assets/no-auth-upsell-m8ypcpwf.webp" alt="" />
                        <h1 className='m-4 font-semibold text-xl'>Try advance features for free</h1>
                        <p className='ml-4 text-sm'>Get smarter responses,upload files,create</p>
                        <p className='ml-4 mb-1 text-sm'>images, and more by Logging in.</p>
                        <button className='ml-4 mt-2gap-1 text-black text-sm font-semibold  rounded-4xl px-4 py-2 bg-white cursor-pointer hover:bg-gray-100'>Log in</button>
                        <button className='ml-2 mt-2 text-white text-sm border border-[rgb(90,90,90)] px-3 py-1.5 bg-[rgb(33,33,33)] rounded-4xl cursor-pointer hover:bg-[rgb(47,47,47)]'>Sign up for free</button>
                    </div></h1>


                    </div> 
                    <div className='flex gap-2 py-2'>
                        <button className='gap-1 text-black text-sm font-semibold  rounded-4xl px-4  bg-white cursor-pointer hover:bg-gray-100'>Log in</button>    
                        <button className='text-white border border-[rgb(66,66,66)] px-3 rounded-4xl cursor-pointer hover:bg-[rgb(47,47,47)]'>Sign up for free</button>
                    </div>
                </div>


                <div className='flex flex-col  items-center p-5'>
                    <h1 className='text-white text-3xl mt-45 mb-10' >What's on your mind today?</h1>
                    <div className='h-14 flex justify-between rounded-4xl p-2 w-200 bg-[rgb(48,48,48)]'>
                        <button className='text-2xl text-white w-10 h-10 rounded-4xl hover:bg-[rgb(69,69,69)] mr-2 cursor-pointer'><i class="ri-add-fill"></i></button>
                    <input className='text-white w-160 focus:border-none' type="text" placeholder='Ask anything'/>
                        <button className='text-white rounded-4xl w-20 bg-[rgb(62,62,62)] cursor-pointer'><i class="ri-voiceprint-line"></i> voice</button>
                </div>
                
                <p className='text-white text-sm mt-62 '>By messaging ChatGPT, an AI chatbot, you agree to our <span className='underline'>Terms</span> and have read our <span className='underline'>Privacy Policy</span>. See <span className='underline'>Cookie Preferences</span>.</p>
                </div>


            </div>
        </div>



            
                
          <div className='h-[14.5%] w-full absolute bottom-0 flex bg-[rgb(66,66,66)] border-t border-[rgb(99,99,99)] text-white p-4'>
            <div className='w-[93%] '>
                <h1 className='font-semibold'>We use cookies</h1>
                <p className='mt-2 text-sm'>We use cookies to help this site function, understand service usage, and support marketing efforts.</p>
                <p className='text-sm'> Visit <span className='underline'>Manage Cookies</span> to change preferences anytime. View our <span className='underline'>Cookie Policy</span> for more info.</p>
            </div >

            <div className='h-[14.5%] w-[45%] flex flex-col  pl-7 gap-2 '>
                <p className='text-xl ml-107 cookie-focus:opacity-0 cursor-pointer'>x</p>
                    
                <div className='flex gap-3'>
                    <button className=' font-semibold text-sm hover:border border-[rgb(33,33,33)] rounded-4xl px-5 py-2 bg-[rgb(44,44,44)] cursor-pointer hover:bg-[rgb(47,47,47)]'>Manage cookies</button>
                    <button className='font-semibold text-sm hover:border border-[rgb(33,33,33)] rounded-4xl px-5 py-2 bg-[rgb(44,44,44)] cursor-pointer hover:bg-[rgb(47,47,47)]'>Reject non-essential</button>
                    <button className='gap-1 text-black font-semibold  rounded-4xl px-4 py-2 bg-white cursor-pointer hover:bg-gray-100'>Accept all</button>
                </div>

            </div>
            </div>
      </div>
    </div>
  )
}

export default Home
