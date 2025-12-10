"use client"

import Image from "next/image"

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="w-full mx-auto md:w-fit mt-7" onClick={()=> console.log("hey")}>
      <a href="#events">ExploreBtn</a>
      <Image src={"/icons/arrow-down.svg"} alt="arrow-down" width={24} height={24}/>
    </button>
  )
}

export default ExploreBtn
