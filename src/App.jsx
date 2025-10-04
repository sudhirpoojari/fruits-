import React, { useState } from 'react'
import img1 from "../src/assets/1.jpg"
import img2 from "../src/assets/2.jpg"
import img3 from "../src/assets/4.jpg"
import img4 from "../src/assets/8.jpeg"
import img5 from "../src/assets/9.jpg"
import img6 from "../src/assets/10.jpg"
import { people } from './data'

export default function App() {

const [count,setCount] = useState(0);
  function handleClick(){
    
setCount(count + 1);


  }
  return (
    <div>
      <div className=' bg-fuchsia-200'>
       <p className='text-4xl text-center text-blue-900'>Fruits App</p>
      </div>
      <div className='flex flex-12 p-1'>

          <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
              <img src={img1} height="200" width="200" />

              <span className='pt-10 text-center'>
                <button className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
              </span> 
          </div>

          <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
              <img src={img2} height="200" width="200" />

              <span className='pt-10 text-center'>
                <button className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
              </span> 
          </div>

           <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
              <img src={img3} height="200" width="200" />

              <span className='pt-5 text-center'>
                <button className='  bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
              </span> 
          </div>

           <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
              <img src={img3} height="200" width="200" />

              <span className='pt-5 text-center'>
                <button className='  bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
              </span> 
          </div>

           <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
              <img src={img3} height="200" width="200" />

              <span className='pt-5 text-center'>
                <button className='  bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
              </span> 
          </div>



        

        </div>


         <div className='flex flex-12 p-1'>
            <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
                <img src={img2} height="200" width="200" />

                <span className='pt-10 text-center'>
                  <button className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
                </span> 
            </div> 

             <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
                <img src={img1} height="200" width="200" />

                <span className='pt-10 text-center'>
                  <button className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
                </span> 
            </div>   

             <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
                <img src={img2} height="200" width="200" />

                <span className='pt-10 text-center'>
                  <button className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
                </span> 
            </div>

             <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
                <img src={img3} height="200" width="200" />

                <span className='pt-10 text-center'>
                  <button className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
                </span> 
            </div>
             <div className=' bg-amber-300 flex-1 border-amber-50 border-2 '>
                <img src={img1} height="200" width="200" />

                <span className='pt-10 text-center'>
                  <button onClick ={handleClick} className=' px-1 bg-blue-500 hover:bg-cyan-500 rounded-lg '>Add To Cart</button>
                </span> 
            </div>       
          </div>

          <div className='flex flex-12 p-1'>
            <div className='ltr flex-1  '>
               <div className=" rounded-s-lg bg-emerald-700 text-amber-50"> Fruits App</div>
            </div>
            <div className='rtl flex-1'>
                <div className="flex-1 rounded-s-lg bg-emerald-700 text-amber-50"> Fruits  Details</div>
            </div>
           
            
          </div>

          <div>


          </div>




<div className="flex flex-row p-1">
  <div className="basis-6xl bg-amber-200  p-2 text-2xl">
    FRUITS is an Android-based mobile app developed by NIC eGov Mobile Apps to assist registered farmers in accessing updated information regarding their land details, crops grown, weather forecasts specific to their village, and benefits from agriculture departments. The app allows farmers to provide feedback via text or voice messages and check their NPCI seeding status. It aims to streamline communication and provide valuable insights to farmers through a user-friendly interface.

  </div>
  <div className="basis-6xl bg-blue-200 p-2 text-2xl">The FRUITS mobile app offers a comprehensive solution for farmers to stay informed about crucial aspects related to their agricultural activities. With features like weather updates, crop details, and feedback options, it serves as a valuable tool for enhancing agricultural productivity and decision-making processes.

  </div>

</div>



  <div className="flex flex-col-reverse p-1">
    <div className='justify-items-center'>
        <img src={img6}  height="60%" width="60%" />    
    </div>

  </div>


<div className="grid grid-cols-3 gap-4">  
  <div className='bg-amber-300'>01</div>
  <div className='bg-amber-400'>02</div>
  <div className='bg-amber-500'> 03</div>

   <div className='col-span-1 bg-amber-500'> 05</div>
   <div className='col-span-1 bg-amber-500'> 05</div>
      <div className='... bg-amber-500'> 05</div>
      <div className='... bg-amber-500'> 05</div>
</div>


<div className='grid grid-cols-6 gap-4 p-2'>
  <div className='bg-cyan-600 col-span-4 col-start-2'>011
  </div>

  <div className='grid grid-flow-col grid-rows-3 gap-4'>    
    <div className='row-span-3  bg-amber-600'>
      01
    </div>
    <div className='col-span-2 row-span-2  bg-amber-900'>
      02
    </div>
     <div className='col-span-2 row-span-2  bg-amber-900'>
      03
    </div>
  </div>
</div>


<div class="grid grid-flow-row-dense grid-cols-3 grid-rows-3 p-4">
  <div class="col-span-2 bg-emerald-600 ">01</div>
  <div class="col-span-2 bg-emerald-900 ">02</div>
  <div className=' bg-green-300'>03</div>
  <div  className=' bg-green-900' >04</div>
  <div  className=' bg-green-500'>05</div>
</div>



    </div>
  )
}
