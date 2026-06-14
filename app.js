const zaloLink = 'https://zalo.me/0869030372';
const progressKey = 'brightkids-stars';
const languageKey = 'brightkids-language';

let currentLang = localStorage.getItem(languageKey) || 'en';
let currentLevelId = 1;
let currentLessonIndex = 0;

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => Array.from(document.querySelectorAll(selector));
const pick = (value) => typeof value === 'object' ? (value[currentLang] || value.en) : value;

const ui = {
  en: {
    brandSubtitle: 'English Club',
    navLevels: 'Levels', navPractice: 'Practice', navParents: 'Parents', navUnlock: 'Unlock', navZalo: 'Zalo: 0869030372',
    languageToggle: '🇻🇳 Tiếng Việt',
    heroPill: '✨ 50% Free Kids English Practice',
    heroTitle: 'Make English feel like a colorful adventure. 🚀',
    heroText: 'A fun, professional, parent-friendly learning website for Levels 1, 2, 3 and 4. Children can learn words, listen, read, speak, write and complete interactive exercises.',
    startFree: 'Start Free Practice 🎯', unlockMore: 'Unlock More ⭐',
    trust1: '🧠 Skill-based', trust2: '🎮 Interactive', trust3: '👨‍👩‍👧 Parent-ready',
    speechBubble: 'Hello! Let’s learn! 💬', miniBoardTitle: 'Level Up!', miniBoardSmall: 'Words • Stories • Games',
    noticeTitle: 'Important note:',
    noticeText: ' This is an original supplementary English learning website. It is designed around beginner primary ESL skills and is not an official Cambridge product or affiliated with Cambridge University Press & Assessment.',
    feature1Title: 'Learn by level', feature1Text: 'Children move from simple words and sentences to longer reading, grammar, speaking and writing tasks.',
    feature2Title: 'Listen & speak', feature2Text: 'Built-in text-to-speech buttons help learners hear the sentences and repeat with confidence.',
    feature3Title: 'Progress rewards', feature3Text: 'Kids earn stars and badges. Progress is saved in the browser using local storage.',
    feature4Title: 'Free + premium', feature4Text: 'Half the activities are free. Parents can contact on Zalo to unlock the full practice pack.',
    pathwayPill: '🎒 Level Pathway', pathwayTitle: 'Choose your child’s learning level', pathwayText: 'Each level includes vocabulary, grammar, reading, listening, speaking and writing practice.',
    practicePill: '🎮 Interactive Practice', practiceTitle: 'Free activities children can do now', practiceText: 'Select a level, choose a free lesson, listen to the story, learn new words and answer questions.',
    pickLevel: 'Pick a Level 🌟', myStars: 'My Stars', resetProgress: 'Reset progress', listenButton: '🔊 Listen', miniStory: 'Mini Story 📖',
    quizTime: 'Quiz Time 🧩', writingPractice: 'Writing Practice ✍️', task: 'Task:', writingPlaceholder: 'Write your answer here...', writingDone: 'I finished writing! ⭐', writingSaved: 'Writing saved in this page! ✅',
    freeLesson: 'Free lesson', morePractice: 'More practice', lockedLabel: 'Locked 🔐',
    unlockSetTitle: 'Unlock this practice set', unlockSetText: 'This lesson is part of the extra 50% practice pack: more quizzes, worksheets, speaking cards, grammar drills and writing tasks.', unlockZalo: 'Contact Zalo: 0869030372 💬',
    premiumPill: '🔐 Unlock More Practice', premiumTitle: 'Keep 50% free. Unlock the full level pack through Zalo.', premiumText: 'Parents can try the free lessons first. For extra worksheets, reading passages, grammar drills, speaking cards, tests and full level access, contact on Zalo.', zaloButton: 'Contact on Zalo: 0869030372 💬',
    freeLabel: 'FREE', starterAccess: 'Starter Access', free1: '✅ Level 1–4 preview lessons', free2: '✅ Vocabulary cards', free3: '✅ Story + quiz', free4: '✅ Listening button',
    premiumLabel: 'PREMIUM', fullPack: 'Full Practice Pack', pro1: '⭐ More exercises', pro2: '⭐ More grammar drills', pro3: '⭐ Parent progress sheet', pro4: '⭐ Printable worksheets',
    parentPill: '💛 Parent Friendly', parentTitle: 'Designed to sell trust, fun and learning',
    testimonial1: '“My child can practice vocabulary and sentences in a playful way.”', testimonial2: '“The level structure makes it easy for teachers and parents to guide learning.”', testimonial3: '“Stars, colors and cute characters make English feel less scary.”',
    footerText: 'Original kids English learning website for Levels 1–4.', footerZalo: 'Unlock via Zalo: 0869030372', backTop: 'Back to top ↑',
    toastGood: 'Amazing work! You earned 1 star ⭐', toastTry: 'Good try! Look at the green answer 🌱', toastMore: 'Write a little more first ✍️', toastReset: 'Progress reset. Start again! 🌈', toastNoSpeech: 'Listening is not supported on this browser.', toastLang: 'Language changed! 🌏'
  },
  vi: {
    brandSubtitle: 'Câu lạc bộ Tiếng Anh',
    navLevels: 'Cấp độ', navPractice: 'Luyện tập', navParents: 'Phụ huynh', navUnlock: 'Mở khóa', navZalo: 'Zalo: 0869030372',
    languageToggle: '🇬🇧 English',
    heroPill: '✨ 50% bài học Tiếng Anh miễn phí cho trẻ',
    heroTitle: 'Biến Tiếng Anh thành một chuyến phiêu lưu đầy màu sắc. 🚀',
    heroText: 'Một website học Tiếng Anh vui nhộn, chuyên nghiệp và thân thiện với phụ huynh cho Cấp độ 1, 2, 3 và 4. Trẻ có thể học từ vựng, nghe, đọc, nói, viết và làm bài tập tương tác.',
    startFree: 'Bắt đầu luyện tập miễn phí 🎯', unlockMore: 'Mở khóa thêm ⭐',
    trust1: '🧠 Học theo kỹ năng', trust2: '🎮 Tương tác vui nhộn', trust3: '👨‍👩‍👧 Phù hợp cho phụ huynh',
    speechBubble: 'Xin chào! Cùng học nhé! 💬', miniBoardTitle: 'Lên cấp nào!', miniBoardSmall: 'Từ vựng • Câu chuyện • Trò chơi',
    noticeTitle: 'Lưu ý quan trọng:',
    noticeText: ' Đây là website học Tiếng Anh bổ trợ do chúng tôi tự biên soạn. Nội dung được thiết kế theo kỹ năng ESL tiểu học cơ bản và không phải sản phẩm chính thức của Cambridge hoặc liên kết với Cambridge University Press & Assessment.',
    feature1Title: 'Học theo cấp độ', feature1Text: 'Trẻ đi từ từ vựng và câu đơn giản đến bài đọc dài hơn, ngữ pháp, nói và viết.',
    feature2Title: 'Nghe và nói', feature2Text: 'Nút đọc bằng giọng nói giúp học sinh nghe câu mẫu và luyện lặp lại tự tin hơn.',
    feature3Title: 'Thưởng tiến bộ', feature3Text: 'Trẻ nhận sao và huy hiệu. Tiến độ được lưu trong trình duyệt bằng local storage.',
    feature4Title: 'Miễn phí + nâng cao', feature4Text: 'Một nửa hoạt động được mở miễn phí. Phụ huynh có thể liên hệ Zalo để mở khóa trọn bộ luyện tập.',
    pathwayPill: '🎒 Lộ trình cấp độ', pathwayTitle: 'Chọn cấp độ học cho con', pathwayText: 'Mỗi cấp độ gồm từ vựng, ngữ pháp, đọc, nghe, nói và viết.',
    practicePill: '🎮 Luyện tập tương tác', practiceTitle: 'Bài học miễn phí trẻ có thể làm ngay', practiceText: 'Chọn cấp độ, chọn bài miễn phí, nghe câu chuyện, học từ mới và trả lời câu hỏi.',
    pickLevel: 'Chọn cấp độ 🌟', myStars: 'Số sao của bé', resetProgress: 'Đặt lại tiến độ', listenButton: '🔊 Nghe', miniStory: 'Câu chuyện ngắn 📖',
    quizTime: 'Đố vui 🧩', writingPractice: 'Luyện viết ✍️', task: 'Nhiệm vụ:', writingPlaceholder: 'Viết câu trả lời của con ở đây...', writingDone: 'Con đã viết xong! ⭐', writingSaved: 'Bài viết đã được lưu trên trang! ✅',
    freeLesson: 'Bài miễn phí', morePractice: 'Luyện tập thêm', lockedLabel: 'Đã khóa 🔐',
    unlockSetTitle: 'Mở khóa bộ luyện tập này', unlockSetText: 'Bài học này thuộc 50% nội dung luyện tập nâng cao: thêm câu hỏi, worksheet, thẻ nói, bài ngữ pháp và bài viết.', unlockZalo: 'Liên hệ Zalo: 0869030372 💬',
    premiumPill: '🔐 Mở khóa thêm bài luyện tập', premiumTitle: 'Giữ 50% miễn phí. Mở khóa trọn bộ cấp độ qua Zalo.', premiumText: 'Phụ huynh có thể thử các bài miễn phí trước. Để nhận thêm worksheet, bài đọc, bài ngữ pháp, thẻ nói, bài kiểm tra và quyền truy cập đầy đủ, hãy liên hệ Zalo.', zaloButton: 'Liên hệ Zalo: 0869030372 💬',
    freeLabel: 'MIỄN PHÍ', starterAccess: 'Truy cập cơ bản', free1: '✅ Bài học xem trước Cấp 1–4', free2: '✅ Thẻ từ vựng', free3: '✅ Câu chuyện + câu hỏi', free4: '✅ Nút nghe',
    premiumLabel: 'NÂNG CAO', fullPack: 'Trọn bộ luyện tập', pro1: '⭐ Nhiều bài tập hơn', pro2: '⭐ Nhiều bài ngữ pháp hơn', pro3: '⭐ Phiếu theo dõi cho phụ huynh', pro4: '⭐ Worksheet có thể in',
    parentPill: '💛 Thân thiện với phụ huynh', parentTitle: 'Thiết kế để tạo niềm tin, niềm vui và hiệu quả học tập',
    testimonial1: '“Con tôi có thể luyện từ vựng và câu theo cách rất vui.”', testimonial2: '“Cấu trúc cấp độ giúp giáo viên và phụ huynh hướng dẫn trẻ dễ dàng.”', testimonial3: '“Sao thưởng, màu sắc và nhân vật dễ thương khiến Tiếng Anh bớt đáng sợ.”',
    footerText: 'Website học Tiếng Anh tự biên soạn cho trẻ từ Cấp độ 1–4.', footerZalo: 'Mở khóa qua Zalo: 0869030372', backTop: 'Lên đầu trang ↑',
    toastGood: 'Tuyệt vời! Con nhận được 1 sao ⭐', toastTry: 'Cố gắng tốt! Hãy nhìn đáp án màu xanh 🌱', toastMore: 'Con hãy viết thêm một chút nhé ✍️', toastReset: 'Đã đặt lại tiến độ. Bắt đầu lại nào! 🌈', toastNoSpeech: 'Trình duyệt này không hỗ trợ chức năng nghe.', toastLang: 'Đã đổi ngôn ngữ! 🌏'
  }
};

const levels = [
  {
    id: 1,
    title: { en: 'Level 1', vi: 'Cấp độ 1' },
    emoji: '🐣',
    color: '#ffd166',
    promise: { en: 'First words, simple sentences and classroom confidence.', vi: 'Từ vựng đầu tiên, câu đơn giản và sự tự tin trong lớp học.' },
    skills: [
      { en: 'Greetings and names', vi: 'Chào hỏi và giới thiệu tên' },
      { en: 'Colours, numbers, toys', vi: 'Màu sắc, số đếm, đồ chơi' },
      { en: 'This is / I like / I can', vi: 'Mẫu câu: This is / I like / I can' },
      { en: 'Short picture stories', vi: 'Câu chuyện tranh ngắn' }
    ],
    lessons: [
      {
        title: { en: 'My School Bag', vi: 'Cặp sách của em' }, emoji: '🎒', access: 'free',
        story: { en: 'This is my school bag. I have a red pencil, a blue book and a small ruler. I like my school bag. It helps me learn every day.', vi: 'Đây là cặp sách của em. Em có một cây bút chì màu đỏ, một quyển sách màu xanh và một cây thước nhỏ. Em thích cặp sách của mình. Nó giúp em học mỗi ngày.' },
        words: [
          { en: 'bag', vi: 'cặp sách' }, { en: 'pencil', vi: 'bút chì' }, { en: 'book', vi: 'quyển sách' }, { en: 'ruler', vi: 'thước kẻ' },
          { en: 'red', vi: 'màu đỏ' }, { en: 'blue', vi: 'màu xanh' }, { en: 'small', vi: 'nhỏ' }, { en: 'learn', vi: 'học' }
        ],
        questions: [
          { q: { en: 'What is in the bag?', vi: 'Trong cặp có gì?' }, options: [{ en: 'A pencil', vi: 'Một cây bút chì' }, { en: 'A tiger', vi: 'Một con hổ' }, { en: 'A car', vi: 'Một chiếc xe' }, { en: 'A cake', vi: 'Một cái bánh' }], answerIndex: 0 },
          { q: { en: 'What colour is the pencil?', vi: 'Bút chì có màu gì?' }, options: [{ en: 'Red', vi: 'Màu đỏ' }, { en: 'Black', vi: 'Màu đen' }, { en: 'Green', vi: 'Màu xanh lá' }, { en: 'White', vi: 'Màu trắng' }], answerIndex: 0 },
          { q: { en: 'The story is about...', vi: 'Câu chuyện nói về...' }, options: [{ en: 'A school bag', vi: 'Một chiếc cặp sách' }, { en: 'A zoo', vi: 'Một sở thú' }, { en: 'A birthday', vi: 'Một sinh nhật' }, { en: 'A train', vi: 'Một chuyến tàu' }], answerIndex: 0 }
        ],
        writing: { en: 'Write three things you have in your school bag.', vi: 'Hãy viết ba thứ con có trong cặp sách.' }
      },
      {
        title: { en: 'Happy Family', vi: 'Gia đình vui vẻ' }, emoji: '👨‍👩‍👧', access: 'free',
        story: { en: 'I am Sam. This is my family. My mother is kind. My father is funny. My sister is little. We eat dinner together and smile.', vi: 'Em là Sam. Đây là gia đình của em. Mẹ em rất tốt bụng. Bố em rất vui tính. Em gái em còn nhỏ. Chúng em ăn tối cùng nhau và mỉm cười.' },
        words: [{ en: 'mother', vi: 'mẹ' }, { en: 'father', vi: 'bố' }, { en: 'sister', vi: 'chị/em gái' }, { en: 'family', vi: 'gia đình' }, { en: 'kind', vi: 'tốt bụng' }, { en: 'funny', vi: 'vui tính' }, { en: 'little', vi: 'nhỏ' }, { en: 'together', vi: 'cùng nhau' }],
        questions: [
          { q: { en: 'Who is little?', vi: 'Ai còn nhỏ?' }, options: [{ en: 'The sister', vi: 'Em gái' }, { en: 'The father', vi: 'Bố' }, { en: 'The teacher', vi: 'Giáo viên' }, { en: 'The dog', vi: 'Con chó' }], answerIndex: 0 },
          { q: { en: 'What do they eat together?', vi: 'Họ ăn gì cùng nhau?' }, options: [{ en: 'Dinner', vi: 'Bữa tối' }, { en: 'A pencil', vi: 'Một cây bút chì' }, { en: 'A ball', vi: 'Một quả bóng' }, { en: 'A flower', vi: 'Một bông hoa' }], answerIndex: 0 },
          { q: { en: 'Choose a family word.', vi: 'Chọn một từ chỉ gia đình.' }, options: [{ en: 'mother', vi: 'mẹ' }, { en: 'window', vi: 'cửa sổ' }, { en: 'cloud', vi: 'đám mây' }, { en: 'train', vi: 'tàu hỏa' }], answerIndex: 0 }
        ],
        writing: { en: 'Write two sentences about your family.', vi: 'Hãy viết hai câu về gia đình con.' }
      },
      { title: { en: 'Animal Friends', vi: 'Những người bạn động vật' }, emoji: '🐶', access: 'premium', story: { en: 'The dog can run. The cat can jump. The bird can fly. The fish can swim. Animals are amazing friends.', vi: 'Con chó có thể chạy. Con mèo có thể nhảy. Con chim có thể bay. Con cá có thể bơi. Động vật là những người bạn tuyệt vời.' }, words: [{ en: 'dog', vi: 'chó' }, { en: 'cat', vi: 'mèo' }, { en: 'bird', vi: 'chim' }, { en: 'fish', vi: 'cá' }, { en: 'run', vi: 'chạy' }, { en: 'jump', vi: 'nhảy' }, { en: 'fly', vi: 'bay' }, { en: 'swim', vi: 'bơi' }], questions: [], writing: { en: 'Write about your favourite animal.', vi: 'Hãy viết về con vật yêu thích của con.' } },
      { title: { en: 'Yummy Food', vi: 'Đồ ăn ngon' }, emoji: '🍎', access: 'premium', story: { en: 'I like apples. I like bananas. I do not like onions. My lunch is yummy and healthy.', vi: 'Em thích táo. Em thích chuối. Em không thích hành tây. Bữa trưa của em ngon và lành mạnh.' }, words: [{ en: 'apple', vi: 'táo' }, { en: 'banana', vi: 'chuối' }, { en: 'onion', vi: 'hành tây' }, { en: 'lunch', vi: 'bữa trưa' }, { en: 'yummy', vi: 'ngon' }, { en: 'healthy', vi: 'lành mạnh' }], questions: [], writing: { en: 'Write three foods you like.', vi: 'Hãy viết ba món ăn con thích.' } }
    ]
  },
  {
    id: 2,
    title: { en: 'Level 2', vi: 'Cấp độ 2' }, emoji: '🦊', color: '#7bd88f',
    promise: { en: 'Daily life, places, weather and stronger sentence building.', vi: 'Cuộc sống hằng ngày, địa điểm, thời tiết và cách tạo câu chắc hơn.' },
    skills: [{ en: 'There is / There are', vi: 'Mẫu câu There is / There are' }, { en: 'Daily routines', vi: 'Thói quen hằng ngày' }, { en: 'Prepositions', vi: 'Giới từ' }, { en: 'Short descriptions', vi: 'Miêu tả ngắn' }],
    lessons: [
      {
        title: { en: 'A Rainy Day', vi: 'Một ngày mưa' }, emoji: '☔', access: 'free',
        story: { en: 'Today is a rainy day. Mia wears a yellow raincoat and black boots. She walks to school with her umbrella. The flowers look fresh and happy.', vi: 'Hôm nay là một ngày mưa. Mia mặc áo mưa màu vàng và đi đôi ủng màu đen. Bạn ấy đi bộ đến trường với chiếc ô. Những bông hoa trông tươi mát và vui vẻ.' },
        words: [{ en: 'rainy', vi: 'có mưa' }, { en: 'raincoat', vi: 'áo mưa' }, { en: 'boots', vi: 'ủng' }, { en: 'umbrella', vi: 'ô/dù' }, { en: 'walks', vi: 'đi bộ' }, { en: 'flowers', vi: 'hoa' }, { en: 'fresh', vi: 'tươi mát' }, { en: 'happy', vi: 'vui vẻ' }],
        questions: [
          { q: { en: 'What is the weather like?', vi: 'Thời tiết như thế nào?' }, options: [{ en: 'Rainy', vi: 'Có mưa' }, { en: 'Snowy', vi: 'Có tuyết' }, { en: 'Hot', vi: 'Nóng' }, { en: 'Windy', vi: 'Có gió' }], answerIndex: 0 },
          { q: { en: 'What colour is the raincoat?', vi: 'Áo mưa màu gì?' }, options: [{ en: 'Yellow', vi: 'Màu vàng' }, { en: 'Pink', vi: 'Màu hồng' }, { en: 'Brown', vi: 'Màu nâu' }, { en: 'Grey', vi: 'Màu xám' }], answerIndex: 0 },
          { q: { en: 'Mia walks to...', vi: 'Mia đi bộ đến...' }, options: [{ en: 'school', vi: 'trường học' }, { en: 'the moon', vi: 'mặt trăng' }, { en: 'the beach', vi: 'bãi biển' }, { en: 'the cinema', vi: 'rạp chiếu phim' }], answerIndex: 0 }
        ],
        writing: { en: 'Describe the weather today in three sentences.', vi: 'Hãy miêu tả thời tiết hôm nay bằng ba câu.' }
      },
      {
        title: { en: 'My Room Map', vi: 'Bản đồ phòng của em' }, emoji: '🛏️', access: 'free',
        story: { en: 'There is a bed near the window. There are two books on the desk. My toy robot is under the chair. My room is small but tidy.', vi: 'Có một chiếc giường gần cửa sổ. Có hai quyển sách trên bàn học. Robot đồ chơi của em ở dưới ghế. Phòng của em nhỏ nhưng gọn gàng.' },
        words: [{ en: 'bed', vi: 'giường' }, { en: 'window', vi: 'cửa sổ' }, { en: 'books', vi: 'sách' }, { en: 'desk', vi: 'bàn học' }, { en: 'robot', vi: 'robot' }, { en: 'under', vi: 'ở dưới' }, { en: 'chair', vi: 'ghế' }, { en: 'tidy', vi: 'gọn gàng' }],
        questions: [
          { q: { en: 'Where are the books?', vi: 'Những quyển sách ở đâu?' }, options: [{ en: 'On the desk', vi: 'Trên bàn học' }, { en: 'Under the chair', vi: 'Dưới ghế' }, { en: 'In the garden', vi: 'Trong vườn' }, { en: 'Near the door', vi: 'Gần cửa' }], answerIndex: 0 },
          { q: { en: 'Where is the robot?', vi: 'Robot ở đâu?' }, options: [{ en: 'Under the chair', vi: 'Dưới ghế' }, { en: 'On the bed', vi: 'Trên giường' }, { en: 'In the bag', vi: 'Trong cặp' }, { en: 'Behind the tree', vi: 'Sau cái cây' }], answerIndex: 0 },
          { q: { en: 'The room is...', vi: 'Căn phòng...' }, options: [{ en: 'small and tidy', vi: 'nhỏ và gọn gàng' }, { en: 'big and dirty', vi: 'to và bẩn' }, { en: 'cold and dark', vi: 'lạnh và tối' }, { en: 'loud and scary', vi: 'ồn ào và đáng sợ' }], answerIndex: 0 }
        ],
        writing: { en: 'Write four sentences using: on, under, near, in.', vi: 'Hãy viết bốn câu dùng: on, under, near, in.' }
      },
      { title: { en: 'At the Park', vi: 'Ở công viên' }, emoji: '🌳', access: 'premium', story: { en: 'There are children at the park. One boy rides a bike. Two girls play with a kite. Everyone is having fun.', vi: 'Có nhiều bạn nhỏ ở công viên. Một bạn nam đi xe đạp. Hai bạn nữ chơi diều. Mọi người đều rất vui.' }, words: [{ en: 'park', vi: 'công viên' }, { en: 'children', vi: 'trẻ em' }, { en: 'bike', vi: 'xe đạp' }, { en: 'kite', vi: 'diều' }, { en: 'rides', vi: 'đi/đạp xe' }, { en: 'play', vi: 'chơi' }, { en: 'everyone', vi: 'mọi người' }], questions: [], writing: { en: 'Write what children can do in a park.', vi: 'Hãy viết những việc trẻ em có thể làm ở công viên.' } },
      { title: { en: 'Morning Routine', vi: 'Buổi sáng của em' }, emoji: '🌞', access: 'premium', story: { en: 'I wake up at seven. I brush my teeth. I eat breakfast and go to school. My morning is busy.', vi: 'Em thức dậy lúc bảy giờ. Em đánh răng. Em ăn sáng và đi học. Buổi sáng của em rất bận rộn.' }, words: [{ en: 'wake up', vi: 'thức dậy' }, { en: 'brush', vi: 'đánh/chải' }, { en: 'breakfast', vi: 'bữa sáng' }, { en: 'school', vi: 'trường học' }, { en: 'busy', vi: 'bận rộn' }], questions: [], writing: { en: 'Write your morning routine.', vi: 'Hãy viết về thói quen buổi sáng của con.' } }
    ]
  },
  {
    id: 3,
    title: { en: 'Level 3', vi: 'Cấp độ 3' }, emoji: '🦁', color: '#39a7ff',
    promise: { en: 'Longer stories, comparisons, past events and confident speaking.', vi: 'Câu chuyện dài hơn, so sánh, sự việc trong quá khứ và luyện nói tự tin.' },
    skills: [{ en: 'Past simple basics', vi: 'Quá khứ đơn cơ bản' }, { en: 'Comparatives', vi: 'So sánh hơn' }, { en: 'Sequencing words', vi: 'Từ nối trình tự' }, { en: 'Paragraph writing', vi: 'Viết đoạn văn' }],
    lessons: [
      {
        title: { en: 'The Clever Turtle', vi: 'Chú rùa thông minh' }, emoji: '🐢', access: 'free',
        story: { en: 'Yesterday, a turtle found a shiny key near the pond. First, he asked the frog. Next, he asked the duck. Finally, he found a small box under a leaf. The key opened the box, and inside there was a tiny golden bell.', vi: 'Hôm qua, một chú rùa tìm thấy chiếc chìa khóa sáng bóng gần ao. Đầu tiên, chú hỏi con ếch. Tiếp theo, chú hỏi con vịt. Cuối cùng, chú tìm thấy một chiếc hộp nhỏ dưới chiếc lá. Chiếc chìa khóa mở hộp ra, bên trong có một chiếc chuông vàng bé xíu.' },
        words: [{ en: 'yesterday', vi: 'hôm qua' }, { en: 'turtle', vi: 'con rùa' }, { en: 'shiny', vi: 'sáng bóng' }, { en: 'pond', vi: 'cái ao' }, { en: 'first', vi: 'đầu tiên' }, { en: 'next', vi: 'tiếp theo' }, { en: 'finally', vi: 'cuối cùng' }, { en: 'golden', vi: 'bằng vàng/màu vàng' }],
        questions: [
          { q: { en: 'What did the turtle find first?', vi: 'Đầu tiên chú rùa tìm thấy gì?' }, options: [{ en: 'A shiny key', vi: 'Một chiếc chìa khóa sáng bóng' }, { en: 'A red apple', vi: 'Một quả táo đỏ' }, { en: 'A blue hat', vi: 'Một chiếc mũ xanh' }, { en: 'A toy car', vi: 'Một chiếc ô tô đồ chơi' }], answerIndex: 0 },
          { q: { en: 'Who did he ask?', vi: 'Chú đã hỏi ai?' }, options: [{ en: 'The frog and duck', vi: 'Con ếch và con vịt' }, { en: 'The lion and bear', vi: 'Con sư tử và con gấu' }, { en: 'The teacher', vi: 'Giáo viên' }, { en: 'The farmer', vi: 'Người nông dân' }], answerIndex: 0 },
          { q: { en: 'Where was the box?', vi: 'Chiếc hộp ở đâu?' }, options: [{ en: 'Under a leaf', vi: 'Dưới một chiếc lá' }, { en: 'On a cloud', vi: 'Trên một đám mây' }, { en: 'In a shoe', vi: 'Trong một chiếc giày' }, { en: 'Behind a door', vi: 'Sau cánh cửa' }], answerIndex: 0 }
        ],
        writing: { en: 'Write a short story using first, next and finally.', vi: 'Hãy viết một câu chuyện ngắn dùng first, next và finally.' }
      },
      {
        title: { en: 'City and Village', vi: 'Thành phố và làng quê' }, emoji: '🏙️', access: 'free',
        story: { en: 'The city is louder than the village. The village is quieter and greener. In the city, buses move quickly. In the village, people walk slowly and enjoy the trees.', vi: 'Thành phố ồn ào hơn làng quê. Làng quê yên tĩnh hơn và xanh hơn. Ở thành phố, xe buýt di chuyển nhanh. Ở làng quê, mọi người đi bộ chậm rãi và tận hưởng cây xanh.' },
        words: [{ en: 'city', vi: 'thành phố' }, { en: 'village', vi: 'làng quê' }, { en: 'louder', vi: 'ồn ào hơn' }, { en: 'quieter', vi: 'yên tĩnh hơn' }, { en: 'greener', vi: 'xanh hơn' }, { en: 'quickly', vi: 'nhanh chóng' }, { en: 'slowly', vi: 'chậm rãi' }, { en: 'enjoy', vi: 'tận hưởng' }],
        questions: [
          { q: { en: 'Which place is louder?', vi: 'Nơi nào ồn ào hơn?' }, options: [{ en: 'The city', vi: 'Thành phố' }, { en: 'The village', vi: 'Làng quê' }, { en: 'The forest', vi: 'Khu rừng' }, { en: 'The river', vi: 'Dòng sông' }], answerIndex: 0 },
          { q: { en: 'The village is...', vi: 'Làng quê...' }, options: [{ en: 'quieter and greener', vi: 'yên tĩnh hơn và xanh hơn' }, { en: 'louder and faster', vi: 'ồn ào hơn và nhanh hơn' }, { en: 'bigger and noisier', vi: 'to hơn và ồn hơn' }, { en: 'smaller and hotter', vi: 'nhỏ hơn và nóng hơn' }], answerIndex: 0 },
          { q: { en: 'Choose a comparative word.', vi: 'Chọn một từ so sánh hơn.' }, options: [{ en: 'louder', vi: 'ồn ào hơn' }, { en: 'tree', vi: 'cây' }, { en: 'bus', vi: 'xe buýt' }, { en: 'walk', vi: 'đi bộ' }], answerIndex: 0 }
        ],
        writing: { en: 'Compare your home and your school. Use bigger, smaller, quieter or louder.', vi: 'So sánh nhà và trường của con. Dùng bigger, smaller, quieter hoặc louder.' }
      },
      { title: { en: 'A Science Day', vi: 'Một ngày khoa học' }, emoji: '🔬', access: 'premium', story: { en: 'Our class planted beans in small cups. We watered them every morning. After one week, green shoots came out of the soil.', vi: 'Lớp em trồng đậu trong những chiếc cốc nhỏ. Chúng em tưới nước mỗi sáng. Sau một tuần, những mầm xanh nhú lên khỏi đất.' }, words: [{ en: 'science', vi: 'khoa học' }, { en: 'planted', vi: 'đã trồng' }, { en: 'beans', vi: 'hạt đậu' }, { en: 'watered', vi: 'đã tưới' }, { en: 'shoots', vi: 'mầm cây' }, { en: 'soil', vi: 'đất' }], questions: [], writing: { en: 'Write a science diary for three days.', vi: 'Hãy viết nhật ký khoa học trong ba ngày.' } },
      { title: { en: 'Kindness Club', vi: 'Câu lạc bộ tử tế' }, emoji: '💛', access: 'premium', story: { en: 'The Kindness Club helps new students. They share pencils, explain games and invite everyone to play.', vi: 'Câu lạc bộ tử tế giúp đỡ học sinh mới. Các bạn chia sẻ bút chì, giải thích trò chơi và mời mọi người cùng chơi.' }, words: [{ en: 'kindness', vi: 'sự tử tế' }, { en: 'share', vi: 'chia sẻ' }, { en: 'explain', vi: 'giải thích' }, { en: 'invite', vi: 'mời' }, { en: 'everyone', vi: 'mọi người' }], questions: [], writing: { en: 'Write three ways to be kind at school.', vi: 'Hãy viết ba cách để tử tế ở trường.' } }
    ]
  },
  {
    id: 4,
    title: { en: 'Level 4', vi: 'Cấp độ 4' }, emoji: '🚀', color: '#9d8cff',
    promise: { en: 'Deeper reading, opinions, reasons and mini-project writing.', vi: 'Đọc hiểu sâu hơn, nêu ý kiến, đưa lý do và viết dự án nhỏ.' },
    skills: [{ en: 'Opinions and reasons', vi: 'Ý kiến và lý do' }, { en: 'Future plans', vi: 'Kế hoạch tương lai' }, { en: 'Problem/solution', vi: 'Vấn đề/giải pháp' }, { en: 'Project presentation', vi: 'Thuyết trình dự án' }],
    lessons: [
      {
        title: { en: 'The Eco School Project', vi: 'Dự án trường học xanh' }, emoji: '🌱', access: 'free',
        story: { en: 'Our class wants to make the school cleaner. We will put recycling boxes near the playground and the library. We will also make posters to remind students to save paper. I think this project is important because small actions can protect our planet.', vi: 'Lớp em muốn làm cho trường sạch hơn. Chúng em sẽ đặt thùng tái chế gần sân chơi và thư viện. Chúng em cũng sẽ làm áp phích để nhắc học sinh tiết kiệm giấy. Em nghĩ dự án này quan trọng vì những hành động nhỏ có thể bảo vệ hành tinh của chúng ta.' },
        words: [{ en: 'eco', vi: 'sinh thái/xanh' }, { en: 'cleaner', vi: 'sạch hơn' }, { en: 'recycling', vi: 'tái chế' }, { en: 'playground', vi: 'sân chơi' }, { en: 'library', vi: 'thư viện' }, { en: 'posters', vi: 'áp phích' }, { en: 'protect', vi: 'bảo vệ' }, { en: 'planet', vi: 'hành tinh' }],
        questions: [
          { q: { en: 'What does the class want to make cleaner?', vi: 'Lớp muốn làm gì sạch hơn?' }, options: [{ en: 'The school', vi: 'Trường học' }, { en: 'The airport', vi: 'Sân bay' }, { en: 'The sea', vi: 'Biển' }, { en: 'The kitchen', vi: 'Nhà bếp' }], answerIndex: 0 },
          { q: { en: 'Where will they put recycling boxes?', vi: 'Các bạn sẽ đặt thùng tái chế ở đâu?' }, options: [{ en: 'Near the playground and library', vi: 'Gần sân chơi và thư viện' }, { en: 'Under the bed', vi: 'Dưới giường' }, { en: 'Inside a bus', vi: 'Trong xe buýt' }, { en: 'Behind the moon', vi: 'Sau mặt trăng' }], answerIndex: 0 },
          { q: { en: 'Why is the project important?', vi: 'Vì sao dự án quan trọng?' }, options: [{ en: 'It protects the planet', vi: 'Nó bảo vệ hành tinh' }, { en: 'It makes cakes', vi: 'Nó làm bánh' }, { en: 'It buys toys', vi: 'Nó mua đồ chơi' }, { en: 'It paints shoes', vi: 'Nó sơn giày' }], answerIndex: 0 }
        ],
        writing: { en: 'Write your own school improvement idea. Give two reasons.', vi: 'Hãy viết ý tưởng cải thiện trường học của con. Đưa ra hai lý do.' }
      },
      {
        title: { en: 'My Future Invention', vi: 'Phát minh tương lai của em' }, emoji: '🤖', access: 'free',
        story: { en: 'In the future, I will build a helpful robot. It will carry heavy bags, water plants and read stories to children. My robot will not replace people. It will help people have more time to learn, play and rest.', vi: 'Trong tương lai, em sẽ chế tạo một robot hữu ích. Nó sẽ mang túi nặng, tưới cây và đọc truyện cho trẻ em. Robot của em sẽ không thay thế con người. Nó sẽ giúp mọi người có thêm thời gian để học, chơi và nghỉ ngơi.' },
        words: [{ en: 'future', vi: 'tương lai' }, { en: 'invention', vi: 'phát minh' }, { en: 'helpful', vi: 'hữu ích' }, { en: 'carry', vi: 'mang/xách' }, { en: 'plants', vi: 'cây' }, { en: 'replace', vi: 'thay thế' }, { en: 'people', vi: 'con người' }, { en: 'rest', vi: 'nghỉ ngơi' }],
        questions: [
          { q: { en: 'What will the writer build?', vi: 'Người viết sẽ chế tạo gì?' }, options: [{ en: 'A helpful robot', vi: 'Một robot hữu ích' }, { en: 'A giant sandwich', vi: 'Một chiếc bánh sandwich khổng lồ' }, { en: 'A purple mountain', vi: 'Một ngọn núi màu tím' }, { en: 'A small ocean', vi: 'Một đại dương nhỏ' }], answerIndex: 0 },
          { q: { en: 'What will the robot water?', vi: 'Robot sẽ tưới gì?' }, options: [{ en: 'Plants', vi: 'Cây' }, { en: 'Shoes', vi: 'Giày' }, { en: 'Books', vi: 'Sách' }, { en: 'Clouds', vi: 'Mây' }], answerIndex: 0 },
          { q: { en: 'The robot will help people have more...', vi: 'Robot sẽ giúp mọi người có thêm...' }, options: [{ en: 'time', vi: 'thời gian' }, { en: 'rain', vi: 'mưa' }, { en: 'noise', vi: 'tiếng ồn' }, { en: 'sand', vi: 'cát' }], answerIndex: 0 }
        ],
        writing: { en: 'Design an invention. What will it do? Why is it useful?', vi: 'Hãy thiết kế một phát minh. Nó sẽ làm gì? Vì sao nó hữu ích?' }
      },
      { title: { en: 'Animal Rescue News', vi: 'Bản tin giải cứu động vật' }, emoji: '📰', access: 'premium', story: { en: 'A group of students rescued a small bird near the school gate. They called a teacher and made a safe box for it.', vi: 'Một nhóm học sinh đã cứu một chú chim nhỏ gần cổng trường. Các bạn gọi giáo viên và làm một chiếc hộp an toàn cho nó.' }, words: [{ en: 'rescue', vi: 'giải cứu' }, { en: 'students', vi: 'học sinh' }, { en: 'gate', vi: 'cổng' }, { en: 'teacher', vi: 'giáo viên' }, { en: 'safe', vi: 'an toàn' }, { en: 'reported', vi: 'đã báo cáo' }], questions: [], writing: { en: 'Write a short news report about helping an animal.', vi: 'Hãy viết một bản tin ngắn về việc giúp một con vật.' } },
      { title: { en: 'Space Camp Diary', vi: 'Nhật ký trại không gian' }, emoji: '🪐', access: 'premium', story: { en: 'At space camp, we learned about planets, rockets and teamwork. My favourite activity was designing a moon base.', vi: 'Ở trại không gian, chúng em học về các hành tinh, tên lửa và tinh thần đồng đội. Hoạt động em thích nhất là thiết kế căn cứ trên Mặt Trăng.' }, words: [{ en: 'space', vi: 'không gian' }, { en: 'planets', vi: 'các hành tinh' }, { en: 'rockets', vi: 'tên lửa' }, { en: 'teamwork', vi: 'làm việc nhóm' }, { en: 'moon base', vi: 'căn cứ Mặt Trăng' }], questions: [], writing: { en: 'Write a diary entry from space camp.', vi: 'Hãy viết một trang nhật ký từ trại không gian.' } }
    ]
  }
];

function getStars() {
  return Number(localStorage.getItem(progressKey) || 0);
}

function setStars(value) {
  localStorage.setItem(progressKey, String(value));
  qs('#starScore').textContent = `${value} ⭐`;
}

function addStar() {
  setStars(getStars() + 1);
  showToast(ui[currentLang].toastGood);
}

function showToast(text) {
  const toast = qs('#toast');
  toast.textContent = text;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2100);
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang === 'vi' ? 'vi' : 'en';
  qsa('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (ui[currentLang][key]) el.textContent = ui[currentLang][key];
  });
  qs('#languageToggle').textContent = ui[currentLang].languageToggle;
}

function renderLevelCards() {
  const wrap = qs('#levelCards');
  wrap.innerHTML = levels.map(level => `
    <article class="level-card" style="--level-color: ${level.color}">
      <span class="level-emoji">${level.emoji}</span>
      <h3>${pick(level.title)}</h3>
      <p>${pick(level.promise)}</p>
      <ul>${level.skills.map(skill => `<li>✅ ${pick(skill)}</li>`).join('')}</ul>
    </article>
  `).join('');
}

function renderLevelTabs() {
  const wrap = qs('#levelTabs');
  wrap.innerHTML = levels.map(level => `
    <button class="level-tab ${level.id === currentLevelId ? 'active' : ''}" data-level="${level.id}">
      <span>${level.emoji} ${pick(level.title)}</span>
      <span>→</span>
    </button>
  `).join('');
  qsa('.level-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      currentLevelId = Number(btn.dataset.level);
      currentLessonIndex = 0;
      renderLevelTabs();
      renderActivity();
    });
  });
}

function currentLevel() {
  return levels.find(level => level.id === currentLevelId);
}

function currentLesson() {
  return currentLevel().lessons[currentLessonIndex];
}

function renderActivityTabs() {
  const level = currentLevel();
  qs('#activityTabs').innerHTML = level.lessons.map((lesson, index) => `
    <button class="activity-btn ${index === currentLessonIndex ? 'active' : ''} ${lesson.access === 'premium' ? 'locked' : ''}" data-index="${index}" data-locked-label="${ui[currentLang].lockedLabel}">
      <span class="emoji">${lesson.emoji}</span>
      <strong>${pick(lesson.title)}</strong>
      <small>${lesson.access === 'free' ? ui[currentLang].freeLesson : ui[currentLang].morePractice}</small>
    </button>
  `).join('');
  qsa('.activity-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentLessonIndex = Number(btn.dataset.index);
      renderActivity();
    });
  });
}

function renderActivity() {
  const level = currentLevel();
  const lesson = currentLesson();
  qs('#activityLevelLabel').textContent = pick(level.title);
  qs('#activityTitle').textContent = `${lesson.emoji} ${pick(lesson.title)}`;
  qs('#storyText').textContent = pick(lesson.story);
  qs('#wordCloud').innerHTML = lesson.words.map(word => {
    const label = currentLang === 'vi' ? `${word.en} — ${word.vi}` : word.en;
    return `<button class="word-chip" data-speak="${escapeHtml(word.en)}">🔤 ${escapeHtml(label)}</button>`;
  }).join('');
  renderActivityTabs();

  qsa('.word-chip').forEach(chip => chip.addEventListener('click', () => speak(chip.dataset.speak, 'en-US')));

  if (lesson.access === 'premium') {
    qs('#exerciseArea').innerHTML = `
      <div class="lock-box">
        <span class="lock-emoji">🔐</span>
        <h3>${ui[currentLang].unlockSetTitle}</h3>
        <p>${ui[currentLang].unlockSetText}</p>
        <a class="primary-button" href="${zaloLink}" target="_blank" rel="noreferrer">${ui[currentLang].unlockZalo}</a>
      </div>
    `;
    return;
  }

  qs('#exerciseArea').innerHTML = `
    <h4>${ui[currentLang].quizTime}</h4>
    ${lesson.questions.map((item, qIndex) => `
      <div class="question-card" data-question="${qIndex}">
        <p>${qIndex + 1}. ${pick(item.q)}</p>
        <div class="option-grid">
          ${item.options.map((option, optionIndex) => `<button class="option-button" data-correct="${optionIndex === item.answerIndex}">${escapeHtml(pick(option))}</button>`).join('')}
        </div>
      </div>
    `).join('')}
    <h4>${ui[currentLang].writingPractice}</h4>
    <p><strong>${ui[currentLang].task}</strong> ${pick(lesson.writing)}</p>
    <textarea class="writing-box" placeholder="${ui[currentLang].writingPlaceholder}"></textarea>
    <button class="check-button" id="writingDone">${ui[currentLang].writingDone}</button>
  `;

  qsa('.option-button').forEach(btn => {
    btn.addEventListener('click', () => {
      const correct = btn.dataset.correct === 'true';
      const questionCard = btn.closest('.question-card');
      questionCard.querySelectorAll('.option-button').forEach(option => option.disabled = true);
      btn.classList.add(correct ? 'correct' : 'wrong');
      if (!correct) {
        questionCard.querySelector('.option-button[data-correct="true"]').classList.add('correct');
        showToast(ui[currentLang].toastTry);
      } else {
        addStar();
      }
    });
  });

  qs('#writingDone').addEventListener('click', () => {
    const text = qs('.writing-box').value.trim();
    if (text.length < 8) {
      showToast(ui[currentLang].toastMore);
      return;
    }
    addStar();
    qs('#writingDone').disabled = true;
    qs('#writingDone').textContent = ui[currentLang].writingSaved;
  });
}

function speak(text, forcedLang) {
  if (!('speechSynthesis' in window)) {
    showToast(ui[currentLang].toastNoSpeech);
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = forcedLang || (currentLang === 'vi' ? 'vi-VN' : 'en-US');
  utterance.rate = currentLang === 'vi' ? 0.92 : 0.88;
  utterance.pitch = 1.1;
  window.speechSynthesis.speak(utterance);
}

function escapeHtml(str) {
  return String(str).replace(/[&<>'"]/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#039;', '"': '&quot;'
  }[char]));
}

function changeLanguage() {
  currentLang = currentLang === 'en' ? 'vi' : 'en';
  localStorage.setItem(languageKey, currentLang);
  applyStaticTranslations();
  renderLevelCards();
  renderLevelTabs();
  renderActivity();
  showToast(ui[currentLang].toastLang);
}

function init() {
  applyStaticTranslations();
  renderLevelCards();
  renderLevelTabs();
  renderActivity();
  setStars(getStars());

  qs('#listenButton').addEventListener('click', () => speak(pick(currentLesson().story)));
  qs('#resetProgress').addEventListener('click', () => {
    setStars(0);
    showToast(ui[currentLang].toastReset);
  });
  qs('#languageToggle').addEventListener('click', changeLanguage);
  qs('#menuButton').addEventListener('click', () => qs('#navLinks').classList.toggle('open'));
  qsa('#navLinks a').forEach(link => link.addEventListener('click', () => qs('#navLinks').classList.remove('open')));
}

init();
