"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./InfiniteMarquee.module.css";
const EMPTY_ITEMS = [];
export default function InfiniteMarquee({
  items = EMPTY_ITEMS,
  renderItem,
  duration = 25,
  gap = 24,
  reverse = false,
  pauseOnHover = true,
  fade = true,
  label = "Scrolling collection",
  className = "",
  style,
  ...props
}) {
  const root = useRef(null),
    group = useRef(null);
  const [copies, setCopies] = useState(2);
  useEffect(() => {
    const container = root.current;
    const content = group.current;
    if (!container || !content || items.length === 0) return;
    let active = true;
    const resize = new ResizeObserver(() => {
      // A queued notification can arrive after cleanup or a preview replay.
      if (!active || !container.isConnected || !content.isConnected) return;
      const width = content.scrollWidth;
      const containerWidth = container.clientWidth;
      if (width <= 0 || containerWidth <= 0) return;
      setCopies(Math.max(2, Math.ceil(containerWidth / width) + 1));
    });
    resize.observe(container);
    resize.observe(content);
    return () => {
      active = false;
      resize.disconnect();
    };
  }, [items]);
  return (
    <div
      {...props}
      ref={root}
      role="region"
      aria-label={label}
      className={`${styles.marquee} ${className}`}
      data-pause={pauseOnHover}
      data-fade={fade}
      style={{
        "--marquee-duration": `${Math.max(1, duration)}s`,
        "--marquee-gap": `${Math.max(0, gap)}px`,
        "--marquee-direction": reverse ? "reverse" : "normal",
        ...style,
      }}
    >
      <div className={styles.track}>
        {Array.from({ length: copies }, (_, copy) => (
          <div
            ref={copy === 0 ? group : undefined}
            className={styles.group}
            key={copy}
            aria-hidden={copy > 0 ? true : undefined}
            inert={copy > 0 ? true : undefined}
          >
            {items.map((item, index) => (
              <div className={styles.item} key={item?.id ?? index}>
                {renderItem ? renderItem(item, index) : item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}