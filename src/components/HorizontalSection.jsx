import React, { useEffect, useRef } from "react";
import "../styles/HorizontalSection.css";

const HorizontalSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const totalScrollWidth = container.scrollWidth - window.innerWidth;
    const totalScrollHeight = section.offsetHeight - window.innerHeight;

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const start = rect.top;
      const end = rect.bottom - window.innerHeight;

      // When section is in view
      if (start <= 0 && end >= 0) {
        const scrollProgress = -start / totalScrollHeight;
        container.style.transform = `translateX(-${scrollProgress * totalScrollWidth}px)`;
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="horizontal-scroll-wrapper" ref={sectionRef}>
      <div className="horizontal-container" ref={containerRef}>
        <div className="horizontal-item item1">Camera View</div>
        <div className="horizontal-item item2">Object Detection</div>
        <div className="horizontal-item item3">QR Scanning</div>
        <div className="horizontal-item item4">Processing</div>
      </div>
    </div>
  );
};

export default HorizontalSection;
