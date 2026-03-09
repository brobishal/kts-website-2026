// src/Section.jsx
export default function Section({ children, color }) {
  return (
    <div
      className="flex items-center justify-center h-screen text-4xl text-white"
      style={{ backgroundColor: color }}
    >
      {children}
    </div>
  );
}
