import { FaSpinner } from "react-icons/fa";

export default function Spinner({ color = "black" }) {
  return (
    <div className="flex justify-center items-center min-h-[90vh]">
      <div className="flex flex-col items-center">
        <FaSpinner className="animate-spin text-4xl text-indigo-600 mb-4" />
        <p className="text-gray-600 text-lg">جاري تحميل البيانات...</p>
      </div>
    </div>
  );
}
