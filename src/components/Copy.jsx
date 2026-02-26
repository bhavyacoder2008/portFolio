import { useState } from "react";

const Copy = () => {

  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("bhavyaminocha123@gmail.com");
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/40 backdrop-blur-md rounded-xl p-4 shadow-md">

      <div className="text-center sm:text-left text-sky-900 font-semibold text-sm sm:text-lg">
        Reach me through E-Mail 📧 <br />
        <span className="font-bold tracking-wide">
          bhavyaminocha123@gmail.com
        </span>
      </div>

      <button
        onClick={copy}
        className="flex items-center gap-2 px-5 py-3 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 hover:scale-105 active:scale-95 transition-all duration-200"
      >
        {copied ? "Copied ✔️" : "📋 Copy Email"}
      </button>

    </div>
  );
};

export default Copy;