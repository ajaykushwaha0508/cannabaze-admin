import React from 'react'
import './Searchbar.css'
import { IoSearch } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";


const Searchbar = ({color , searchtext ,searchdata=[],type, setSearchtext}) => {

  return (
    <div className='searchbar' style={{backgroundColor:color}}>
          {
            Boolean(searchtext?.length === 0) &&   <span className='searchicon'><IoSearch size={22} color='#7E7E7E'/></span>
          }
      
          <input type='text' placeholder='Search' onChange={(e)=>{setSearchtext(e.target.value)}} value={searchtext}  />
          {
            Boolean(searchtext?.length !== 0) && <span className='searchicon' onClick={()=>setSearchtext('')}><RxCross2 color='#7E7E7E9' size={22}/></span>
          }
      
    </div>
  )
}

export default Searchbar