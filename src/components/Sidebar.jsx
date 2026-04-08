import React from 'react'

const Sidebar = ({setOpen}) => {
  return (
    <div>
      <div className='py-2 w-full border-r bg-[rgb(17,17,17)] border-[rgb(44,44,44)] h-screen flex flex-col justify-baseline items-center gap-5'>
                <div className='w-full px-1 flex justify-between'>
                <button className='text-white text-2xl cursor-e-resize p-1 px-3 rounded-xl hover:bg-[rgb(55,55,55)]' ><i class="ri-openai-fill"></i></button>
                <button onClick={()=>setOpen(true)} className='text-white text-2xl cursor-e-resize p-1 px-3 rounded-xl hover:bg-[rgb(55,55,55)]' ><i class="ri-layout-left-line"></i></button>
                </div>
                
                <div className='flex flex-col w-full '>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5'  ><i class="ri-edit-box-line"></i>  New chat</button>
               
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5 relative group'><i class="ri-search-line"></i>  Search chats
                {/* menu */}
                <div className='left-60 top-0 w-80 h-70 rounded-2xl text-white bg-[rgb(66,66,66)] absolute invisible group-hover:visible transition-all duration-300'>
                        <img className='rounded-t-2xl w-full h-[40%]' src="https://chatgpt.com/cdn/assets/no-auth-upsell-m8ypcpwf.webp" alt="" />
                        <h1 className='m-4 font-semibold text-xl'>Try advance features for free</h1>
                        <p className='ml-4 text-sm'>Get smarter responses,upload files,create</p>
                        <p className='ml-4 mb-1 text-sm'>images, and more by Logging in.</p>
                        <button className='ml-4 mt-2gap-1 text-black text-sm font-semibold  rounded-4xl px-4 py-2 bg-white cursor-pointer hover:bg-gray-100'>Log in</button>
                        <button className='ml-2 mt-2 text-white text-sm border border-[rgb(90,90,90)] px-3 py-1.5 bg-[rgb(33,33,33)] rounded-4xl cursor-pointer hover:bg-[rgb(47,47,47)]'>Sign up for free</button>
                    </div>
                </button>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5'><i class="ri-multi-image-line"></i>  Images</button>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5'><i class="ri-multi-image-line"></i>  Apps</button>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5 relative group'><i class="ri-binoculars-line"></i>  Deep search
                {/* menu */}
                <div className='left-60 top-0 w-80 h-70 rounded-2xl text-white bg-[rgb(66,66,66)] absolute invisible group-hover:visible transition-all duration-300'>
                        <img className='rounded-t-2xl w-full h-[40%]' src="https://chatgpt.com/cdn/assets/no-auth-upsell-m8ypcpwf.webp" alt="" />
                        <h1 className='m-4 font-semibold text-xl'>Try advance features for free</h1>
                        <p className='ml-4 text-sm'>Get smarter responses,upload files,create</p>
                        <p className='ml-4 mb-1 text-sm'>images, and more by Logging in.</p>
                        <button className='ml-4 mt-2gap-1 text-black text-sm font-semibold  rounded-4xl px-4 py-2 bg-white cursor-pointer hover:bg-gray-100'>Log in</button>
                        <button className='ml-2 mt-2 text-white text-sm border border-[rgb(90,90,90)] px-3 py-1.5 bg-[rgb(33,33,33)] rounded-4xl cursor-pointer hover:bg-[rgb(47,47,47)]'>Sign up for free</button>
                    </div>
                </button>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5 relative group'><i class="ri-poker-hearts-line"></i> Health
                {/* menu */}
                <div className='left-60 top-0 w-80 h-70 rounded-2xl text-white bg-[rgb(66,66,66)] absolute invisible group-hover:visible transition-all duration-300'>
                        <img className='rounded-t-2xl w-full h-[40%]' src="https://chatgpt.com/cdn/assets/no-auth-upsell-m8ypcpwf.webp" alt="" />
                        <h1 className='m-4 font-semibold text-xl'>Try advance features for free</h1>
                        <p className='ml-4 text-sm'>Get smarter responses,upload files,create</p>
                        <p className='ml-4 mb-1 text-sm'>images, and more by Logging in.</p>
                        <button className='ml-4 mt-2gap-1 text-black text-sm font-semibold  rounded-4xl px-4 py-2 bg-white cursor-pointer hover:bg-gray-100'>Log in</button>
                        <button className='ml-2 mt-2 text-white text-sm border border-[rgb(90,90,90)] px-3 py-1.5 bg-[rgb(33,33,33)] rounded-4xl cursor-pointer hover:bg-[rgb(47,47,47)]'>Sign up for free</button>
                    </div>
                </button>
                </div>

                <div  className='border-b-2 border-[rgb(47,47,47)] w-full mt-10 pb-2'>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5'><i class="ri-book-ai-line"></i> See plans and pricing</button>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5'><i class="ri-settings-3-line"></i> Settings</button>
                <button className='text-white text-sm cursor-pointer py-2 w-60 rounded-xl hover:bg-[rgb(55,55,55)] flex justify-items-start gap-2 pl-5'><i class="ri-question-line"></i> Help</button>
                </div>
                <div className='text-white w-full pl-5 text-sm' >
                    <h1 className='font-semibold'>Get responses tailored to you</h1>
                    <p className='mt-4'>Log in to get answers based on</p>
                    <p>saved chats, plus create images</p>
                    <p className='mb-6'>and upload files.</p>
                    <button className='font-semibold border border-[rgb(94,94,94)] rounded-4xl px-20 py-3 bg-[rgb(33,33,33)] cursor-pointer hover:bg-[rgb(66,66,66)]'>Log in</button>
                </div>
                
                
            </div>

    </div>
  )
}

export default Sidebar
