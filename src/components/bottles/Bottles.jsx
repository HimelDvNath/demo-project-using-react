import React, { use, useState } from 'react';
import Bottle from '../bottle/bottle';
import { addToStoredCart } from '../localstorage';

const Bottles = ({bottlesPromise}) => {
    const bottles = use(bottlesPromise);
    // console.log(bottles)
   
    const [cart, setCart] = useState([]);

    const handleAddToCart = (bottle)=>{
        const newCart = [...cart, bottle];
        setCart(newCart);
        addToStoredCart(bottle.id)
    }
    return (
        <div>
            <div>
                <h3>Bottles: {bottles.bottles.length}</h3>  
                <p>Added to new cart: {cart.length}</p>
                {
                    bottles.bottles.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleAddToCart={handleAddToCart}></Bottle>)
                    
                }
            </div>
        </div>
    );
};

export default Bottles;