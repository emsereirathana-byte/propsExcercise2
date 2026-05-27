import React from 'react'
import skillData from '../data/skill'
import professionData from '../data/profession'

function Skills(props) {
    return (
        <div className='profession'>
            {props.items.map(item => (
                <div
                    key={item.id}
                    style={{backgroundColor: item.color, padding: '6px', borderRadius: '5px' }}
                >{item.content}
                </div>
            ))}

        </div>
    )
}

export default Skills