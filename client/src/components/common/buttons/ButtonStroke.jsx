
export default function ButtonStroke({ className, btnName }) {
  return (
    <button
      className={` w-fit rounded-lg text-base cursor-pointer  border-2 border-3xl px-5 py-2 ${className} text-white `}
    >
      {btnName}
    </button>
  );
}
