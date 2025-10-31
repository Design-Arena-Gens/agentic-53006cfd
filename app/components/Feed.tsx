"use client";

import { useState } from "react";
import Post from "./Post";

const initialPosts = [
  {
    id: "1",
    author: {
      name: "Sarah Chen",
      username: "sarahchen",
      avatar: "from-blue-400 to-purple-500",
    },
    content:
      "Just launched our new product! So excited to share what we've been working on for the past year. Check it out! 🚀",
    timestamp: "2h",
    likes: 234,
    retweets: 45,
    replies: 23,
  },
  {
    id: "2",
    author: {
      name: "Tech News Daily",
      username: "technewsdaily",
      avatar: "from-green-400 to-cyan-500",
    },
    content:
      "Breaking: New AI model achieves breakthrough in natural language understanding. Research paper released today.",
    timestamp: "4h",
    likes: 1243,
    retweets: 456,
    replies: 89,
  },
  {
    id: "3",
    author: {
      name: "Mike Johnson",
      username: "mikej",
      avatar: "from-orange-400 to-red-500",
    },
    content:
      "Beautiful sunset today 🌅 Sometimes you just need to step back and appreciate the little things in life.",
    timestamp: "6h",
    likes: 567,
    retweets: 34,
    replies: 12,
  },
  {
    id: "4",
    author: {
      name: "Design Studio",
      username: "designstudio",
      avatar: "from-pink-400 to-rose-500",
    },
    content:
      "New design trends for 2025: Minimalism meets maximalism. Here's what we're seeing in the industry...",
    timestamp: "8h",
    likes: 892,
    retweets: 234,
    replies: 67,
  },
];

export default function Feed() {
  const [posts, setPosts] = useState(initialPosts);
  const [input, setInput] = useState("");

  const handlePost = () => {
    if (!input.trim()) return;

    const newPost = {
      id: Date.now().toString(),
      author: {
        name: "John Doe",
        username: "johndoe",
        avatar: "from-purple-500 to-pink-500",
      },
      content: input,
      timestamp: "now",
      likes: 0,
      retweets: 0,
      replies: 0,
    };

    setPosts([newPost, ...posts]);
    setInput("");
  };

  return (
    <div className="flex-1 border-x border-gray-800 max-w-2xl">
      <div className="sticky top-0 z-50 bg-black bg-opacity-80 backdrop-blur-sm border-b border-gray-800">
        <h2 className="px-4 py-3 text-xl font-bold">Home</h2>
      </div>

      <div className="border-b border-gray-800 p-4">
        <div className="flex space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0" />
          <div className="flex-1">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What's happening?!"
              className="w-full bg-transparent text-xl outline-none resize-none placeholder-gray-600"
              rows={3}
            />
            <div className="flex items-center justify-between pt-4 border-t border-gray-800 mt-4">
              <div className="flex space-x-2">
                <button className="text-twitter-blue hover:bg-twitter-blue hover:bg-opacity-10 p-2 rounded-full transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M3 5.5C3 4.119 4.119 3 5.5 3h13C19.881 3 21 4.119 21 5.5v13c0 1.381-1.119 2.5-2.5 2.5h-13C4.119 21 3 19.881 3 18.5v-13zM5.5 5c-.276 0-.5.224-.5.5v13c0 .276.224.5.5.5h13c.276 0 .5-.224.5-.5v-13c0-.276-.224-.5-.5-.5h-13zM18 10.711V9.25h-3.74v5.5h1.44v-1.719h1.7V11.57h-1.7v-.859H18zM11.79 9.25h1.44v5.5h-1.44v-5.5zm-3.07 1.375c.34 0 .77.172 1.02.43l1.03-.86c-.51-.601-1.28-.945-2.05-.945C7.19 9.25 6 10.453 6 12s1.19 2.75 2.72 2.75c.85 0 1.54-.344 2.05-.945l-1.04-.86c-.23.257-.68.43-1.01.43-.83 0-1.49-.601-1.49-1.375s.66-1.375 1.5-1.375z" />
                  </svg>
                </button>
                <button className="text-twitter-blue hover:bg-twitter-blue hover:bg-opacity-10 p-2 rounded-full transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M3 5.5C3 4.119 4.12 3 5.5 3h13C19.88 3 21 4.119 21 5.5v13c0 1.381-1.12 2.5-2.5 2.5h-13C4.12 21 3 19.881 3 18.5v-13zM5.5 5c-.28 0-.5.224-.5.5v13c0 .276.22.5.5.5h13c.28 0 .5-.224.5-.5v-13c0-.276-.22-.5-.5-.5h-13zM18 10.711V9.25h-3.74v5.5h1.44v-1.719h1.7V11.57h-1.7v-.859H18zM11.79 9.25h1.44v5.5h-1.44v-5.5zm-3.07 1.375c.34 0 .77.172 1.02.43l1.03-.86c-.51-.601-1.28-.945-2.05-.945C7.19 9.25 6 10.453 6 12s1.19 2.75 2.72 2.75c.85 0 1.54-.344 2.05-.945l-1.04-.86c-.23.257-.68.43-1.01.43-.83 0-1.49-.601-1.49-1.375s.66-1.375 1.5-1.375z" />
                  </svg>
                </button>
                <button className="text-twitter-blue hover:bg-twitter-blue hover:bg-opacity-10 p-2 rounded-full transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M6 5c-1.1 0-2 .895-2 2s.9 2 2 2 2-.895 2-2-.9-2-2-2zM2 7c0-2.209 1.79-4 4-4s4 1.791 4 4-1.79 4-4 4-4-1.791-4-4zm20 1H12V6h10v2zM6 15c-1.1 0-2 .895-2 2s.9 2 2 2 2-.895 2-2-.9-2-2-2zm-4 2c0-2.209 1.79-4 4-4s4 1.791 4 4-1.79 4-4 4-4-1.791-4-4zm20 1H12v-2h10v2zM7 7c0 .552-.45 1-1 1s-1-.448-1-1 .45-1 1-1 1 .448 1 1z" />
                  </svg>
                </button>
                <button className="text-twitter-blue hover:bg-twitter-blue hover:bg-opacity-10 p-2 rounded-full transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M8 9.5C8 8.119 8.672 7 9.5 7S11 8.119 11 9.5 10.328 12 9.5 12 8 10.881 8 9.5zm6.5 2.5c.828 0 1.5-1.119 1.5-2.5S15.328 7 14.5 7 13 8.119 13 9.5s.672 2.5 1.5 2.5zM12 16c-2.224 0-3.021-2.227-3.051-2.316l-1.897.633c.05.15 1.271 3.684 4.949 3.684s4.898-3.533 4.949-3.684l-1.896-.638c-.033.095-.83 2.322-3.053 2.322zm10.25-4.001c0 5.652-4.598 10.25-10.25 10.25S1.75 17.652 1.75 12 6.348 1.75 12 1.75 22.25 6.348 22.25 12zm-2 0c0-4.549-3.701-8.25-8.25-8.25S3.75 7.451 3.75 12s3.701 8.25 8.25 8.25 8.25-3.701 8.25-8.25z" />
                  </svg>
                </button>
              </div>
              <button
                onClick={handlePost}
                disabled={!input.trim()}
                className="bg-twitter-blue text-white px-4 py-2 rounded-full font-bold hover:bg-twitter-darkblue transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
