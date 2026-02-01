import { useState } from "react";

const DodgeButton = () => {
  const [pos, setPos] = useState({ x: 100, y: 100 });

  const dodge = () => {
    const btnWidth = 100;
    const btnHeight = 40;

    const maxX = window.innerWidth - btnWidth;
    const maxY = window.innerHeight - btnHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    setPos({ x, y });
  };

  return (
    <button
      onMouseEnter={dodge}
      style={{
        position: "absolute",
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: "transform 0.2s ease",
        padding: "10px 20px",
        cursor: "pointer"
      }}
    >
      No 🥺
    </button>
  );
};

export default DodgeButton;
