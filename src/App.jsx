import { useState } from 'react'
import './App.css'

function App() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded(prev => !prev)
  };

  return (
    <div>
      <h2>Conditional rendering!</h2>
      {isExpanded ?
        <button onClick={handleToggle}>Close the intro</button> :
        <button onClick={handleToggle}>Open the intro</button>}
      {isExpanded && <p>Welcome!</p>}
    </div>
  );
}

export default App
