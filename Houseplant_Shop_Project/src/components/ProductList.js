
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/cartSlice';

const products = [
  {id:1, name:'Fiddle Leaf Fig', price:25, category:'Indoor', thumbnail:'https://via.placeholder.com/50'},
  {id:2, name:'Snake Plant', price:15, category:'Indoor', thumbnail:'https://via.placeholder.com/50'},
  {id:3, name:'Aloe Vera', price:10, category:'Succulent', thumbnail:'https://via.placeholder.com/50'},
  {id:4, name:'Monstera', price:20, category:'Indoor', thumbnail:'https://via.placeholder.com/50'},
  {id:5, name:'Cactus', price:12, category:'Succulent', thumbnail:'https://via.placeholder.com/50'},
  {id:6, name:'Palm', price:18, category:'Outdoor', thumbnail:'https://via.placeholder.com/50'},
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  return (
    <div style={{padding:'20px'}}>
      <h2>Product Listing</h2>
      {['Indoor','Succulent','Outdoor'].map(cat => (
        <div key={cat}>
          <h3>{cat}</h3>
          <div style={{display:'flex', gap:'10px'}}>
            {products.filter(p => p.category===cat).map(p => (
              <div key={p.id} style={{border:'1px solid #ccc', padding:'10px'}}>
                <img src={p.thumbnail} alt={p.name} />
                <p>{p.name}</p>
                <p>${p.price}</p>
                <button 
                  onClick={() => dispatch(addItem(p))}
                  disabled={cartItems[p.id]}
                >{cartItems[p.id] ? 'Added' : 'Add to Cart'}</button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
