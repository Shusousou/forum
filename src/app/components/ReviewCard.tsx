'use client';

import { useState } from 'react';
import { Review } from '../data/mockData';

type ReviewCardProps = {
  review: Review;
};

export default function ReviewCard({ review }: ReviewCardProps) {
  const [liked, setLiked] = useState(false);
  const [starred, setStarred] = useState(false);
  const [likes, setLikes] = useState(review.like_count);
  const [stars, setStars] = useState(review.star_count);

  const handleLike = () => {
    setLiked((current) => {
      const next = !current;
      setLikes((value) => value + (next ? 1 : -1));
      return next;
    });
  };

  const handleStar = () => {
    setStarred((current) => {
      const next = !current;
      setStars((value) => value + (next ? 1 : -1));
      return next;
    });
  };

  const badgeText =
    review.publisher_type === 'celebrity'
      ? `🌟 文学巨匠 · ${review.publisher_name}`
      : `🎓 ${review.publisher_name}`;

  return (
    <article className="review-card">
      <div className="review-avatar">
        <img src={review.avatar_url} alt={review.publisher_name} />
      </div>
      <div>
        <div className="review-meta">
          <strong>{review.publisher_name}</strong>
          <span className="review-badge">{badgeText}</span>
          <span className="review-time">{new Date(review.created_at).toLocaleString()}</span>
        </div>
        <p>{review.content}</p>
        <div className="review-actions">
          <button className={`action-button ${liked ? 'active' : ''}`} onClick={handleLike}>
            ❤️ {likes}
          </button>
          <button className={`action-button ${starred ? 'active' : ''}`} onClick={handleStar}>
            ⭐ {stars}
          </button>
        </div>
      </div>
    </article>
  );
}
