import {Outlet} from "react-router-dom";
import React from 'react'

const Educator = () => {
  return (
    <div>
        <h1>Educator</h1>
        <div>
            {<Outlet/>}
        </div>
    </div>
  )
}

export default Educator