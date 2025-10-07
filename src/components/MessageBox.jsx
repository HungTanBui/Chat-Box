import React from 'react'

function MessageBox({message , sentByCurrentUser , name, time}) {
  return (
    <div className={`w-full h-fit mb-1  flex ${sentByCurrentUser ? "flex-row-reverse" : ""} `}>
      <div className='h-fit w-fit flex flex-col'>
        <div className={`h-fit max-w-[350px] ${sentByCurrentUser ? "bg-[var(--default-color)]" : "bg-[var(--primary-color)]"}  px-3 py-2 rounded-2xl`}>
          <p className='text-[12px] text-gray-400'>{name}</p>
          <p>{message}</p>
          <p className='text-[12px] text-gray-400'>{time}</p>
        </div>
      </div>
      
    </div>
  )
}

export default MessageBox
