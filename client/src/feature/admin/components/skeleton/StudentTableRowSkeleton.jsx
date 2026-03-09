const StudentTableRowSkeleton = () => {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: 8 }).map((_, i) => (
        <td key={i} className="px-6 py-2 border border-slate-400">
          <div className="w-full h-4 bg-gray-300 rounded" />
        </td>
      ))}
    </tr>
  );
};

export default StudentTableRowSkeleton;
