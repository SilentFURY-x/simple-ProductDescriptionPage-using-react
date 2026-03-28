import React, { useState } from 'react';

const ProductInput = ({ onProductChange }) => {
  const [info, setInfo] = useState({
    productName: '',
    price: '',
    productImage: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const updatedInfo = { ...info, [name]: value };
    setInfo(updatedInfo);
    
    onProductChange(updatedInfo);
  };

  const inputStyle = {
    padding: '10px',
    margin: '5px',
    width: '250px',
    borderRadius: '4px',
    border: '1px solid #ccc'
  };

  return (
    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', display: 'inline-block' }}>
      <h3>Enter Product Details</h3>
      <input 
        type="text" 
        name="productName" 
        placeholder="Product Name" 
        style={inputStyle}
        onChange={handleInputChange} 
      />
      <br />
      <input 
        type="number" 
        name="price" 
        placeholder="Price" 
        style={inputStyle}
        onChange={handleInputChange} 
      />
      <br />
      <input 
        type="text" 
        name="productImage" 
        placeholder="Image URL" 
        style={inputStyle}
        onChange={handleInputChange} 
      />
    </div>
  );
};

export default ProductInput;