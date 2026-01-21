

import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBookmark } from '@fortawesome/free-regular-svg-icons'

const Card = ({ user }) => {
  return (
    <div className="card">
      <div className="top">
        <img src={user.clogo} alt={user.cname} />
        <div className="save">
          save <FontAwesomeIcon icon={faBookmark} />
        </div>
      </div>

      <div className="middle">
        <div className="heading">
          <h2>{user.cname}</h2>
          <p>{user.date}</p>
        </div>

        <div className="post">
          <h1>{user.domain}</h1>
        </div>

        <div className="info">
          <div className="para">{user.D1}</div>
          <div className="para">{user.D2}</div>
        </div>
      </div>

      <div className="line"></div>

      <div className="bottom">
        <div className="left">
          <h3>{user.salary }</h3>
          <p>{user.loc }</p>
        </div>

        <div className="right">
          <button>Apply now</button>
        </div>
      </div>
    </div>
  )
}

export default Card
