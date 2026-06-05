import React from 'react'

const Card = (propes) => {
    // console.log(propes)
  return (
    <div className="card">
    <img src="https://images.unsplash.com/photo-1778100207121-2ee237397a43?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="ALT IMAGE" />
        <h1>
          {propes.user}, &nbsp;
          {propes.age}
        </h1>
        <p>
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quod laboriosam repudiandae iure consequuntur reiciendis? Fugit, rerum odio accusamus recusandae, doloremque quod vitae ipsam, illum eos eaque laudantium cum saepe. Sunt!
        </p>
        <button>View profile</button>
      </div>
  )
}

export default Card


// data always flow from parent to child