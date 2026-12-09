import { useState } from "react";

// Shows the photo; if the file is missing, shows initials instead of a broken image.
export default function Avatar({ src, name, className = "" }) {
  const [ok, setOk] = useState(Boolean(src));
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

  if (ok) {
    return (
      <img
        src={src}
        alt={name}
        onError={() => setOk(false)}
        className={`object-cover object-top ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={name}
      className={`grid place-items-center bg-teal font-semibold text-white ${className}`}
    >
      {initials}
    </div>
  );
}