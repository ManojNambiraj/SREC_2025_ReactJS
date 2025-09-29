import React, { useState } from 'react'

function BasicHook() {
 
    const [state, setState] = useState(0) 

    const handleLike = () => {
      setState(state + 1)
    }
  
    const handleDislike = () => {
      setState(state - 1);
    }
  
    return (
      <div className="App">
        <h1>{state}</h1>
  
        <button onClick={handleLike}>Like 👍</button>
  
        <button onClick={handleDislike}>Dislike 👎</button>
      </div>
    );
}

export default BasicHook
