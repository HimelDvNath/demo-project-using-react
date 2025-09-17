import React from 'react';

const Bottle = ({bottle, handleAddToCart}) => {
    // console.log(bottle)
    return (
        <div className='card flex justify-start items-start'>
            <h3>Name: {bottle.name}</h3>
            <p>Volume: {bottle.volume_ml} ml</p>
            <p>
                Material: {bottle.material}
            </p>
            <p>Price: {bottle.price_usd} USD</p>
            <button onClick={()=> handleAddToCart(bottle)}>Buy Now!</button>
        </div>
    );
};

export default Bottle;