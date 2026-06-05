import React from 'react'
import { Bookmark } from 'lucide-react'

const Cards = (propes) => {
    // console.log(propes.company)
  return (
    <div className="card">
        <div>
          <div className="top">
            <img src={propes.blogo} alt="logo" />
            <button>Save <Bookmark size={12} /></button>
          </div>
          <div className="center">
            <h3>{propes.company} <span>{propes.dateposted}</span> </h3>
            <h2>{propes.post}</h2>
            <div className='tag'>
              <h4>{propes.tag1}</h4>
              <h4>{propes.tag2}</h4>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div>
            <h3>{propes.pay}</h3>
            <p>{propes.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default Cards
