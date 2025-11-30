import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate(-1)}
            className="
        flex items-center gap-2
        px-4 py-2
        bg-black text-white font-medium
        rounded-lg shadow-md
        hover:bg-gray-800 transition-all
 relative mt-16 mb-4 
        fixed top-3 left-3
        z-[999999]  /* Sabke upar */
        pointer-events-auto
      "
        >
            <ArrowLeft size={18} />
            Back
        </button>
    );
}
