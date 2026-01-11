import { LoaderCircle } from "lucide-react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center  ">
      <LoaderCircle size={40} className="text-pink-500 animate-spin drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
    </div>
  );
};

export default Loading;