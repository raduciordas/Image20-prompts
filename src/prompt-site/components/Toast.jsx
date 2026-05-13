import { useEffect, useState } from 'react';

export default function Toast({ message, onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 300);
    }, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className={`ps-toast ${visible ? 'ps-toast--in' : 'ps-toast--out'}`}>
      <span className="ps-toast__icon">✓</span>
      {message}
    </div>
  );
}
