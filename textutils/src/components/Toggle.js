import React, { useState } from 'react';

function RedBlueToggle() {
  const [isToggled, setIsToggled] = useState(false); // false = blue (off), true = red (on)

  const handleToggle = () => {
    setIsToggled(!isToggled);
    // Add your logic here (API call, state change, etc.)
    console.log('Toggle is now:', !isToggled ? 'Red (ON)' : 'Blue (OFF)');
  };

  return (
    <div className="form-check form-switch">
      <input
        className="form-check-input"
        type="checkbox"
        role="switch"
        id="redBlueSwitch"
        checked={isToggled}
        onChange={handleToggle}
        style={{
          backgroundColor: isToggled ? '#dc3545' : '#0d6efd', // red when on, blue when off
          borderColor: isToggled ? '#dc3545' : '#0d6efd',
        }}
      />
      <label className="form-check-label" htmlFor="redBlueSwitch">
        {isToggled ? 'Red Mode (ON)' : 'Blue Mode (OFF)'}
      </label>
    </div>
  );
}

export default RedBlueToggle;