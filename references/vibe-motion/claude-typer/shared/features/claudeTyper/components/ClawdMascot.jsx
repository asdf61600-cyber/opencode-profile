import React from "react";
import PropTypes from "prop-types";

export const ClawdMascot = ({
  title = "Clawd mascot",
  height,
  silhouette = false,
}) => {
  const labelled = typeof title === "string" && title.length > 0;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 274 178"
      role={labelled ? "img" : "presentation"}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
      style={{ height, width: "auto", display: "block" }}
    >
      <path d="m232 42.62h32.17v31.66h-32.17v-31.66z" fill="#DA7756" />
      <path d="M232.5 8.74H40.9V42.62H9.23V74.28H40.9V136.59H232.5V8.74Z" fill="#DA7756" />
      <path d="M57.4 144.59H72.79V172.77H57.4V144.59Z" fill="#DA7756" />
      <path d="M89.29 144.59H105.05V172.77H89.29V144.59Z" fill="#DA7756" />
      <path d="M168.67 144.59H184.27V172.77H168.67V144.59Z" fill="#DA7756" />
      <path d="M200.04 144.59H215.22V172.77H200.04V144.59Z" fill="#DA7756" />
      {silhouette ? null : (
        <>
          <path d="m73.24 42.62h16.26v30.66h-16.26v-30.66z" fill="#000" />
          <path d="m183.9 42.62h16.26v30.66h-16.26v-30.66z" fill="#000" />
        </>
      )}
    </svg>
  );
};

ClawdMascot.propTypes = {
  title: PropTypes.string,
  height: PropTypes.string,
  silhouette: PropTypes.bool,
};

export default ClawdMascot;
