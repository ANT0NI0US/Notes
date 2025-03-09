import ReactQuill from "react-quill-new";
import { AiOutlinePlus } from "react-icons/ai";
import Sidebar from "./components/Sidebar";
import useNotesStore from "./store";
import "react-quill-new/dist/quill.snow.css";

const modules = {
  toolbar: [["bold", "italic", "underline", "strike"]],
};

const formats = ["bold", "italic", "underline", "strike"];

export default function App() {
  const {
    editorContent,
    noteColor,
    currentNoteIndex,
    setEditorContent,
    setNoteColor,
    addOrUpdateNote,
  } = useNotesStore();

  return (
    <div className="h-screen flex flex-col sm:flex-row">
      <Sidebar />
      {/* Main Area */}
      <div className="sm:w-2/3 p-4 flex flex-col sm:p-8 h-2/3 sm:h-full">
        {/* Text Editor (React Quill) */}
        <div className="rounded-lg h-[300px] sm:h-[400px] mb-[4rem] md:mb-[3rem]">
          <ReactQuill
            value={editorContent}
            onChange={setEditorContent}
            placeholder="Write your note here..."
            theme="snow"
            modules={modules}
            formats={formats}
            className="bg-white h-full mb-[2rem]"
          />
        </div>

        {/* Color Selector */}
        <div className="flex items-center mt-4 space-x-4">
          <label htmlFor="noteColor">Choose a note color: </label>
          <input
            type="color"
            id="noteColor"
            value={noteColor}
            onChange={(e) => setNoteColor(e.target.value)}
            className="w-10 h-10 p-1 border rounded-full"
          />
        </div>

        {/* Save Button */}
        <button
          className="bg-blue-500 text-white py-2 cursor-pointer gap-1 px-4 mt-4 rounded-lg shadow-lg hover:bg-blue-600 flex items-center w-fit"
          aria-label={currentNoteIndex !== null ? "Update Note" : "Save Note"}
          onClick={addOrUpdateNote}
        >
          <AiOutlinePlus />
          {currentNoteIndex !== null ? "Update Note" : "Save Note"}
        </button>
      </div>
    </div>
  );
}
