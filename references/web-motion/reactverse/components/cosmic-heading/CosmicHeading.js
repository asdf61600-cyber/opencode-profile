"use client";

import React, { useEffect, useRef } from "react";
import styles from "./CosmicHeading.module.css";

export default function CosmicHeading({ text = "", className }) {
  const containerRef = useRef(null);
  const letterRefs = useRef([]);
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const lastPositionRef = useRef({ x: null, y: null });

  // Reset letter refs on each render so indices stay aligned
  letterRefs.current = [];

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updatePosition = (x, y) => {
      const rect = container.getBoundingClientRect();
      mousePositionRef.current = {
        x: x - rect.left,
        y: y - rect.top,
      };
    };

    const handleMouseMove = (event) => {
      updatePosition(event.clientX, event.clientY);
    };

    const handleTouchMove = (event) => {
      const touch = event.touches[0];
      if (touch) {
        updatePosition(touch.clientX, touch.clientY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("touchmove", handleTouchMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  useEffect(() => {
    const radius = 120;

    const calculateDistance = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);

    const calculateFalloff = (distance) => {
      const norm = Math.min(Math.max(1 - distance / radius, 0), 1);
      return norm * norm;
    };

    const fromSettings = "'wght' 350";
    const toSettings = "'wght' 750";

    const parseSettings = (settingsStr) =>
      new Map(
        settingsStr.split(",").map((s) => {
          const trimmed = s.trim();
          const [name, value] = trimmed.split(" ");
          return [name.replace(/['"]/g, ""), parseFloat(value)];
        }),
      );

    const fromParsed = parseSettings(fromSettings);
    const toParsed = parseSettings(toSettings);

    const axes = Array.from(fromParsed.entries()).map(([axis, fromValue]) => ({
      axis,
      fromValue,
      toValue: toParsed.get(axis) ?? fromValue,
    }));

    let frameId;

    const loop = () => {
      const container = containerRef.current;
      if (!container) {
        frameId = requestAnimationFrame(loop);
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const { x, y } = mousePositionRef.current;

      if (lastPositionRef.current.x === x && lastPositionRef.current.y === y) {
        frameId = requestAnimationFrame(loop);
        return;
      }

      lastPositionRef.current = { x, y };

      letterRefs.current.forEach((letter, index) => {
        if (!letter) return;

        const rect = letter.getBoundingClientRect();
        const letterCenterX = rect.left + rect.width / 2 - containerRect.left;
        const letterCenterY = rect.top + rect.height / 2 - containerRect.top;

        const distance = calculateDistance(
          mousePositionRef.current.x,
          mousePositionRef.current.y,
          letterCenterX,
          letterCenterY,
        );

        if (distance >= radius) {
          letter.style.fontVariationSettings = fromSettings;
          return;
        }

        const falloffValue = calculateFalloff(distance);
        const newSettings = axes
          .map(({ axis, fromValue, toValue }) => {
            const interpolated =
              fromValue + (toValue - fromValue) * falloffValue;
            return `'${axis}' ${interpolated}`;
          })
          .join(", ");

        letter.style.fontVariationSettings = newSettings;
      });

      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(frameId);
  }, []);

  const content = text || "";
  const words = content.split(" ");
  let letterIndex = 0;

  const headingClassName = [styles.title, className].filter(Boolean).join(" ");

  return (
    <h1 className={headingClassName} ref={containerRef}>
      <span
        className={`${styles.accent} ${styles.variableProximity}`}
        aria-hidden="true"
      >
        {words.map((word, wordIndex) => (
          <span
            key={wordIndex}
            style={{ display: "inline-block", whiteSpace: "nowrap" }}
          >
            {word.split("").map((letter) => {
              const currentIndex = letterIndex++;
              return (
                <span
                  key={currentIndex}
                  ref={(el) => {
                    letterRefs.current[currentIndex] = el;
                  }}
                  style={{
                    display: "inline-block",
                  }}
                >
                  {letter}
                </span>
              );
            })}
            {wordIndex < words.length - 1 && (
              <span style={{ display: "inline-block" }}>&nbsp;</span>
            )}
          </span>
        ))}
      </span>
      <span className={styles.srOnly}>{content}</span>
    </h1>
  );
}