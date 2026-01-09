import { useState, useEffect } from "react";
export default function QuestionTimer({ timeout, onTimeOut, mode }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    console.log("set timeout đc gọi");
    const cleanTimeout = setTimeout(onTimeOut, timeout);

    return () => {
      clearTimeout(cleanTimeout);
    };
  }, [timeout, onTimeOut]);

  useEffect(() => {
    console.log("set interval đc gọi");
    const cleanInterval = setInterval(() => {
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 100);
    }, 100);

    return () => {
      clearInterval(cleanInterval);
    };
  }, []);

  return (
    <>
      <progress max={timeout} value={remainingTime} className={mode}></progress>
    </>
  );
}
