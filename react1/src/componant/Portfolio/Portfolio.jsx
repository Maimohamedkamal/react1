import { useEffect } from "react";
import port1 from "../../assets/images/poert1.png";
import port2 from "../../assets/images/port2.png";
import port3 from "../../assets/images/port3.png";

import'../Portfolio/Portfolio.css'

export default function Portfolio() {

 useEffect(()=>{
document.title='Portfolio'
  },[])

function getimg(e){
console.log(e.target.previousElementSibling.getAttribute('src'))
let srcimg=e.target.previousElementSibling.getAttribute('src')
let layer=document.querySelector('.layer')
layer.classList.remove('d-none')
layer.classList.add('d-block')
let layerimg= document.querySelector('.layerimg')
layerimg.setAttribute('src',srcimg)
console.log(layer)



  layer.addEventListener('click',function(e){
    if(e.target!=layerimg){
       layer.classList.remove('d-block')
       layer.classList.add('d-none')
    }
  })


}



  return (

    <div className=' container-fluid text-center bg-primary-subtle p-3 position-relative'>
      <p className='fw-bold fs-4'> PORTOFOLIO COMPONENT </p>
            <div className='  mx-auto w-25  d-flex justify-content-center align-items-center '>
  <p className='line w-25 bg-info '></p>
  <p className="fa-solid fa-star text-light"></p>
    <p className='line w-25 bg-info '></p>

</div>
      <div className='row  bg-primary-subtle text-center w-75 mx-auto g-4'>
<div className='col-md-4 '>
<div className="position-relative ">
  <img src={port1} alt=""  className='w-100 rounded-4 ' />
  <div className="imgcover d-flex justify-content-center align-items-center  w-100 h-100 rounded-4 position-absolute top-0 end-0 start-0"onClick={getimg}>
<p className="fs-1 fw-bold">+</p>
</div>
</div>
</div>
<div className='col-md-4  position-relative '>
<div>
  <img src={port2} alt=""  className='w-100 rounded-4' onClick={getimg}/>
   <div className="imgcover d-flex justify-content-center align-items-center  w-100 h-100 rounded-4 position-absolute top-0 end-0 start-0"onClick={getimg}>
<p className="fs-1 fw-bold">+</p>
</div>
</div>
</div>
<div className='col-md-4 position-relative '>
<div>
  <img src={port3} alt=""  className='w-100 rounded-4' onClick={getimg}/>
   <div className="imgcover d-flex justify-content-center align-items-center  w-100 h-100 rounded-4 position-absolute top-0 end-0 start-0"onClick={getimg}>
<p className="fs-1 fw-bold">+</p>
</div>
</div>
</div>
<div className='col-md-4 position-relative '>
<div>
  <img src={port1} alt=""  className='w-100 rounded-4' onClick={getimg}/>
   <div className="imgcover d-flex justify-content-center align-items-center  w-100 h-100 rounded-4 position-absolute top-0 end-0 start-0"onClick={getimg}>
<p className="fs-1 fw-bold">+</p>
</div>
</div>
</div>
<div className='col-md-4 position-relative '>
<div>
  <img src={port2} alt=""  className='w-100 rounded-4' onClick={getimg}/>
   <div className="imgcover d-flex justify-content-center align-items-center  w-100 h-100 rounded-4 position-absolute top-0 end-0 start-0"onClick={getimg}>
<p className="fs-1 fw-bold">+</p>
</div>
</div>
</div>
<div className='col-md-4 position-relative '>
<div>
  <img src={port3} alt=""  className='w-100 rounded-4' onClick={getimg}/>
   <div className="imgcover d-flex justify-content-center align-items-center  w-100 h-100 rounded-4 position-absolute top-0 end-0 start-0"onClick={getimg}>
<p className="fs-1 fw-bold">+</p>
</div>
</div>
</div>
      </div>
      <div className="layer w-100 d-none  bg-info  position-absolute top-0 bottom-0 start-0 end-0 bg-opacity-25 d-flex justify-content-center align-items-center">
  <div className=" col-md-4 col-sm-8">
<img  alt="" className="layerimg w-100  rounded-4" />
        </div>
      
      </div>
    </div>
  )
}
