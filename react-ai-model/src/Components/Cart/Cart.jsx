import React from 'react';

const Cart = ({carts,setCarts}) => {
    const totalPrice=carts.reduce((sum,cart)=>sum+cart.price,0)
    const handlePayment=()=>{
        setCarts([])
    }
    const handleDlt=(cart)=>{
        const filteredArr=carts.filter(c=>c.id!==cart.id)
        setCarts(filteredArr)
    }
    return (
        <div className='py-10'>
           <h2 className='text-2xl font-bold' >Your Cart</h2>
           {
            carts.length===0? (<p className='text-center text-4xl font-bold'>Cart is empty</p>) :
            <>
            <div>
            {
                carts.map(cart=><div className='flex justify-between items-center p-5 border rounded-xl mt-5'>
                    <div className='flex items-center gap-3 '>
                        <div>
                            <img className='h-20 w-20' src={cart.image}/>
                        </div>
                        <div>
                            <h2 className='text-xl font-bold'>{cart.title}</h2>
                        </div>
                        
                    </div>
                    <div className='flex justify-between gap-2 items-center'>
                        <div className='text-2xl font-bold '>${cart.price}/month</div>
                        <button onClick={()=>handleDlt(cart)} className='btn btn-error rounded-full'>X</button>
                    </div>
                </div>)
            }
           </div>
           <div className='flex justify-between items-center rounded-xl bg-black text-white p-10 mt-5'>
            <h2 className='text-2xl font-bold'>Total</h2>
            <p>{totalPrice}</p>
           </div>
           <button onClick={handlePayment} className='btn bg-red-500 rounded-xl text-white w-full mt-4 p-8 text-2xl'>Proced to Checkout</button>
           </>
           
           }
         </div> 
    );
};

export default Cart;