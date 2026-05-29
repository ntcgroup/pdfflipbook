import React, { useEffect, useRef } from 'react';
import '../styles/Flipbook.css';

export default function Flipbook({ html }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current && html) {
      containerRef.current.innerHTML = html;
    }
  }, [html]);

  return (
    <div className="flipbook-viewer" ref={containerRef}>
      {/* Content will be injected here */}
    </div>
  );
}