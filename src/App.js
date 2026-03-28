import React, { Component } from 'react';
import ProductInput from './User';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      productName: '',
      price: '',
      productImage: ''
    };
  }

  updateProduct = (data) => {
    this.setState(data);
  };

  render() {
    return (
      <div style={{ padding: '30px', textAlign: 'center', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
        <h1>Enter Product Details</h1>
        
        <ProductInput onProductChange={this.updateProduct} />

        <hr style={{ margin: '30px 0' }} />

        <div style={{ display: 'inline-block', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
          <h2>Product Preview</h2>
          {this.state.productImage ? (
            <img 
              src={this.state.productImage} 
              alt="Product" 
              style={{ width: '250px', borderRadius: '5px' }}
            />
          ) : (
            <div style={{ width: '250px', height: '150px', background: '#eee', lineHeight: '150px' }}>No Image</div>
          )}
          <h3>{this.state.productName || 'Product Name'}</h3>
          <p style={{ fontSize: '20px', color: 'green', fontWeight: 'bold' }}>
            {this.state.price ? `$${this.state.price}` : 'Price: $0'}
          </p>
        </div>
      </div>
    );
  }
}

export default App;