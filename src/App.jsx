import React from 'react'
import Name from './components/Name'
import Button from './components/Button'
import Skills from './components/Skills'
import Image from './components/Image'
import photo from './images/image.png'
import skillData from './data/skill'
import professionData from './data/profession'


function App() {

  return (
    <>
      <div className='container'>
        <div className="card">
          <Image src={photo} />
          <Name name="Anissa W. Glenn" />
          <Skills items={skillData}/>
          {/* <Skills items={professionData}/> */}

          <Button value='Hire me!'></Button>
        </div>
      </div>
    </>
  )
}

export default App