import { useRouter } from "next/navigation";
import React from "react";

function ContextMenu({ data }) {
  const router = useRouter();
  return (
    <div
      className={`z-10  bg-white divide-y divide-gray-100  shadow-2xl border border-gray-600 w-44
      fixed right-5 top-20 
      `}
    >
      <ul className="py-2 text-sm text-gray-700 ">
        {data.map(({ name, callback }, index) => {
          return (
            <li
              key={index}
              onClick={callback}
              className="block px-4 py-2 hover:bg-gray-200  cursor-pointer"
            >
              {name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ContextMenu;
