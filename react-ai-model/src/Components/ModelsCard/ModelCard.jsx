import React, { useState } from 'react';

const ModelCard = ({model,carts,setCarts}) => {
    const [isSubscribed,setSubscribed]=useState(false)
    const handleSubscription=()=>{
        setSubscribed(true)
        setCarts([...carts,model])
    }
    return (
        <div>
           <div className='shadow-lg rounded-lg boeder'>
                 <div className='flex justify-center items-center bg-zinc-200'>
    <img className='h-40 w-40' src={model.image}/>
 </div>
 <div className='p-5'>
     <h2 className='text-2xl font-bold'>{model.title}</h2>
     <p>{model.description}</p>
     <div>${model.price}/month</div>
     <button onClick={handleSubscription} className='btn bg-red-400 w-full text-white mt-3'>{isSubscribed?'Subscribed':'Subscribed Now'}</button>
    
 </div>

             </div> 
        </div>
    );
};

export default ModelCard;