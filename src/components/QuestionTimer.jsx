import { useEffect, useState } from "react";

export default function QuestionTimer({ timeout, onTimeout ,mode }) {
  const [remainingTime, setRemaningTime] = useState(timeout);

  useEffect(() => {
    const time = setTimeout(onTimeout, timeout);

    return () => {
      clearTimeout(time);
    };
  }, [timeout, onTimeout]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaningTime((prev) => prev - 100);
    }, 100);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress id="" max={timeout} value={remainingTime} className={mode}/>;
}
