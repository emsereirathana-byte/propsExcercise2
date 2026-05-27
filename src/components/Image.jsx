import React from 'react'

function Image(props) {
  return (
    <>
        <div className="image">
            <img src={props.src} alt="" />
        </div>
    </>
  )
}

export default Image