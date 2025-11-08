import React, { useState } from "react";
import axios from "axios";

export default function PostStory() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const submitStory = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/stories", {
      title,
      content,
      tags: tags.split(",").map(t => t.trim())
    });
    setTitle(""); setContent(""); setTags("");
    alert("Story posted anonymously ✨");
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-indigo-600">Share Your Story</h1>
      <form onSubmit={submitStory}>
        <input 
          type="text"
          placeholder="Story Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />
        <textarea 
          placeholder="Write your story..."
          value={content}
          onChange={e => setContent(e.target.value)}
          className="border p-2 w-full mb-3 rounded h-40"
        />
        <input 
          type="text"
          placeholder="Tags (comma separated)"
          value={tags}
          onChange={e => setTags(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />
        <button 
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Submit Anonymously
        </button>
      </form>
    </div>
  );
}
