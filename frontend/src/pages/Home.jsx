import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/stories").then(res => setStories(res.data));
  }, []);

  const relate = async (id) => {
    await axios.put(`http://localhost:5000/api/stories/${id}/relate`);
    const updated = await axios.get("http://localhost:5000/api/stories");
    setStories(updated.data);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center text-indigo-600">Anonymous Voices</h1>
      {stories.map(story => (
        <div key={story._id} className="p-4 border rounded-xl shadow mb-4 bg-white">
          <h2 className="text-xl font-semibold">{story.title}</h2>
          <p className="mt-2 text-gray-700">{story.content}</p>
          <div className="flex justify-between mt-3">
            <div className="text-sm text-gray-500">{story.tags.join(", ")}</div>
            <button 
              onClick={() => relate(story._id)}
              className="text-red-500 hover:text-red-700"
            >
              ❤️ {story.relates}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
