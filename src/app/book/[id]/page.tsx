'use client';
import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { mockBooks, mockReviews, Review } from '@/data/mockData';

export default function BookDetailPage() {
  const { id } = useParams();
  const router = useRouter();

  const book = mockBooks.find(b => b.id === id);
  const [reviews, setReviews] = useState<Review[]>(
    mockReviews.filter(r => r.book_id === id)
  );

  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});
  const [starredReviews, setStarredReviews] = useState<Record<string, boolean>>({});
  const [newComment, setNewComment] = useState('');

  // 3D 滚筒叠放卡片当前激活索引
  const [activeQuote, setActiveQuote] = useState(0);

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-sky-50 text-slate-800">
        <p className="mb-4">找不到该书籍信息</p>
        <button onClick={() => router.push('/forum')} className="text-indigo-600 hover:underline">
          返回论坛首页
        </button>
      </div>
    );
  }

  const quotes = book.famous_sentences;

  // 处理点赞/收藏
  const handleLike = (reviewId: string) => {
    const isLiked = likedReviews[reviewId];
    setLikedReviews(prev => ({ ...prev, [reviewId]: !isLiked }));
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, like_count: r.like_count + (isLiked ? -1 : 1) } : r));
  };

  const handleStar = (reviewId: string) => {
    const isStarred = starredReviews[reviewId];
    setStarredReviews(prev => ({ ...prev, [reviewId]: !isStarred }));
    setReviews(prev => prev.map(r => r.id === reviewId ? { ...r, star_count: r.star_count + (isStarred ? -1 : 1) } : r));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newReview: Review = {
      id: `user-${Date.now()}`,
      book_id: book.id,
      publisher_name: "我（校友）",
      publisher_type: "student",
      publisher_title: "🎓 萃英书院 · 本人",
      avatar_url: "https://api.dicebear.com/7.x/adventurer/svg?seed=user",
      content: newComment,
      like_count: 0,
      star_count: 0,
      created_at: "刚刚"
    };

    setReviews([newReview, ...reviews]);
    setNewComment('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-sky-50 via-slate-50 to-indigo-50/40 text-slate-800 pb-16">
      
      {/* 顶层：悬浮式高阶氛围区 */}
      <div className="relative overflow-hidden py-16 px-6">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center blur-3xl" style={{ backgroundImage: `url(${book.cover_image_url})` }} />
        <div className="relative max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-sky-400 to-indigo-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000" />
            <img 
              src={book.cover_image_url} 
              alt={book.title} 
              className="relative w-44 h-60 object-cover rounded-2xl shadow-xl border border-white/40"
            />
          </div>
          
          <div className="space-y-4 text-center md:text-left flex-1">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{book.title}</h1>
            <p className="text-indigo-600 font-medium text-sm">「 {book.author} · 著 」</p>
            <div className="bg-white/70 backdrop-blur-md border border-white/80 rounded-2xl p-6 shadow-sm max-w-2xl text-slate-600 text-sm leading-relaxed">
              <span className="font-bold text-indigo-700 block mb-2 text-xs uppercase tracking-wider">✍️ 创作者序言</span>
              “ {book.preface_intro} ”
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-14">

        {/* 中层：3D 滚筒叠放式金句墙（核心视觉点） */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase">✨ 3D 滚筒金句墙</h3>
            <p className="text-xs text-slate-400 mt-1">鼠标点击卡片或按箭头，可实现叠放滚筒旋转效果</p>
          </div>

          {/* 3D 叠放卡片容器 */}
          <div className="relative h-64 w-full flex items-center justify-center overflow-hidden">
            {quotes.map((sentence, idx) => {
              // 环形排列计算，仅展示前、中、后三张卡片
              let position = idx - activeQuote;
              const len = quotes.length;
              if (position < -1) position += len;
              if (position > 1) position -= len;
              if (position < -1 || position > 1) return null;

              const isActive = position === 0;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveQuote(idx)}
                  style={{
                    transform: `
                      translateX(${position * 120}px) 
                      scale(${isActive ? 1 : 0.85}) 
                      rotateY(${position * -25}deg)
                      rotateZ(${position * 2}deg)
                    `,
                    zIndex: isActive ? 20 : 10,
                  }}
                  className={`absolute w-80 md:w-[26rem] p-6 rounded-2xl border transition-all duration-500 ease-out cursor-pointer select-none ${
                    isActive
                      ? "bg-white text-slate-800 shadow-2xl shadow-sky-200/50 border-sky-200 opacity-100"
                      : "bg-white/40 text-slate-400 blur-[0.5px] border-sky-100 opacity-60"
                  }`}
                >
                  <span className={`text-4xl block h-4 font-serif ${isActive ? 'text-sky-300' : 'text-sky-200'}`}>“</span>
                  <p className="text-sm md:text-base leading-relaxed italic py-6 text-center font-serif px-2">
                    {sentence}
                  </p>
                  <span className={`text-4xl block h-4 font-serif text-right ${isActive ? 'text-sky-300' : 'text-sky-200'}`}>”</span>
                </div>
              );
            })}
          </div>

          {/* 控制按钮 */}
          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setActiveQuote(prev => (prev - 1 + quotes.length) % quotes.length)}
              className="p-2.5 rounded-full bg-white border border-sky-100 shadow-md shadow-sky-100 text-sky-600 hover:bg-sky-50 hover:scale-105 active:scale-95 transition-all"
            >
              ←
            </button>
            <button 
              onClick={() => setActiveQuote(next => (next + 1) % quotes.length)}
              className="p-2.5 rounded-full bg-white border border-sky-100 shadow-md shadow-sky-100 text-sky-600 hover:bg-sky-50 hover:scale-105 active:scale-95 transition-all"
            >
              →
            </button>
          </div>
        </div>

        {/* 底层：温和精致的感悟发布卡 */}
        <div className="bg-white/80 backdrop-blur-md border border-sky-100 shadow-xl shadow-sky-100/30 rounded-3xl p-6">
          <h3 className="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
            <span>✍️</span> 抒写我的同频率感悟
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              rows={3}
              placeholder="在这里，和大师、校友写在同一条时间线上..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-sky-100 rounded-2xl text-sm focus:outline-none focus:border-indigo-400 text-slate-800 resize-none placeholder-slate-400"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 bg-gradient-to-r from-sky-500 via-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold hover:opacity-95 transition-opacity shadow-lg shadow-indigo-100"
              >
                发射感悟进入混排 Feed
              </button>
            </div>
          </form>
        </div>

        {/* 讨论区：无感混排 Feed 流 */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-sky-100 pb-3">
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span>💬</span> 共时性对话区（无感混排流）
            </h3>
            <span className="text-xs text-slate-400">不做物理隔离 · 与名家零距离对话</span>
          </div>

          <div className="space-y-4">
            {reviews.map((review) => {
              const isCelebrity = review.publisher_type === 'celebrity';
              const isLiked = likedReviews[review.id];
              const isStarred = starredReviews[review.id];

              return (
                <div 
                  key={review.id}
                  className={`relative p-6 rounded-3xl border transition-all duration-300 ${
                    isCelebrity 
                      ? 'bg-gradient-to-br from-amber-50/40 via-white to-white border-amber-200 shadow-lg shadow-amber-100/30' 
                      : 'bg-white border-sky-50 shadow-lg shadow-sky-100/20'
                  }`}
                >
                  {isCelebrity && (
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-tr-3xl pointer-events-none" />
                  )}

                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={review.avatar_url} 
                        alt={review.publisher_name} 
                        className={`w-10 h-10 rounded-full border p-0.5 ${
                          isCelebrity ? 'border-amber-400 ring-2 ring-amber-100' : 'border-sky-200'
                        }`}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-800">{review.publisher_name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold tracking-wider ${
                            isCelebrity 
                              ? 'bg-amber-100 text-amber-700 border border-amber-200' 
                              : 'bg-sky-50 text-sky-600 border border-sky-100'
                          }`}>
                            {review.publisher_title}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 block mt-0.5">{review.created_at}</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleStar(review.id)}
                      className={`text-xs px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 ${
                        isStarred 
                          ? 'border-yellow-200 text-yellow-600 bg-yellow-50' 
                          : 'border-slate-100 text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <span>★</span>
                      <span>{review.star_count}</span>
                    </button>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed pl-1">
                    {review.content}
                  </p>

                  <div className="flex justify-end mt-4">
                    <button 
                      onClick={() => handleLike(review.id)}
                      className={`flex items-center gap-1.5 text-xs py-1.5 px-3.5 rounded-full transition-all ${
                        isLiked 
                          ? 'bg-rose-50 text-rose-500 font-bold border border-rose-100' 
                          : 'text-slate-400 border border-slate-50 hover:bg-slate-50 hover:text-slate-600'
                      }`}
                    >
                      <span>{isLiked ? '❤️' : '🤍'}</span>
                      <span>{review.like_count}</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}