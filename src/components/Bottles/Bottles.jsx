import React, { use, useEffect, useState } from 'react';
import Bottle from '../Bottle/Bottle';
import './Bottles.css'
import { addToStoredCart, getStoreCart, removeFromCart } from '../../utilities/localstorage';
import Cart from '../Cart/Cart';

const Bottles = ({ bottlesPromise }) => {
    const bottles = use(bottlesPromise);
    const [cart, setCart] = useState([]);


    useEffect(() => {
        const storedCardIds = getStoreCart();

        const storedCart = [];
        
        for(const id of storedCardIds){
            console.log(id);
            const cartBottle = bottles.find(bottle => bottle.id === id);
            
            if(cartBottle){
               storedCart.push(cartBottle);
            }
        }

        console.log('stored cart', storedCart);
        setCart(storedCart);

    }, [bottles])


    const handleAddToCart = (bottle) => {
        console.log('bottle will be added to the cart', bottle);

        const newCart = [...cart, bottle];
        setCart(newCart);

        addToStoredCart(bottle.id);

    }

    const handleRemoveFromCart = id => {
        console.log('remove item', id);

        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart);
        removeFromCart(id);
    }


    return (
        <div>
            <h3>Bottles: {bottles.length}</h3>
            <p>Added to Cart: {cart.length}</p>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className='bottles-container'>
                {
                    bottles.map(bottle => <Bottle
                        key={bottle.id} bottle={bottle} handleAddToCart={handleAddToCart}
                    ></Bottle>)
                }
            </div>
        </div>
    );
};

export default Bottles;