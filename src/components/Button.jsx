import React from 'react'

export default function Button(props) {
    const {cat,Button01} = props
  return (
    <div>
        <button onClick={() => Button01(cat)} className='bg-green-200 border-2 rounded-2xl'>{cat}</button>
    </div>
  )
}