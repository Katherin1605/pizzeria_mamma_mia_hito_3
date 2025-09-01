import React from 'react'
import Header from "./Header"
import CardPizza from "./CardPizza"
import { pizzas } from "../assets/js/pizzas"

const Home = ({ addToCart }) => {

    return (
        <>
            <Header />
            <div className='row p-4 my-4'>
                {pizzas.map((pizza) => (
                    <div key={pizza.id} className='col-md-4 mb-4'>
                        <CardPizza 
                            id={pizza.id}
                            name={pizza.name}
                            price={pizza.price}
                            ingredients={pizza.ingredients}
                            img={pizza.img}
                            desc={pizza.desc}
                            addToCart={addToCart}
                        />
                    </div>
                ))}
            </div>
        </>
    )
}

export default Home