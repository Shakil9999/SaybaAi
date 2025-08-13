import { Eraser, Sparkles } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const RemoveBackground = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("image", input);

      const { data } = await axios.post(
        "api/ai/remove-image-background",
        formData,
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) {
        setContent(data.content);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700">
      {/* left col */}

      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-[#ff4938]" />
          <h1 className="text-xl font-semibold">Remove Background</h1>
        </div>
        <p className="mt-6 text-sm font-medium">Upload Image</p>
        <input
          onChange={(e) => setInput(e.target.files[0])}
          type="file"
          accept="image/*"
          className="w-full p-2 px-3 mt-2 cursor-pointer text-gray-600 outline-none text-sm rounded-md border border-gray-300"
          required
        />

        <p className="text-xs text-gray-500 font-light mt-2">
          Support JPG, PNG, and Other image formate
        </p>

        <button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 
            bg-gradient-to-r  from-[#f6ab41] to-[#ff5938] text-white 
            px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer
            transform transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
            hover:shadow-xl hover:scale-[1.02]
            active:scale-95 active:shadow-md"
        >
          {loading ? (
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin"></span>
          ) : (
            <Eraser className="w-5" />
          )}
          Remove Background
        </button>
      </form>

      {/* right col */}
      <div className="w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-96 ">
        <div className="flex items-center gap-3">
          <Eraser className="w-5 h-5 text-[#ff5938]" />
          <h1 className="text-xl font-semibold">Processed Image</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-sm flex flex-col items-center gap-5 text-gray-400">
              <Eraser className="w-9 h-9" />
              <p>Upload an image and click "Remove Background"</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col flex-1 mt-3">
            <img
              className="w-full h-full rounded-md border border-gray-200"
              src={content}
              alt="Processed"
            />

            {/* Download Button */}
            {content && (
              <a
                href={content}
                download="processed-image.png"
                className="mt-4 px-4 py-2 bg-gradient-to-r from-[#f6ab41] to-[#ff5938] 
               text-white rounded-lg text-sm text-center 
               transform transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
               hover:shadow-xl hover:scale-[1.02] active:scale-95 active:shadow-md"
              >
                Download Image
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RemoveBackground;
