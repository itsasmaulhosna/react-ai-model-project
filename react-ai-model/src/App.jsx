
import { useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Cart from './Components/Cart/Cart'
import Footer from './Components/Footer/Footer'
import Models from './Components/Models/Models'
import Navbar from './Components/Navbar/Navbar'

const getModels=async()=>{
  const res=await fetch('/models.json')
  return res.json()
}

const modelsPromise=getModels()

function App() {
 const [active,setActive] =useState('model')
const [carts,setCarts]=useState([])
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      {/* name of each tab group should be unique */}
<div className="tabs tabs-box justify-center">
  <input type="radio" name="my_tabs_1" onClick={()=>setActive('model')} className="tab rounded-full w-40" aria-label="Models" defaultChecked/>
  <input type="radio" name="my_tabs_1" onClick={()=>setActive('cart')} className="tab rounded-full w-40" aria-label={`Carts(${carts.length})`}  />
  
</div>
      {active==='model'? (<Models modelsPromise={modelsPromise} carts={carts} setCarts={setCarts}></Models>) : (<Cart carts={carts} setCarts={setCarts}></Cart>)}
      
      <Footer></Footer>
    </>
  )
}

export default App
