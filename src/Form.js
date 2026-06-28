import React from 'react'
import './Form.css';
export default function Form({button, click}) {
  return (
    <div>
        <form onSubmit={button}>
            <section className='holder'>
            <label htmlFor="model">Model</label>
            <input type='text' id='model' name='model' required></input>
            </section>
 
            <section className='holder'>
            <label  htmlFor="vendor">Vendor</label>
            <input type='text' id='vendor' name='vendor' required></input>
            </section>
 
 
            <section className='holder'>
            <label  htmlFor="price">Price</label>
            <input type='text' id='price' name='price' required></input>
            </section>
 
 
            <section className='holder'>
            <label  htmlFor="imgUrl">Image Url</label>
            <input type='text' id='imgUrl' name='imgUrl' required></input>
            </section>
           
            <section>
            <button type='submit'>Add</button>
            <span></span>
            <button type='button' onClick={click}>Update</button>
            </section>
        </form>
 
     
    </div>
  )
}