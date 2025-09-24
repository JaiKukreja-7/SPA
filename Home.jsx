import React from "react";

function Home() {
  const showAlert = () => {
    alert("Hello from Home Page!");
  };

  return (
    <div>
      <h2>Welcome to the Home Page</h2>
      <button onClick={showAlert}>Click Me</button>
    </div>
  );
}

export default Home;
