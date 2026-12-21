"use client";
import styles from "./ReceiptCard.module.css";
export default function ReceiptCard({
  title,
  subtitle,
  items = [],
  totalLabel,
  total,
  footer,
  color = "#373029",
  paperColor = "#e9dfce",
  className = "",
  style,
}) {
  return (
    <div
      className={`${styles.root} ${className}`}
      style={{ "--ink": color, "--paper": paperColor, ...style }}
    >
      <div className={styles.paper}>
        {title && <div className={styles.title}>{title}</div>}
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
        <dl className={styles.items}>
          {items.map((item, i) => (
            <div key={item.id ?? i} className={styles.row}>
              <dt>
                {item.label}
                {item.detail && <small>{item.detail}</small>}
              </dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
        {(totalLabel || total != null) && (
          <div className={styles.total}>
            <span>{totalLabel}</span>
            <strong>{total}</strong>
          </div>
        )}
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}