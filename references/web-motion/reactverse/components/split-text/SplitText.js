"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./SplitText.module.css";
export default function SplitText({
  text = "",
  as: Tag = "span",
  delay = 35,
  duration = 650,
  distance = 24,
  color = "inherit",
  className = "",
  style,
  ...props
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  let index = 0;
  return (
    <Tag
      {...props}
      ref={ref}
      aria-label={text}
      className={`${styles.text} ${className}`}
      data-visible={visible}
      style={{
        "--split-duration": `${Math.max(0, duration)}ms`,
        "--split-distance": `${distance}px`,
        color,
        ...style,
      }}
    >
      {text.split(/(\s+)/).map((word, w) =>
        /^\s+$/.test(word) ? (
          <span aria-hidden="true" key={w}>
            {word}
          </span>
        ) : (
          <span className={styles.word} aria-hidden="true" key={w}>
            {Array.from(word).map((char) => (
              <span
                className={styles.letter}
                key={index}
                style={{ transitionDelay: `${index++ * Math.max(0, delay)}ms` }}
              >
                {char}
              </span>
            ))}
          </span>
        ),
      )}
    </Tag>
  );
}