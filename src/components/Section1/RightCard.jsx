import React from 'react'

const RightCard = (props) => {
   console.log(props.color);

  return (
    <div>

        <img className='h-full w-full object-cover' src={props.img} alt="right card image" />

        <RightCardContent color={props.color}  id={props.id} tag={props.tag} />

    </div>
  )
}

export default RightCard