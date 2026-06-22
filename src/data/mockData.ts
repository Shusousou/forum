export interface Book {
  id: string;
  title: string;
  author: string;
  cover_image_url: string;
  preface_intro: string;
  famous_sentences: string[];
}

export interface Review {
  id: string;
  book_id: string;
  publisher_name: string;
  publisher_type: 'student' | 'celebrity';
  publisher_title: string; // 例如 "文学院 · 同学" 或 "文学巨匠"
  avatar_url: string;
  content: string;
  like_count: number;
  star_count: number;
  created_at: string; // 混合排列的时间线
}

export const mockBooks: Book[] = [
  {
    id: "nahan",
    title: "呐喊",
    author: "鲁迅",
    cover_image_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600", // 替代高清图
    preface_intro: "我在年青时候也曾经做过许多梦，后来大半忘却了，但自己也并不以为可惜。所谓回忆者，虽说可以使人欢欣，有时也不免使人寂寞，使精神的丝缕还牵着已逝的寂寞的时光，又有什么意味呢？但我偏要把这些忘却了的梦写出来，这便是《呐喊》的由来。",
    famous_sentences: [
      "其实地上本没有路，走的人多了，也便成了路。",
      "我翻开历史一查，这历史没有年代，歪歪斜斜的每页上都写着‘仁义道德’四个字。",
      "凡是愚弱的国民，即使体格如何健全，如何茁壮，也只能做毫无意义的示众的材料和看客。"
    ]
  },
  {
    id: "huozhe",
    title: "活着",
    author: "余华",
    cover_image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    preface_intro: "作为一个作者，我想我是表达了我们民族的一种面对苦难的态度——活着。人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。这是一本关于友谊、关于时间、关于苦难也关于希望的书。",
    famous_sentences: [
      "人是为活着本身而活着的，而不是为了活着之外的任何事物所活着。",
      "没有什么比时间更具有说服力了，因为时间无需通知我们就可以改变一切。",
      "最初我们来到这个世界，是因为不得不来；最终我们离开这个世界，是因为不得不走。"
    ]
  }
];

export const mockReviews: Review[] = [
  {
    id: "r1",
    book_id: "nahan",
    publisher_name: "张同学",
    publisher_type: "student",
    publisher_title: "🎓 计算机学院 · 同学",
    avatar_url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Felix",
    content: "今天精读了《药》，华小栓吃‘人血馒头’那段真的让我头皮发麻。鲁迅先生写得太深刻了，放到今天互联网时代的舆论场上，依然能看到各种‘看客’。这部作品真是一把手术刀！",
    like_count: 42,
    star_count: 12,
    created_at: "10分钟前"
  },
  {
    id: "r2",
    book_id: "nahan",
    publisher_name: "鲁迅",
    publisher_type: "celebrity",
    publisher_title: "🌟 文学巨匠",
    avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=luxun", // 模拟彩蛋头像
    content: "当初写这些小说，不过是想在寂静中唤醒几个人。若这呐喊能给荷戟独行者一些气力，便不枉我多费了这口舌。至于看客，古今皆然，铁屋子终究需要有人去尝试打破。",
    like_count: 999,
    star_count: 450,
    created_at: "8分钟前" // 时间紧密穿插
  },
  {
    id: "r3",
    book_id: "nahan",
    publisher_name: "李同学",
    publisher_type: "student",
    publisher_title: "🎓 文学院 · 研究生",
    avatar_url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Lily",
    content: "楼上的‘鲁迅先生’本尊高仿号点评得太有灵魂了！哈哈，这种时空对话的体验绝了。看《狂人日记》那句‘救救孩子……’，一瞬间眼眶有些湿润。哪怕过了一百年，我们依然需要被震醒。",
    like_count: 56,
    star_count: 18,
    created_at: "5分钟前"
  },
  {
    id: "r4",
    book_id: "huozhe",
    publisher_name: "赵同学",
    publisher_type: "student",
    publisher_title: "🎓 经济学院 · 同学",
    avatar_url: "https://api.dicebear.com/7.x/adventurer/svg?seed=Buster",
    content: "一口气读完了《活着》，眼泪根本止不住。家珍、有庆、凤霞……每一个人的离去都像是一把钝刀在割肉。人到底要承受多少苦难，才能学会福贵那样的坦然？太emo了。",
    like_count: 88,
    star_count: 34,
    created_at: "30分钟前"
  },
  {
    id: "r5",
    book_id: "huozhe",
    publisher_name: "余华",
    publisher_type: "celebrity",
    publisher_title: "📖 著名作家",
    avatar_url: "https://api.dicebear.com/7.x/bottts/svg?seed=yuhua",
    content: "写作时我常常在想，苦难是福贵生活的一部分，但并不是全部。哪怕最后只有一头老牛相伴，他依然在阳光下歌唱。活着，本身就是一种力量，不需要去向外界证明它的意义。",
    like_count: 820,
    star_count: 310,
    created_at: "25分钟前"
  }
];