const ContactTableRowSkeleton = () => {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: 6 }).map((_, i) => (
        <td key={i} className="px-6 py-4 border border-slate-300">
          <div className="w-full h-4 bg-gray-300 rounded" />
        </td>
      ))}
         <td className="px-6 py-2 border border-slate-400">
        <div className="flex gap-4">
          <div className="w-6 h-6 bg-gray-300 rounded-full" />
          <div className="w-6 h-6 bg-gray-300 rounded-full" />
        </div>
      </td>
    </tr>
  );
};

export default ContactTableRowSkeleton;
