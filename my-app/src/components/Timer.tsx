import React, { useEffect, useState } from "react";

interface Props {
  duration: number;
  onTimeUp: () => void;
  resetFlag: boolean;
}

const Timer: React.FC<Props> = ({ duration, onTimeUp, resetFlag }) => {
  const [time, setTime] = useState(duration);

  useEffect(() => {
    setTime(duration);
  }, [resetFlag, duration]);

  useEffect(() => {
    if (time <= 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => setTime((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [time, onTimeUp]);

  return <div className="timer"> Time Left: {time}s</div>;
};

export default Timer;


