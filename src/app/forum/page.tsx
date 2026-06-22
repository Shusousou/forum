'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { mockBooks, mockReviews } from '@/data/mockData';

export default function ForumPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const hotBooks = mockBooks.map((book, index) => {
    const count = mockReviews.filter(r => r.book_id === book.id).length;
    return {
      ...book,
      count,
      ranking_change: index === 0 ? 'up' : 'stable'
    };
  }).sort((a, b) => b.count - a.count);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    const matchedBook = mockBooks.find(
      b => b.title.includes(searchQuery) || b.author.includes(searchQuery)
    );
    if (matchedBook) {
      router.push(`/book/${matchedBook.id}`);
    } else {
      alert("未找到该书籍的书评页，试试搜索‘呐喊’或‘活着’！");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-sky-50 via-slate-50 to-indigo-50/40 text-slate-800 py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-10">
        
        {/* 顶部 */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 flex items-center justify-center gap-2">
            <span>📚</span> 书搜搜 · 沉浸书评论坛
          </h1>
          <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
            打破身份隔离。让名家和本校同学出现在同一条时间线。
          </p>

          <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto pt-4">
            <input
              type="text"
              placeholder="检索书名、作者（如“呐喊”）..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-white border border-sky-100 rounded-2xl text-sm focus:outline-none focus:border-indigo-400 text-slate-800 placeholder-slate-400 shadow-sm shadow-sky-100"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 text-white rounded-2xl text-sm font-semibold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
            >
              检索
            </button>
          </form>
        </div>

        {/* 微博热榜形式 */}
        <div className="bg-white/80 backdrop-blur-md border border-sky-100 rounded-3xl p-6 shadow-xl shadow-sky-100/30">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="text-orange-500">🔥</span> 实时书评热榜
            </h2>
            <span className="text-xs text-slate-400">系统定时刷新</span>
          </div>

          <div className="space-y-3">
            {hotBooks.map((book, index) => (
              <Link 
                key={book.id} 
                href={`/book/${book.id}`}
                className="flex items-center justify-between p-3.5 rounded-2xl hover:bg-sky-50/50 transition-all duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <span className={`text-base font-black w-6 text-center ${
                    index === 0 ? 'text-red-500' : index === 1 ? 'text-orange-500' : 'text-slate-400'
                  }`}>
                    {index + 1}
                  </span>
                  <div>
                    <span className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                      {book.title}
                    </span>
                    <span className="text-xs text-slate-400 ml-2">作者：{book.author}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-400 bg-sky-50 px-2 py-1 rounded-lg">
                    {book.count} 条感悟
                  </span>
                  {book.ranking_change === 'up' ? (
                    <span className="text-xs text-red-500 font-extrabold">↑</span>
                  ) : (
                    <span className="text-xs text-slate-300 font-extrabold">-</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}