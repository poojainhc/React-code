import { useState, useEffect } from "react";

const Clock = ({ Color }) => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ color: Color, fontSize: "24px", fontWeight: "bold" }}>
      {time}
    </div>
  );
};

export default Clock;
