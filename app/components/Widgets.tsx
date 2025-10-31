"use client";

export default function Widgets() {
  const trends = [
    { category: "Technology", topic: "AI Revolution", posts: "125K" },
    { category: "Sports", topic: "World Cup 2025", posts: "89K" },
    { category: "Entertainment", topic: "New Album Release", posts: "67K" },
    { category: "Politics", topic: "Climate Summit", posts: "234K" },
    { category: "Gaming", topic: "Game Awards", posts: "156K" },
  ];

  const suggestions = [
    {
      name: "Emma Watson",
      username: "emmawatson",
      avatar: "from-yellow-400 to-orange-500",
    },
    {
      name: "Tech Insider",
      username: "techinsider",
      avatar: "from-cyan-400 to-blue-500",
    },
    {
      name: "Design Weekly",
      username: "designweekly",
      avatar: "from-red-400 to-pink-500",
    },
  ];

  return (
    <div className="hidden lg:flex flex-col w-80 p-4 space-y-4">
      <div className="sticky top-0">
        <div className="bg-gray-900 rounded-xl p-4">
          <h2 className="text-xl font-bold mb-4">What's happening</h2>
          <div className="space-y-4">
            {trends.map((trend, index) => (
              <div
                key={index}
                className="hover:bg-gray-800 p-3 rounded-lg cursor-pointer transition-colors"
              >
                <div className="text-xs text-gray-500">{trend.category} · Trending</div>
                <div className="font-bold">{trend.topic}</div>
                <div className="text-xs text-gray-500">{trend.posts} posts</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl p-4 mt-4">
          <h2 className="text-xl font-bold mb-4">Who to follow</h2>
          <div className="space-y-4">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="flex items-center justify-between hover:bg-gray-800 p-2 rounded-lg transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${suggestion.avatar} rounded-full`}
                  />
                  <div>
                    <div className="font-bold text-sm">{suggestion.name}</div>
                    <div className="text-gray-500 text-sm">
                      @{suggestion.username}
                    </div>
                  </div>
                </div>
                <button className="bg-white text-black px-4 py-1.5 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="text-gray-500 text-xs mt-4 px-2 space-x-2">
          <a href="#" className="hover:underline">Terms of Service</a>
          <a href="#" className="hover:underline">Privacy Policy</a>
          <a href="#" className="hover:underline">Cookie Policy</a>
          <a href="#" className="hover:underline">Accessibility</a>
          <a href="#" className="hover:underline">Ads info</a>
          <div className="mt-2">© 2025 Twitter Clone</div>
        </div>
      </div>
    </div>
  );
}
