export type Book = {
  id: string;
  title: string;
  author: string;
  cover_image_url: string;
  preface_intro: string;
  famous_sentences: string[];
  total_reviews_count: number;
};

export type Review = {
  id: string;
  book_id: string;
  publisher_type: 'student' | 'celebrity';
  publisher_name: string;
  avatar_url: string;
  content: string;
  like_count: number;
  star_count: number;
  created_at: string;
};

export const books: Book[] = [
  {
    id: 'nahan',
    title: '呐喊',
    author: '鲁迅',
    cover_image_url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=640&q=80',
    preface_intro:
      '《呐喊》是鲁迅先生最重要的小说集之一，汇集了他对社会、青春与人性的深刻洞察。这里的每一篇都像一把锋利的针，穿透日常的麻木。',
    famous_sentences: [
      '真正的勇士，敢于直面惨淡的人生。',
      '希望是附丽在存在上的，有存在，便有希望，有希望，便是光明。',
      '世上本没有路，走的人多了，也便成了路。',
    ],
    total_reviews_count: 24,
  },
  {
    id: 'huozhe',
    title: '活着',
    author: '余华',
    cover_image_url: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=640&q=80',
    preface_intro:
      '《活着》用简洁而有力的笔触讲述了一个普通农民家庭的命运。它提醒我们：即便遭遇无限苦难，活着本身就是一种信仰。',
    famous_sentences: [
      '活着本来就是最宝贵的。',
      '人往往喜爱从苦难中寻找意义，这就是人间。',
      '没有人能够轻易走进别人的痛苦里去。',
    ],
    total_reviews_count: 18,
  },
];

export const reviews: Review[] = [
  {
    id: 'r1',
    book_id: 'nahan',
    publisher_type: 'celebrity',
    publisher_name: '鲁迅',
    avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
    content:
      '《呐喊》中的人物既是时代的缩影，也是深夜里无声的哀叹。其所揭示的悲剧，在今天依然刺痛我们的现实。',
    like_count: 894,
    star_count: 132,
    created_at: '2026-06-20T11:28:00Z',
  },
  {
    id: 'r2',
    book_id: 'nahan',
    publisher_type: 'student',
    publisher_name: '小张 · 同学',
    avatar_url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80',
    content:
      '读完《呐喊》，我觉得鲁迅其实在对我们说：“不要被生活的庸常吞噬。”尤其是《狂人日记》，真的有种当头棒喝。',
    like_count: 164,
    star_count: 54,
    created_at: '2026-06-20T12:00:00Z',
  },
  {
    id: 'r3',
    book_id: 'nahan',
    publisher_type: 'student',
    publisher_name: '李婷 · 同学',
    avatar_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80',
    content:
      '我喜欢《故乡》里那种复杂的乡愁，像是既熟悉又陌生的梦。它让我想到我们离开校园后，时间会像书页一样翻飞。',
    like_count: 98,
    star_count: 32,
    created_at: '2026-06-20T13:15:00Z',
  },
  {
    id: 'r4',
    book_id: 'huozhe',
    publisher_type: 'celebrity',
    publisher_name: '余华',
    avatar_url: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=100&q=80',
    content:
      '我写《活着》时，想要把一种对生命的执拗，写进最平凡的细节里。活着本身，就是对抗遗忘的方式。',
    like_count: 1132,
    star_count: 201,
    created_at: '2026-06-20T10:02:00Z',
  },
  {
    id: 'r5',
    book_id: 'huozhe',
    publisher_type: 'student',
    publisher_name: '陈大伟 · 同学',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
    content:
      '《活着》让我想到母亲说过的一句话：活着就是为了见证更多的瞬间。尤其是书中的福贵，苦难中却从未放弃那一点温柔。',
    like_count: 230,
    star_count: 72,
    created_at: '2026-06-20T14:33:00Z',
  },
];
