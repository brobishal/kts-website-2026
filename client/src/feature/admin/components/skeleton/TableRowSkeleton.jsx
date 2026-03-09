import React from 'react'

const TableRowSkeleton = () => {
  return (
     <tr className="animate-pulse">
    <td className="px-6 py-2 border border-slate-400">
      <div className="w-10 h-4 bg-gray-300 rounded" />
    </td>
    <td className="w-1/2 px-6 py-2 border border-slate-400">
      <div className="w-full h-4 bg-gray-300 rounded" />
    </td>
    <td className="px-6 py-2 border border-slate-400 w-60">
      <div className="w-20 h-20 bg-gray-300 rounded" />
    </td>
    <td className="px-6 py-2 border border-slate-400">
      <div className="h-4 bg-gray-300 rounded w-28" />
    </td>
    <td className="px-6 py-2 border border-slate-400">
      <div className="flex gap-4">
        <div className="w-6 h-6 bg-gray-300 rounded-full" />
        <div className="w-6 h-6 bg-gray-300 rounded-full" />
        <div className="w-6 h-6 bg-gray-300 rounded-full" />
      </div>
    </td>
  </tr>
  )
}

export default TableRowSkeleton
