"use client";
import styles from "./StackedBreadcrumbs.module.css";
export default function StackedBreadcrumbs({
  items = [],
  label = "Breadcrumb",
  color = "#cbb399",
  background = "#2d2721",
  className = "",
  style,
}) {
  return (
    <nav
      className={`${styles.root} ${className}`}
      aria-label={label}
      style={{ "--color": color, "--background": background, ...style }}
    >
      <ol>
        {items.map((item, i) => (
          <li key={item.id ?? i} style={{ zIndex: items.length - i }}>
            {i === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <a href={item.href}>{item.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}