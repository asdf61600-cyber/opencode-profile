import styles from "./BorderBeam.module.css";
export default function BorderBeam({
  children,
  color = "#b5f5d1",
  secondaryColor = "#7c83ff",
  duration = 6,
  borderWidth = 1,
  borderRadius = 16,
  className = "",
  style,
  ...props
}) {
  return (
    <div
      {...props}
      className={`${styles.beam} ${className}`}
      style={{
        "--beam-color": color,
        "--beam-secondary": secondaryColor,
        "--beam-duration": `${Math.max(0.2, duration)}s`,
        "--beam-width": `${Math.max(0, borderWidth)}px`,
        "--beam-radius": `${Math.max(0, borderRadius)}px`,
        ...style,
      }}
    >
      <div className={styles.content}>{children}</div>
    </div>
  );
}