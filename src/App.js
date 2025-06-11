import React from 'react';
import CryptoLanding from './Cryptolanding'; // Import the RestaurantLanding component
import Loading from './loading'

function App() {
  return (
    <div className="App">
      <CryptoLanding/>
      <Loading />
    </div>
  );
}

export default App;