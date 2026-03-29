import React, { use,} from 'react';
import ModelCard from '../ModelsCard/ModelCard';

const Models = ({modelsPromise,carts,setCarts}) => {
    const models=use(modelsPromise)
    
    return (
        <div className='py-20 container mx-auto'>
           <div className='text-center'>
            <h2 className='text-5xl font-bold'>Choose your AI models</h2> 
           <p>One subscription gives you all fornteiner ai</p>
           </div>
           <div className='grid md:grid-cols-3 gap-5'>
            {models.map(model=>
            <ModelCard model={model} carts={carts} setCarts={setCarts}></ModelCard>
//             <div className='shadow-lg rounded-lg boeder'>
//                 <div className='flex justify-center items-center bg-zinc-200'>
//     <img className='h-40 w-40' src={model.image}/>
// </div>
// <div className='p-5'>
//     <h2 className='text-2xl font-bold'>{model.title}</h2>
//     <p>{model.description}</p>
//     <div>${model.price}/month</div>
//     <button onClick={()=>setSubscribed(true)} className='btn bg-red-400 w-full text-white mt-3'>{isSubscribed?'Subscribed':'Subscribed Now'}</button>
    
// </div>

//             </div>



            )}
           </div>
        </div>
    );
};

export default Models;