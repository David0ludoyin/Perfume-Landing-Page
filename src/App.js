import React from 'react';
import EcommerceLanding from './Page'; // Import the RestaurantLanding component
import Loading from './loading'

function App() {
  return (
    <div className="app">
      <EcommerceLanding/>
      <Loading />
    </div>
  );
}

export default App;