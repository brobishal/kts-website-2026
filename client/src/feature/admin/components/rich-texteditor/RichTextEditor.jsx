// // // RichTextEditor.jsx

// // import { useEffect } from "react";
// // import { useEditor, EditorContent } from "@tiptap/react";
// // import StarterKit from "@tiptap/starter-kit";
// // import TextStyle from "@tiptap/extension-text-style";
// // import Color from "@tiptap/extension-color";
// // import ListItem from "@tiptap/extension-list-item";

// // // Toolbar Component
// // const MenuBar = ({ editor }) => {
// //   if (!editor) return null;

// //   return (
// //     <div className="flex flex-wrap gap-2 p-2 border rounded bg-gray-50">
// //       <button
// //         onClick={() => editor.chain().focus().toggleBold().run()}
// //         disabled={!editor.can().chain().focus().toggleBold().run()}
// //         className={`px-2 py-1 rounded ${
// //           editor.isActive("bold") ? "bg-blue-500 text-white" : "bg-white"
// //         }`}
// //       >
// //         Bold
// //       </button>
// //       <button
// //         onClick={() => editor.chain().focus().toggleItalic().run()}
// //         disabled={!editor.can().chain().focus().toggleItalic().run()}
// //         className={`px-2 py-1 rounded ${
// //           editor.isActive("italic") ? "bg-blue-500 text-white" : "bg-white"
// //         }`}
// //       >
// //         Italic
// //       </button>
// //       <button
// //         onClick={() => editor.chain().focus().toggleStrike().run()}
// //         className={`px-2 py-1 rounded ${
// //           editor.isActive("strike") ? "bg-blue-500 text-white" : "bg-white"
// //         }`}
// //       >
// //         Strike
// //       </button>
// //       <button
// //         onClick={() => editor.chain().focus().setParagraph().run()}
// //         className={`px-2 py-1 rounded ${
// //           editor.isActive("paragraph") ? "bg-blue-500 text-white" : "bg-white"
// //         }`}
// //       >
// //         Paragraph
// //       </button>
// //       {[1, 2, 3, 4, 5, 6].map((level) => (
// //         <button
// //           key={level}
// //           onClick={() =>
// //             editor.chain().focus().toggleHeading({ level }).run()
// //           }
// //           className={`px-2 py-1 rounded ${
// //             editor.isActive("heading", { level })
// //               ? "bg-blue-500 text-white"
// //               : "bg-white"
// //           }`}
// //         >
// //           H{level}
// //         </button>
// //       ))}
// //       <button
// //         onClick={() => editor.chain().focus().toggleBulletList().run()}
// //         className={`px-2 py-1 rounded ${
// //           editor.isActive("bulletList") ? "bg-blue-500 text-white" : "bg-white"
// //         }`}
// //       >
// //         Bullet
// //       </button>
// //       <button
// //         onClick={() => editor.chain().focus().toggleOrderedList().run()}
// //         className={`px-2 py-1 rounded ${
// //           editor.isActive("orderedList") ? "bg-blue-500 text-white" : "bg-white"
// //         }`}
// //       >
// //         Numbered
// //       </button>
// //       <button
// //         onClick={() => editor.chain().focus().undo().run()}
// //         className="px-2 py-1 bg-white rounded"
// //       >
// //         Undo
// //       </button>
// //       <button
// //         onClick={() => editor.chain().focus().redo().run()}
// //         className="px-2 py-1 bg-white rounded"
// //       >
// //         Redo
// //       </button>
// //     </div>
// //   );
// // };

// // // RichTextEditor Component
// // const RichTextEditor = ({ defaultValue = "", onChange, richTextEditorRef }) => {
// //   const editor = useEditor({
// //     extensions: [
// //       Color.configure({ types: [TextStyle.name, ListItem.name] }),
// //       TextStyle.configure({ types: [ListItem.name] }),
// //       StarterKit.configure({
// //         bulletList: { keepMarks: true, keepAttributes: false },
// //         orderedList: { keepMarks: true, keepAttributes: false },
// //       }),
// //     ],
// //     content: defaultValue,
// //     onUpdate: ({ editor }) => {
// //       onChange?.(editor.getHTML());
// //     },
// //   });

// //   // Expose editor instance to parent via ref
// //   useEffect(() => {
// //     if (richTextEditorRef && editor) {
// //       richTextEditorRef.current = editor;
// //     }
// //   }, [editor, richTextEditorRef]);

// //   if (!editor) return <div>Loading editor...</div>;

// //   return (
// //     <div className="flex flex-col gap-3">
// //       <MenuBar editor={editor} />
// //       <EditorContent
// //         editor={editor}
// //         className="min-h-[200px]  rounded"
// //       />
// //     </div>
// //   );
// // };

// // export default RichTextEditor;

// import { useEffect } from "react";
// import { useEditor, EditorContent } from "@tiptap/react";
// import StarterKit from "@tiptap/starter-kit";
// import TextStyle from "@tiptap/extension-text-style";
// import Color from "@tiptap/extension-color";
// import ListItem from "@tiptap/extension-list-item";

// // Toolbar Component
// const MenuBar = ({ editor }) => {
//   if (!editor) return null;

//   return (
//     <div className="flex flex-wrap gap-2 p-2 border rounded bg-gray-50">
//       <button
//         onClick={() => editor.chain().focus().toggleBold().run()}
//         disabled={!editor.can().chain().focus().toggleBold().run()}
//         className={`px-2 py-1 rounded ${
//           editor.isActive("bold") ? "bg-blue-500 text-white" : "bg-white"
//         }`}
//       >
//         Bold
//       </button>
//       <button
//         onClick={() => editor.chain().focus().toggleItalic().run()}
//         disabled={!editor.can().chain().focus().toggleItalic().run()}
//         className={`px-2 py-1 rounded ${
//           editor.isActive("italic") ? "bg-blue-500 text-white" : "bg-white"
//         }`}
//       >
//         Italic
//       </button>
//       <button
//         onClick={() => editor.chain().focus().toggleStrike().run()}
//         className={`px-2 py-1 rounded ${
//           editor.isActive("strike") ? "bg-blue-500 text-white" : "bg-white"
//         }`}
//       >
//         Strike
//       </button>
//       <button
//         onClick={() => editor.chain().focus().setParagraph().run()}
//         className={`px-2 py-1 rounded ${
//           editor.isActive("paragraph") ? "bg-blue-500 text-white" : "bg-white"
//         }`}
//       >
//         Paragraph
//       </button>
//       {[1, 2, 3, 4, 5, 6].map((level) => (
//         <button
//           key={level}
//           onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
//           className={`px-2 py-1 rounded ${
//             editor.isActive("heading", { level })
//               ? "bg-blue-500 text-white"
//               : "bg-white"
//           }`}
//         >
//           H{level}
//         </button>
//       ))}
//       <button
//         onClick={() => editor.chain().focus().toggleBulletList().run()}
//         className={`px-2 py-1 rounded ${
//           editor.isActive("bulletList") ? "bg-blue-500 text-white" : "bg-white"
//         }`}
//       >
//         Bullet
//       </button>
//       <button
//         onClick={() => editor.chain().focus().toggleOrderedList().run()}
//         className={`px-2 py-1 rounded ${
//           editor.isActive("orderedList") ? "bg-blue-500 text-white" : "bg-white"
//         }`}
//       >
//         Numbered
//       </button>
//       <button
//         onClick={() => editor.chain().focus().undo().run()}
//         className="px-2 py-1 bg-white rounded"
//       >
//         Undo
//       </button>
//       <button
//         onClick={() => editor.chain().focus().redo().run()}
//         className="px-2 py-1 bg-white rounded"
//       >
//         Redo
//       </button>
//     </div>
//   );
// };

// // RichTextEditor Component
// const RichTextEditor = ({
//   defaultValue = "",
//   onChange,
//   richTextEditorRef,
//   resetEditor,
// }) => {
//   const editor = useEditor({
//     extensions: [
//       Color.configure({ types: [TextStyle.name, ListItem.name] }),
//       TextStyle.configure({ types: [ListItem.name] }),
//       StarterKit.configure({
//         bulletList: { keepMarks: true, keepAttributes: false },
//         orderedList: { keepMarks: true, keepAttributes: false },
//       }),
//     ],
//     content: defaultValue,
//     onUpdate: ({ editor }) => {
//       onChange?.(editor.getHTML());
//     },
//   });

//   // Reset editor content when resetEditor changes
//   useEffect(() => {
//     if (resetEditor && editor) {
//       editor.commands.clearContent(); // Clear the editor content
//     }
//   }, [resetEditor, editor]);

//   // Expose the editor instance to the parent component via ref
//   useEffect(() => {
//     if (richTextEditorRef && editor) {
//       richTextEditorRef.current = editor;
//     }
//   }, [editor, richTextEditorRef]);

//   if (!editor) return <div>Loading editor...</div>;

//   return (
//     <div className="flex flex-col gap-3">
//       <MenuBar editor={editor} />
//       <EditorContent editor={editor} className="min-h-[200px] rounded" />
//     </div>
//   );
// };

// export default RichTextEditor;

import { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextStyle from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import ListItem from "@tiptap/extension-list-item";

// Toolbar Component
const MenuBar = ({ editor }) => {
  if (!editor) return null;

  return (
    <div className="flex flex-wrap gap-2 p-2 border rounded bg-gray-50">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        className={`px-2 py-1 rounded ${
          editor.isActive("bold") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        Bold
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={`px-2 py-1 rounded ${
          editor.isActive("italic") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        Italic
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={`px-2 py-1 rounded ${
          editor.isActive("strike") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        Strike
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={`px-2 py-1 rounded ${
          editor.isActive("paragraph") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        Paragraph
      </button>
      {[1, 2, 3, 4, 5, 6].map((level) => (
        <button
          type="button"
          key={level}
          onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
          className={`px-2 py-1 rounded ${
            editor.isActive("heading", { level })
              ? "bg-blue-500 text-white"
              : "bg-white"
          }`}
        >
          H{level}
        </button>
      ))}
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`px-2 py-1 rounded ${
          editor.isActive("bulletList") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        Bullet
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`px-2 py-1 rounded ${
          editor.isActive("orderedList") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        Numbered
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        className="px-2 py-1 bg-white rounded"
      >
        Undo
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        className="px-2 py-1 bg-white rounded"
      >
        Redo
      </button>
    </div>
  );
};

// RichTextEditor Component
const RichTextEditor = ({
  defaultValue = "", // Set default value for content
  onChange,
  richTextEditorRef,
  resetEditor,
}) => {
  const editor = useEditor({
    extensions: [
      Color.configure({ types: [TextStyle.name, ListItem.name] }),
      TextStyle.configure({ types: [ListItem.name] }),
      StarterKit.configure({
        bulletList: { keepMarks: true, keepAttributes: false },
        orderedList: { keepMarks: true, keepAttributes: false },
      }),
    ],
    content: defaultValue, // Set content to the editor
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML()); // Update the content when editor is changed
    },
  });

  // Reset editor content when resetEditor changes
  useEffect(() => {
    if (resetEditor && editor) {
      editor.commands.clearContent(); // Clear the editor content
    }
  }, [resetEditor, editor]);

  // Expose the editor instance to the parent component via ref
  useEffect(() => {
    if (richTextEditorRef && editor) {
      richTextEditorRef.current = editor;
    }
  }, [editor, richTextEditorRef]);

  if (!editor) return <div>Loading editor...</div>;

  return (
    <div className="flex flex-col gap-3">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} className="min-h-[200px] rounded" />
    </div>
  );
};

export default RichTextEditor;
