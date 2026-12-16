/* ==================== HALA RABBIT AI VOICE TUTOR (v55) ==================== */
(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ==================== RICH ROLEPLAY SCENARIOS WITH 3-STEP MISSIONS ====================
  const HALA_SCENARIOS = {
    en: [
      {
        id: 'intro',
        icon: '👋',
        title: 'Làm quen & Trò chuyện',
        short: 'Làm quen',
        level: 'A0 · Dễ nhất',
        roleDesc: 'Thỏ Sarah muốn kết bạn và hỏi thăm ngày hôm nay của bạn.',
        missions: [
          { label: 'Chào & giới thiệu tên của bạn', kw: /\b(hi|hello|hey|name|call me|i'm|i am|nice to meet)\b/i },
          { label: 'Chia sẻ sở thích hoặc công việc', kw: /\b(like|love|enjoy|hobby|work|job|study|music|movie|coffee|travel|read|play)\b/i },
          { label: 'Hỏi lại Thỏ Sarah 1 câu', kw: /(\?|how about you|what about you|and you|do you|are you|where are)/i }
        ],
        greeting: "Hi there! I'm Hala Sarah, your English buddy! What's your name, and how are you feeling today?",
        greetingVi: "Chào bạn! Mình là Thỏ Sarah, người bạn luyện nói tiếng Anh của bạn! Bạn tên là gì và hôm nay bạn cảm thấy thế nào?",
        suggestions: [
          { text: "Hi Sarah! I'm Minh, and I feel great today!", vi: "Chào Sarah! Mình là Minh, hôm nay mình thấy rất tuyệt!" },
          { text: "Hello! My name is Linh. I'm a bit tired, how about you?", vi: "Xin chào! Mình tên Linh. Mình hơi mệt chút, còn bạn?" },
          { text: "Nice to meet you! I want to practice speaking English.", vi: "Rất vui được gặp bạn! Mình muốn luyện nói tiếng Anh." }
        ],
        turns: [
          {
            reply: "So nice to meet you! What do you usually like to do in your free time?",
            vi: "Rất vui được gặp bạn! Lúc rảnh rỗi bạn thường thích làm gì?",
            keyPhrase: { text: "in my free time", vi: "vào thời gian rảnh của tôi" },
            suggestions: [
              { text: "In my free time, I love listening to music.", vi: "Lúc rảnh mình thích nghe nhạc." },
              { text: "I enjoy drinking iced coffee with friends.", vi: "Mình thích uống cà phê đá với bạn bè." },
              { text: "I like watching movies. What about you?", vi: "Mình thích xem phim. Còn bạn thì sao?" }
            ]
          },
          {
            reply: "Oh, that sounds super relaxing! I love carrot cake and chatting with learners like you. Why are you learning English?",
            vi: "Ồ nghe thư giãn quá! Mình thích bánh cà rốt và trò chuyện với các bạn học như bạn. Sao bạn muốn học tiếng Anh thế?",
            keyPhrase: { text: "speak more confidently", vi: "nói chuyện tự tin hơn" },
            suggestions: [
              { text: "I want to speak English more confidently.", vi: "Mình muốn nói tiếng Anh tự tin hơn." },
              { text: "I need English for my job and travel.", vi: "Mình cần tiếng Anh cho công việc và du lịch." },
              { text: "Do you have any tips for beginners?", vi: "Bạn có mẹo nào cho người mới bắt đầu không?" }
            ]
          },
          {
            reply: "You're already doing awesome! Speaking just 5 minutes a day makes a huge difference. What are your plans for tonight?",
            vi: "Bạn đang làm tuyệt lắm rồi! Chỉ cần nói 5 phút mỗi ngày sẽ tạo khác biệt cực lớn. Tối nay bạn định làm gì?",
            keyPhrase: { text: "makes a huge difference", vi: "tạo ra sự khác biệt rất lớn" },
            suggestions: [
              { text: "I'm going to cook dinner and relax.", vi: "Mình sẽ nấu bữa tối và thư giãn." },
              { text: "I'll practice 10 new words with you!", vi: "Mình sẽ luyện thêm 10 từ mới với bạn!" },
              { text: "Thank you Sarah! Talk to you soon!", vi: "Cảm ơn Sarah! Hẹn nói chuyện tiếp nhé!" }
            ]
          }
        ]
      },
      {
        id: 'cafe',
        icon: '☕',
        title: 'Gọi đồ uống ở quán cà phê',
        short: 'Quán cà phê',
        level: 'A0 · Đời sống',
        roleDesc: 'Thỏ Sarah đóng vai nhân viên pha chế thân thiện tại Hala Cafe.',
        missions: [
          { label: 'Gọi 1 loại đồ uống bạn thích', kw: /\b(coffee|tea|latte|matcha|juice|water|espresso|cappuccino|order|have|drink|menu)\b/i },
          { label: 'Chọn đường/đá hoặc gọi thêm bánh', kw: /\b(ice|iced|hot|sugar|milk|sweet|less|no|black|cake|croissant|bread|pastry|size|large|medium)\b/i },
          { label: 'Hỏi giá, thanh toán hoặc cảm ơn', kw: /\b(much|price|pay|card|cash|dollar|bill|thank|thanks|here you are)\b/i }
        ],
        greeting: "Good morning! Welcome to Hala Cafe! What can I get for you today?",
        greetingVi: "Chào buổi sáng! Chào mừng bạn đến Hala Cafe! Hôm nay mình có thể phục vụ bạn món gì nhỉ?",
        suggestions: [
          { text: "Could I have an iced coffee, please?", vi: "Cho mình một ly cà phê đá nhé?" },
          { text: "I'd like a cup of hot green tea.", vi: "Mình muốn một tách trà xanh nóng." },
          { text: "What is your best drink today?", vi: "Hôm nay quán có món nào ngon nhất?" }
        ],
        turns: [
          {
            reply: "Great choice! Would you like it with milk and less sugar, or regular?",
            vi: "Lựa chọn tuyệt vời! Bạn muốn thêm sữa và ít đường, hay vị bình thường ạ?",
            keyPhrase: { text: "less sugar, please", vi: "ít đường giúp mình nhé" },
            suggestions: [
              { text: "With milk and less sugar, please.", vi: "Cho sữa và ít đường nhé." },
              { text: "Less ice and no sugar, please.", vi: "Ít đá và không đường giúp mình." },
              { text: "Regular is fine, thanks!", vi: "Vị bình thường là được rồi, cảm ơn!" }
            ]
          },
          {
            reply: "Got it! Would you like a fresh croissant or a piece of cake to go with your drink?",
            vi: "Mình ghi nhận rồi! Bạn có muốn gọi thêm bánh sừng bò nóng hay một miếng bánh ngọt ăn kèm không?",
            keyPhrase: { text: "to go with", vi: "để dùng kèm với" },
            suggestions: [
              { text: "Yes, one croissant please! How much is it?", vi: "Có, cho mình 1 bánh sừng bò! Bao nhiêu tiền vậy?" },
              { text: "No, thank you. Just the drink please.", vi: "Không, cảm ơn. Chỉ đồ uống thôi ạ." },
              { text: "How much is the total?", vi: "Tổng cộng bao nhiêu tiền ạ?" }
            ]
          },
          {
            reply: "Your total is 4 dollars. Would you like to pay by card or in cash?",
            vi: "Tổng của bạn là 4 đô la. Bạn muốn thanh toán bằng thẻ hay tiền mặt ạ?",
            keyPhrase: { text: "pay by card", vi: "thanh toán bằng thẻ" },
            suggestions: [
              { text: "I'll pay by card, please. Thank you!", vi: "Mình trả bằng thẻ nhé. Cảm ơn bạn!" },
              { text: "Here is cash. Keep the change!", vi: "Tiền mặt đây. Bạn giữ tiền thừa nhé!" },
              { text: "Thanks so much! Have a lovely day!", vi: "Cảm ơn nhiều nhé! Chúc một ngày vui vẻ!" }
            ]
          }
        ]
      },
      {
        id: 'travel',
        icon: '🗺️',
        title: 'Du lịch & Hỏi đường',
        short: 'Hỏi đường',
        level: 'A1 · Du lịch',
        roleDesc: 'Thỏ Sarah là người dân địa phương nhiệt tình chỉ đường cho bạn.',
        missions: [
          { label: 'Hỏi đường đến 1 địa điểm', kw: /\b(where|how do i get|looking for|station|hotel|airport|museum|restaurant|mall|bank|bus|way)\b/i },
          { label: 'Hỏi khoảng cách hoặc cách đi lại', kw: /\b(far|walk|taxi|bus|train|minutes|long|close|near|left|right|straight)\b/i },
          { label: 'Xác nhận hiểu đường & cảm ơn', kw: /\b(got it|understand|thank|thanks|helpful|kind|great|see)\b/i }
        ],
        greeting: "Hey there! You look like you're checking the map. Can I help you find somewhere?",
        greetingVi: "Chào bạn! Trông bạn như đang xem bản đồ. Mình có thể giúp bạn tìm đường đến đâu không?",
        suggestions: [
          { text: "Excuse me, how do I get to the train station?", vi: "Xin lỗi, làm sao để đi tới nhà ga ạ?" },
          { text: "I'm looking for a good Vietnamese restaurant nearby.", vi: "Mình đang tìm một quán ăn Việt ngon gần đây." },
          { text: "Where is the nearest bus stop?", vi: "Trạm xe buýt gần nhất ở đâu vậy?" }
        ],
        turns: [
          {
            reply: "Oh, it's super easy! Go straight for two blocks, then turn right at the big coffee shop.",
            vi: "Ồ dễ lắm! Bạn cứ đi thẳng 2 dãy nhà, rồi rẽ phải ngay chỗ quán cà phê lớn nhé.",
            keyPhrase: { text: "go straight for two blocks", vi: "đi thẳng qua hai dãy nhà" },
            suggestions: [
              { text: "Is it far to walk from here?", vi: "Từ đây đi bộ tới đó có xa không?" },
              { text: "Should I walk or take a taxi?", vi: "Mình nên đi bộ hay bắt taxi?" },
              { text: "Turn right at the coffee shop, got it!", vi: "Rẽ phải ở quán cà phê, mình hiểu rồi!" }
            ]
          },
          {
            reply: "It only takes about five minutes on foot, so walking is the best option! Enjoy your trip!",
            vi: "Đi bộ chỉ mất khoảng 5 phút thôi nên đi bộ là tiện nhất! Chúc bạn có chuyến đi thật vui!",
            keyPhrase: { text: "on foot", vi: "đi bộ" },
            suggestions: [
              { text: "Thank you so much! You are very kind.", vi: "Cảm ơn bạn nhiều lắm! Bạn thật tốt bụng." },
              { text: "Got it, thanks for your help!", vi: "Mình rõ rồi, cảm ơn bạn đã giúp!" },
              { text: "Have a wonderful day!", vi: "Chúc bạn một ngày tuyệt vời!" }
            ]
          }
        ]
      },
      {
        id: 'ielts_part1',
        icon: '🎓',
        title: 'Luyện nói IELTS Part 1',
        short: 'IELTS Part 1',
        level: 'B1 · Luyện thi',
        roleDesc: 'Giám khảo Thỏ Sarah luyện phản xạ IELTS Speaking nhẹ nhàng, không áp lực.',
        missions: [
          { label: 'Giới thiệu quê hương / nơi bạn đang sống', kw: /\b(live|city|hometown|vietnam|quiet|busy|peaceful|place|area|town|beautiful)\b/i },
          { label: 'Nói về thói quen cuối tuần', kw: /\b(weekend|usually|often|relax|hang out|family|friends|morning|coffee|exercise|cook)\b/i },
          { label: 'Mở rộng ý bằng "because / actually / really"', kw: /\b(because|actually|really|especially|however|although|so that|since)\b/i }
        ],
        greeting: "Welcome to our relaxed IELTS Speaking warm-up! First, could you tell me a little bit about your hometown?",
        greetingVi: "Chào mừng đến buổi khởi động IELTS Speaking thật thoải mái! Đầu tiên, bạn hãy kể một chút về quê hương của mình nhé?",
        suggestions: [
          { text: "I live in a lively city in Vietnam with amazing street food.", vi: "Mình sống ở một thành phố sôi động tại Việt Nam với đồ ăn đường phố tuyệt vời." },
          { text: "My hometown is peaceful and green because there are many trees.", vi: "Quê mình rất yên bình và xanh mát vì có nhiều cây cối." },
          { text: "Actually, I come from a small town, and people there are very warm.", vi: "Thực ra mình đến từ một thị trấn nhỏ, mọi người ở đó rất ấm áp." }
        ],
        turns: [
          {
            reply: "That sounds like a wonderful place to live! Now, what do you usually do to unwind on weekends?",
            vi: "Nghe như một nơi tuyệt vời để sống vậy! Bây giờ, cuối tuần bạn thường làm gì để thư giãn?",
            keyPhrase: { text: "unwind on weekends", vi: "thư giãn vào cuối tuần" },
            suggestions: [
              { text: "On weekends, I usually hang out with friends because it helps me recharge.", vi: "Cuối tuần mình hay đi chơi với bạn vì điều đó giúp mình nạp lại năng lượng." },
              { text: "Actually, I prefer staying home to read and drink coffee.", vi: "Thực ra mình thích ở nhà đọc sách và uống cà phê hơn." },
              { text: "I often cook a big meal for my family.", vi: "Mình thường nấu một bữa ngon cho gia đình." }
            ]
          },
          {
            reply: "Nice natural phrasing! One last question: do you prefer spending time indoors or outdoors, and why?",
            vi: "Cách diễn đạt rất tự nhiên! Câu cuối nhé: bạn thích ở trong nhà hay ngoài trời hơn, và tại sao?",
            keyPhrase: { text: "it depends on the weather", vi: "còn tùy vào thời tiết" },
            suggestions: [
              { text: "It depends on the weather, but I really enjoy being outdoors.", vi: "Tùy thời tiết thôi, nhưng mình rất thích ở ngoài trời." },
              { text: "I prefer indoors because it's quiet and comfortable.", vi: "Mình thích ở trong nhà vì yên tĩnh và thoải mái." },
              { text: "Both! I love walking in the park in the morning.", vi: "Cả hai luôn! Mình thích đi dạo công viên buổi sáng." }
            ]
          }
        ]
      },
      {
        id: 'interview',
        icon: '💼',
        title: 'Phỏng vấn xin việc',
        short: 'Phỏng vấn',
        level: 'A2 · Công sở',
        roleDesc: 'Luyện trả lời 3 câu hỏi phỏng vấn phổ biến nhất cùng Thỏ Sarah.',
        missions: [
          { label: 'Giới thiệu bản thân & kinh nghiệm', kw: /\b(name|experience|work|years|background|graduated|currently|role|job|sales|design|tech|teacher|student)\b/i },
          { label: 'Nêu ít nhất 1 điểm mạnh của bạn', kw: /\b(strong|strength|skill|teamwork|communication|fast|learner|hard-working|problem|organized|calm|creative)\b/i },
          { label: 'Nêu lý do muốn đồng hành cùng công ty', kw: /\b(company|team|grow|learn|career|contribute|opportunity|culture|excited|thank)\b/i }
        ],
        greeting: "Good afternoon! Thanks for joining today's mock interview. To start, could you tell me a little about yourself?",
        greetingVi: "Chào buổi chiều! Cảm ơn bạn đã tham gia buổi phỏng vấn thử. Để bắt đầu, bạn giới thiệu một chút về bản thân nhé?",
        suggestions: [
          { text: "My name is Minh, and I have three years of experience in customer service.", vi: "Mình tên Minh, có 3 năm kinh nghiệm chăm sóc khách hàng." },
          { text: "I'm a fast learner who loves solving problems and working in a team.", vi: "Mình học nhanh, thích giải quyết vấn đề và làm việc nhóm." },
          { text: "I'm currently improving my English to grow my career.", vi: "Hiện mình đang nâng cao tiếng Anh để phát triển sự nghiệp." }
        ],
        turns: [
          {
            reply: "Impressive! What would you say is your biggest strength at work?",
            vi: "Ấn tượng lắm! Bạn nghĩ điểm mạnh lớn nhất của mình trong công việc là gì?",
            keyPhrase: { text: "my biggest strength is", vi: "điểm mạnh lớn nhất của tôi là" },
            suggestions: [
              { text: "My biggest strength is good communication and teamwork.", vi: "Điểm mạnh lớn nhất của mình là giao tiếp và làm việc nhóm tốt." },
              { text: "I stay calm under pressure and always meet deadlines.", vi: "Mình giữ bình tĩnh dưới áp lực và luôn đúng hạn." },
              { text: "I learn new tools very quickly.", vi: "Mình học các công cụ mới rất nhanh." }
            ]
          },
          {
            reply: "That's a great quality! Why are you excited to join our team?",
            vi: "Phẩm chất tuyệt vời đấy! Tại sao bạn hào hứng muốn gia nhập đội ngũ của chúng tôi?",
            keyPhrase: { text: "contribute to your team", vi: "đóng góp cho đội ngũ của bạn" },
            suggestions: [
              { text: "I want to grow my skills and contribute to your team.", vi: "Mình muốn phát triển kỹ năng và đóng góp cho nhóm." },
              { text: "Your company has an inspiring culture and great products.", vi: "Công ty bạn có văn hóa truyền cảm hứng và sản phẩm tuyệt vời." },
              { text: "Thank you for this opportunity!", vi: "Cảm ơn bạn vì cơ hội này!" }
            ]
          }
        ]
      },
      {
        id: 'free_talk',
        icon: '🐰',
        title: 'Tâm sự tự do với Thỏ Hala',
        short: 'Tâm sự tự do',
        level: 'Mọi trình độ',
        roleDesc: 'Nói chuyện bất cứ chủ đề gì bạn thích — không sợ sai, cứ tự nhiên mở lời!',
        missions: [
          { label: 'Kể cảm xúc / ngày hôm nay của bạn', kw: /\b(today|feel|good|great|happy|tired|busy|fine|okay|nice|bad|stressed|excited)\b/i },
          { label: 'Chia sẻ 1 chủ đề yêu thích (đồ ăn, phim, dự định)', kw: /\b(food|eat|coffee|movie|music|travel|book|work|study|plan|tomorrow|weekend|love|like)\b/i },
          { label: 'Đặt 1 câu hỏi cho Thỏ Hala', kw: /(\?|what|how|do you|can you|why|where|who)/i }
        ],
        greeting: "Hey friend! I'm all ears today! How's your day going — anything fun or tiring happening?",
        greetingVi: "Chào bạn thân! Hôm nay Thỏ Hala vểnh tai lắng nghe bạn đây! Ngày hôm nay của bạn thế nào — có chuyện gì vui hay mệt không?",
        suggestions: [
          { text: "Today was busy, but I feel happy now!", vi: "Hôm nay hơi bận nhưng giờ mình thấy vui rồi!" },
          { text: "I feel pretty good! Let's talk about delicious food.", vi: "Mình thấy khá ổn! Tụi mình nói về đồ ăn ngon đi." },
          { text: "How do I say 'tôi muốn đi du lịch' in natural English?", vi: "Nói 'tôi muốn đi du lịch' sao cho tự nhiên nhỉ?" }
        ],
        turns: [
          {
            reply: "I love hearing that! If you could teleport anywhere right now for a mini-vacation, where would you go?",
            vi: "Nghe thích quá! Nếu ngay lúc này bạn được dịch chuyển đi nghỉ ngắn ngày ở bất kỳ đâu, bạn sẽ đi đâu?",
            keyPhrase: { text: "a mini-vacation", vi: "một kỳ nghỉ ngắn" },
            suggestions: [
              { text: "I'd love to visit Japan and try ramen!", vi: "Mình muốn đi Nhật và ăn thử mì ramen!" },
              { text: "Maybe a quiet beach to relax. What about you?", vi: "Chắc là một bãi biển yên tĩnh để thư giãn. Còn bạn?" },
              { text: "I want to visit Da Lat because the weather is cool.", vi: "Mình muốn đi Đà Lạt vì thời tiết mát mẻ." }
            ]
          },
          {
            reply: "Ooh, take me with you! Remember, whenever you get stuck on a word, you can even ask me in Vietnamese. What else is on your mind?",
            vi: "Ôi cho mình đi ké với! Nhớ nhé, bất cứ khi nào bí từ bạn cứ hỏi bằng tiếng Việt cũng được. Bạn còn đang nghĩ gì nữa nào?",
            keyPhrase: { text: "on my mind", vi: "trong tâm trí tôi" },
            suggestions: [
              { text: "I want to learn 5 useful travel phrases!", vi: "Mình muốn học 5 câu du lịch hữu ích!" },
              { text: "Thanks Hala! Practicing with you is super fun.", vi: "Cảm ơn Hala! Luyện nói với bạn vui lắm." }
            ]
          }
        ]
      }
    ],
    zh: [
      {
        id: 'zh-intro',
        icon: '👋',
        title: 'Chào hỏi & Làm quen',
        short: 'Làm quen',
        level: 'HSK 1 · Dễ nhất',
        roleDesc: 'Thỏ Tiểu Mỹ (小美兔) giúp bạn vượt ngại, mở lời tiếng Trung từ câu đầu tiên.',
        missions: [
          { label: 'Chào & giới thiệu tên của bạn', kw: /(你好|您好|我叫|我是|ni hao|nihao|wo jiao|wo shi|tên)/i },
          { label: 'Nói bạn là người Việt hoặc học bao lâu', kw: /(越南|学习|刚开始|个月|年|喜欢中文|yuenan|xuexi|zhongwen)/i },
          { label: 'Kể 1 sở thích hoặc hỏi lại cô Tiểu Mỹ', kw: /(喜欢|听音乐|看电影|咖啡|旅游|吗|呢|\?|？)/i }
        ],
        greeting: '你好！我是小美兔老师！很高兴认识你，请问你叫什么名字？',
        greetingPinyin: 'Nǐ hǎo! Wǒ shì Xiǎoměi tù lǎoshī! Hěn gāoxìng rènshi nǐ, qǐngwèn nǐ jiào shénme míngzi?',
        greetingVi: 'Xin chào! Cô là Thỏ Tiểu Mỹ! Rất vui được làm quen với bạn, xin hỏi bạn tên là gì?',
        suggestions: [
          { zh: '你好老师！我叫 Minh。', pinyin: 'Nǐ hǎo lǎoshī! Wǒ jiào Minh.', vi: 'Chào cô! Em tên Minh.' },
          { zh: '很高兴认识你！我是越南人。', pinyin: 'Hěn gāoxìng rènshi nǐ! Wǒ shì Yuènán rén.', vi: 'Rất vui được gặp cô! Em là người Việt Nam.' },
          { zh: '你好！我刚开始学习中文。', pinyin: 'Nǐ hǎo! Wǒ gāng kāishǐ xuéxí Zhōngwén.', vi: 'Chào cô! Em mới bắt đầu học tiếng Trung.' }
        ],
        turns: [
          {
            reply: '真好听的名字！你是越南人吗？你平时喜欢做什么？',
            pinyin: 'Zhēn hǎotīng de míngzi! Nǐ shì Yuènán rén ma? Nǐ píngshí xǐhuan zuò shénme?',
            vi: 'Tên hay quá! Bạn là người Việt Nam phải không? Bình thường bạn thích làm gì?',
            keyPhrase: { text: '平时喜欢做什么', pinyin: 'píngshí xǐhuan zuò shénme', vi: 'bình thường thích làm gì' },
            suggestions: [
              { zh: '对，我是越南人。我喜欢听音乐！', pinyin: 'Duì, wǒ shì Yuènán rén. Wǒ xǐhuan tīng yīnyuè!', vi: 'Đúng ạ, em là người Việt. Em thích nghe nhạc!' },
              { zh: '我喜欢喝咖啡和看电影。', pinyin: 'Wǒ xǐhuan hē kāfēi hé kàn diànyǐng.', vi: 'Em thích uống cà phê và xem phim.' },
              { zh: '老师呢？你喜欢吃什么？', pinyin: 'Lǎoshī ne? Nǐ xǐhuan chī shénme?', vi: 'Còn cô thì sao? Cô thích ăn gì?' }
            ]
          },
          {
            reply: '太棒了！你的发音很清楚！每天跟我聊五分钟，中文会进步很快哦！',
            pinyin: 'Tài bàng le! Nǐ de fāyīn hěn qīngchu! Měitiān gēn wǒ liáo wǔ fēnzhōng, Zhōngwén huì jìnbù hěn kuài o!',
            vi: 'Tuyệt vời! Phát âm của bạn rõ lắm! Mỗi ngày nói chuyện với cô 5 phút, tiếng Trung sẽ tiến bộ rất nhanh đấy!',
            keyPhrase: { text: '进步很快', pinyin: 'jìnbù hěn kuài', vi: 'tiến bộ rất nhanh' },
            suggestions: [
              { zh: '谢谢小美老师！我会加油的！', pinyin: 'Xièxie Xiǎoměi lǎoshī! Wǒ huì jiāyóu de!', vi: 'Cảm ơn cô Tiểu Mỹ! Em sẽ cố gắng!' },
              { zh: '老师，我最喜欢吃越南河粉！', pinyin: 'Lǎoshī, wǒ zuì xǐhuan chī Yuènán héfěn!', vi: 'Cô ơi, em thích ăn phở Việt Nam nhất!' }
            ]
          }
        ]
      },
      {
        id: 'zh-food',
        icon: '🧋',
        title: 'Gọi trà sữa & Món ăn',
        short: 'Trà sữa',
        level: 'HSK 1 · Đời sống',
        roleDesc: 'Thực hành gọi đồ uống, chọn ít đường/ít đá và thanh toán tại quán trà sữa.',
        missions: [
          { label: 'Gọi 1 ly trà sữa hoặc cà phê', kw: /(奶茶|咖啡|美式|茶|要一杯|喝|naicha|kafei|cha)/i },
          { label: 'Chọn cỡ ly, mức đường hoặc đá', kw: /(大杯|中杯|少糖|半糖|无糖|少冰|去冰|热|da bei|shao tang|shao bing)/i },
          { label: 'Hỏi giá hoặc thanh toán', kw: /(多少钱|微信|支付宝|现金|扫码|谢谢|duoshao|weixin|xiexie)/i }
        ],
        greeting: '欢迎光临小美奶茶店！请问你想喝点什么？我们有珍珠奶茶和冰美式。',
        greetingPinyin: 'Huānyíng guānglín Xiǎoměi nǎichádiàn! Qǐngwèn nǐ xiǎng hē diǎn shénme? Wǒmen yǒu zhēnzhū nǎichá hé bīng měishì.',
        greetingVi: 'Chào mừng đến tiệm trà sữa Tiểu Mỹ! Xin hỏi bạn muốn uống gì? Quán có trà sữa trân châu và cà phê Mỹ đá.',
        suggestions: [
          { zh: '我要一杯珍珠奶茶。', pinyin: 'Wǒ yào yì bēi zhēnzhū nǎichá.', vi: 'Cho mình 1 ly trà sữa trân châu.' },
          { zh: '请给我一杯冰咖啡。', pinyin: 'Qǐng gěi wǒ yì bēi bīng kāfēi.', vi: 'Làm ơn cho mình 1 ly cà phê đá.' },
          { zh: '珍珠奶茶多少钱一杯？', pinyin: 'Zhēnzhū nǎichá duōshao qián yì bēi?', vi: 'Trà sữa trân châu bao nhiêu tiền 1 ly?' }
        ],
        turns: [
          {
            reply: '好的！请问要大杯还是中杯？甜度要少糖、半糖还是少冰？',
            pinyin: 'Hǎo de! Qǐngwèn yào dà bēi háishi zhōng bēi? Tiándù yào shǎo táng, bàn táng háishi shǎo bīng?',
            vi: 'Vâng ạ! Bạn lấy ly lớn hay ly vừa? Độ ngọt ít đường, nửa đường hay ít đá?',
            keyPhrase: { text: '少冰半糖', pinyin: 'shǎo bīng bàn táng', vi: 'ít đá nửa đường' },
            suggestions: [
              { zh: '大杯，少冰，半糖，谢谢！', pinyin: 'Dà bēi, shǎo bīng, bàn táng, xièxie!', vi: 'Ly lớn, ít đá, nửa đường, cảm ơn!' },
              { zh: '中杯，少糖，不要冰。', pinyin: 'Zhōng bēi, shǎo táng, bú yào bīng.', vi: 'Ly vừa, ít đường, không đá.' },
              { zh: '我要热的，正常甜。', pinyin: 'Wǒ yào rè de, zhèngcháng tián.', vi: 'Cho mình đồ nóng, ngọt bình thường.' }
            ]
          },
          {
            reply: '明白！一共二十二块钱。请问您用微信支付还是现金？',
            pinyin: 'Míngbai! Yígòng èrshí\'èr kuài qián. Qǐngwèn nín yòng Wēixìn zhīfù háishi xiànjīn?',
            vi: 'Rõ rồi ạ! Tổng cộng 22 tệ. Xin hỏi bạn thanh toán bằng WeChat hay tiền mặt?',
            keyPhrase: { text: '微信支付', pinyin: 'Wēixìn zhīfù', vi: 'thanh toán qua WeChat' },
            suggestions: [
              { zh: '我用微信支付，谢谢！', pinyin: 'Wǒ yòng Wēixìn zhīfù, xièxie!', vi: 'Mình trả qua WeChat, cảm ơn!' },
              { zh: '给你现金，谢谢！', pinyin: 'Gěi nǐ xiànjīn, xièxie!', vi: 'Gửi bạn tiền mặt, cảm ơn!' }
            ]
          }
        ]
      },
      {
        id: 'zh-shop',
        icon: '🛍️',
        title: 'Mua sắm & Mặc cả',
        short: 'Mua sắm',
        level: 'HSK 1 · Giao tiếp',
        roleDesc: 'Tập hỏi giá, thử size và mặc cả tự nhiên như đi chợ đêm Trung Quốc.',
        missions: [
          { label: 'Hỏi mua quần áo hoặc hỏi giá tiền', kw: /(买|衣服|T恤|裙子|多少钱|试穿|mai|yifu|duoshao)/i },
          { label: 'Nói size hoặc thử mặc cả giá', kw: /(码|便宜|太贵|可以吗|一点|大一点|小一点|pianyi|tai gui)/i },
          { label: 'Chốt mua & cảm ơn', kw: /(买这件|合身|好|谢谢|要这件|xiexie|mai)/i }
        ],
        greeting: '你好！欢迎光临！你想看看什么衣服？今天有很多新款哦！',
        greetingPinyin: 'Nǐ hǎo! Huānyíng guānglín! Nǐ xiǎng kànkan shénme yīfu? Jīntiān yǒu hěn duō xīnkuǎn o!',
        greetingVi: 'Xin chào! Chào mừng quý khách! Bạn muốn xem quần áo gì? Hôm nay có nhiều mẫu mới lắm!',
        suggestions: [
          { zh: '这件白色的衣服多少钱？', pinyin: 'Zhè jiàn báisè de yīfu duōshao qián?', vi: 'Cái áo màu trắng này bao nhiêu tiền?' },
          { zh: '我可以试穿一下吗？', pinyin: 'Wǒ kěyǐ shìchuān yíxià ma?', vi: 'Mình có thể mặc thử một chút không?' },
          { zh: '我想买一件外套。', pinyin: 'Wǒ xiǎng mǎi yí jiàn wàitào.', vi: 'Mình muốn mua một chiếc áo khoác.' }
        ],
        turns: [
          {
            reply: '这件一百二十块钱，料子很舒服！你平时穿什么码？',
            pinyin: 'Zhè jiàn yìbǎi èrshí kuài qián, liàozi hěn shūfu! Nǐ píngshí chuān shénme mǎ?',
            vi: 'Chiếc này 120 tệ, chất vải rất dễ chịu! Bình thường bạn mặc cỡ nào?',
            keyPhrase: { text: '可以便宜一点吗', pinyin: 'kěyǐ piányi yìdiǎn ma', vi: 'có thể rẻ hơn một chút không' },
            suggestions: [
              { zh: '我穿M码。可以便宜一点吗？', pinyin: 'Wǒ chuān M mǎ. Kěyǐ piányi yìdiǎn ma?', vi: 'Mình mặc cỡ M. Có thể bớt chút không?' },
              { zh: '太贵了！九十块可以吗？', pinyin: 'Tài guì le! Jiǔshí kuài kěyǐ ma?', vi: 'Đắt quá! 90 tệ được không?' },
              { zh: '有没有大一点的？', pinyin: 'Yǒu méiyǒu dà yìdiǎn de?', vi: 'Có cỡ lớn hơn một chút không?' }
            ]
          },
          {
            reply: '好吧好吧，看你这么会聊天，算你九十五块！试衣间在那边哦。',
            pinyin: 'Hǎo ba hǎo ba, kàn nǐ zhème huì liáotiān, suàn nǐ jiǔshíwǔ kuài! Shìyījiān zài nàbiān o.',
            vi: 'Thôi được rồi, thấy bạn nói chuyện khéo quá nên tính bạn 95 tệ! Phòng thử đồ ở đằng kia nhé.',
            keyPhrase: { text: '很合身', pinyin: 'hěn héshēn', vi: 'rất vừa vặn' },
            suggestions: [
              { zh: '很合身，我买这件！谢谢！', pinyin: 'Hěn héshēn, wǒ mǎi zhè jiàn! Xièxie!', vi: 'Rất vừa, mình lấy cái này! Cảm ơn!' },
              { zh: '太好了，谢谢老板！', pinyin: 'Tài hǎo le, xièxie lǎobǎn!', vi: 'Tuyệt quá, cảm ơn chủ quán!' }
            ]
          }
        ]
      },
      {
        id: 'zh-travel',
        icon: '🏮',
        title: 'Hỏi đường & Du lịch',
        short: 'Du lịch TQ',
        level: 'HSK 2 · Du lịch',
        roleDesc: 'Tập hỏi đường tàu điện ngầm, sân bay và địa điểm ăn uống tại Trung Quốc.',
        missions: [
          { label: 'Hỏi vị trí 1 địa điểm', kw: /(哪里|怎么走|地铁|机场|酒店|餐厅|洗手间|nali|zenme zou|ditie)/i },
          { label: 'Hỏi đi bộ mất bao lâu / phương tiện', kw: /(多久|远|近|走路|出租车|公交|几分钟|duojiu|yuan|zoulu)/i },
          { label: 'Cảm ơn người chỉ đường', kw: /(谢谢|热心|明白|知道了|再见|xiexie)/i }
        ],
        greeting: '你好！你看起来像在找路，请问你想去哪里呀？',
        greetingPinyin: 'Nǐ hǎo! Nǐ kàn qǐlái xiàng zài zhǎo lù, qǐngwèn nǐ xiǎng qù nǎlǐ ya?',
        greetingVi: 'Xin chào! Trông bạn như đang tìm đường, xin hỏi bạn muốn đi đâu thế?',
        suggestions: [
          { zh: '请问，地铁站在哪里？', pinyin: 'Qǐngwèn, dìtiězhàn zài nǎlǐ?', vi: 'Xin hỏi trạm tàu điện ngầm ở đâu?' },
          { zh: '去机场怎么走？', pinyin: 'Qù jīchǎng zěnme zǒu?', vi: 'Đi sân bay đi đường nào ạ?' },
          { zh: '附近有好吃的餐厅吗？', pinyin: 'Fùjìn yǒu hǎochī de cāntīng ma?', vi: 'Gần đây có nhà hàng nào ngon không?' }
        ],
        turns: [
          {
            reply: '一直往前走，到红绿灯往左拐，大概三分钟就到了！',
            pinyin: 'Yìzhí wǎng qián zǒu, dào hónglǜdēng wǎng zuǒ guǎi, dàgài sān fēnzhōng jiù dào le!',
            vi: 'Cứ đi thẳng, đến chỗ đèn đỏ rẽ trái, khoảng 3 phút là tới ngay!',
            keyPhrase: { text: '一直往前走', pinyin: 'yìzhí wǎng qián zǒu', vi: 'đi thẳng về phía trước' },
            suggestions: [
              { zh: '走路要多久？远吗？', pinyin: 'Zǒulù yào duō jiǔ? Yuǎn ma?', vi: 'Đi bộ mất bao lâu? Có xa không?' },
              { zh: '明白了，谢谢你这么热心！', pinyin: 'Míngbai le, xièxie nǐ zhème rèxīn!', vi: 'Mình hiểu rồi, cảm ơn bạn nhiệt tình quá!' }
            ]
          },
          {
            reply: '不客气！很近的，祝你在这里玩得开心！',
            pinyin: 'Bú kèqi! Hěn jìn de, zhù nǐ zài zhèlǐ wán de kāixīn!',
            vi: 'Không có chi! Gần lắm, chúc bạn đi chơi thật vui ở đây nhé!',
            keyPhrase: { text: '玩得开心', pinyin: 'wán de kāixīn', vi: 'chơi thật vui vẻ' },
            suggestions: [
              { zh: '谢谢，再见！', pinyin: 'Xièxie, zàijiàn!', vi: 'Cảm ơn, tạm biệt!' }
            ]
          }
        ]
      },
      {
        id: 'zh-hsk',
        icon: '🎓',
        title: 'Luyện nói HSKK cơ bản',
        short: 'HSKK Nói',
        level: 'HSK 2–3 · Luyện thi',
        roleDesc: 'Trả lời câu hỏi theo mạch ngắn gọn: thói quen, sở thích và dự định cuối tuần.',
        missions: [
          { label: 'Kể 1 thói quen hằng ngày', kw: /(每天|早上|晚上|工作|学习|运动|起床|喝|meitian|zaoshang|xuexi)/i },
          { label: 'Nói dự định cuối tuần tới', kw: /(周末|打算|想去|朋友|家|休息|旅游|zhoumo|dasuan|xiang)/i },
          { label: 'Giải thích lý do bằng 因为 hoặc 很喜欢', kw: /(因为|所以|很喜欢|觉得|开心|放松|yinwei|hen xihuan)/i }
        ],
        greeting: '欢迎参加口语热身！请先说说：你每天早上一般做什么？',
        greetingPinyin: 'Huānyíng cānjiā kǒuyǔ rèshēn! Qǐng xiān shuōshuo: nǐ měitiān zǎoshang yìbān zuò shénme?',
        greetingVi: 'Chào mừng đến buổi khởi động khẩu ngữ! Bạn kể trước nhé: mỗi sáng bạn thường làm gì?',
        suggestions: [
          { zh: '我每天七点起床，然后喝一杯咖啡。', pinyin: 'Wǒ měitiān qī diǎn qǐchuáng, ránhòu hē yì bēi kāfēi.', vi: 'Mỗi ngày mình dậy lúc 7 giờ rồi uống 1 ly cà phê.' },
          { zh: '我早上喜欢运动，因为对身体很好。', pinyin: 'Wǒ zǎoshang xǐhuan yùndòng, yīnwèi duì shēntǐ hěn hǎo.', vi: 'Buổi sáng mình thích tập thể dục vì tốt cho sức khỏe.' }
        ],
        turns: [
          {
            reply: '说得很流利！那这个周末你打算做什么呢？',
            pinyin: 'Shuō de hěn liúlì! Nà zhège zhōumò nǐ dǎsuàn zuò shénme ne?',
            vi: 'Nói trôi chảy lắm! Vậy cuối tuần này bạn dự định làm gì nào?',
            keyPhrase: { text: '这个周末我打算', pinyin: 'zhège zhōumò wǒ dǎsuàn', vi: 'cuối tuần này tôi dự định' },
            suggestions: [
              { zh: '这个周末我打算跟朋友去喝茶，因为很放松。', pinyin: 'Zhège zhōumò wǒ dǎsuàn gēn péngyou qù hēchá, yīnwèi hěn fàngsōng.', vi: 'Cuối tuần này mình định đi uống trà với bạn vì rất thư giãn.' },
              { zh: '我想在家休息和学习中文。', pinyin: 'Wǒ xiǎng zài jiā xiūxi hé xuéxí Zhōngwén.', vi: 'Mình muốn ở nhà nghỉ ngơi và học tiếng Trung.' }
            ]
          }
        ]
      },
      {
        id: 'zh-free',
        icon: '🐰',
        title: 'Tám chuyện tự do với Tiểu Mỹ',
        short: 'Tám chuyện',
        level: 'Mọi trình độ',
        roleDesc: 'Trò chuyện thoải mái như hai người bạn — bí chữ Hán cứ gõ Pinyin hoặc tiếng Việt!',
        missions: [
          { label: 'Kể tâm trạng hôm nay', kw: /(今天|开心|累|忙|很好|不错|jintian|kaixin|lei|mang|hen hao)/i },
          { label: 'Nói về món ăn hoặc nơi muốn đi', kw: /(吃|喝|美食|旅游|北京|上海|河粉|奶茶|咖啡|chi|he|lvyou)/i },
          { label: 'Hỏi lại Thỏ Tiểu Mỹ 1 câu', kw: /(吗|呢|什么|怎么|\?|？)/i }
        ],
        greeting: '哈喽朋友！今天过得怎么样？有什么开心或者想聊的事吗？',
        greetingPinyin: 'Hālóu péngyou! Jīntiān guò de zěnmeyàng? Yǒu shénme kāixīn huòzhě xiǎng liáo de shì ma?',
        greetingVi: 'Alo bạn ơi! Hôm nay của bạn thế nào? Có chuyện gì vui hay muốn tâm sự không?',
        suggestions: [
          { zh: '我今天很开心，想练习中文！', pinyin: 'Wǒ jīntiān hěn kāixīn, xiǎng liànxí Zhōngwén!', vi: 'Hôm nay mình rất vui, muốn luyện tiếng Trung!' },
          { zh: '有点累，我们聊聊美食吧！', pinyin: 'Yǒudiǎn lèi, wǒmen liáoliao měishí ba!', vi: 'Hơi mệt chút, tụi mình nói chuyện đồ ăn ngon đi!' },
          { zh: '小美老师，你最想去越南哪里？', pinyin: 'Xiǎoměi lǎoshī, nǐ zuì xiǎng qù Yuènán nǎlǐ?', vi: 'Cô Tiểu Mỹ ơi, cô muốn đi đâu ở Việt Nam nhất?' }
        ],
        turns: [
          {
            reply: '我最想去越南吃河粉和喝冰奶咖啡！你平时喜欢中国菜吗？',
            pinyin: 'Wǒ zuì xiǎng qù Yuènán chī héfěn hé hē bīng nǎi kāfēi! Nǐ píngshí xǐhuan Zhōngguó cài ma?',
            vi: 'Cô thích nhất sang Việt Nam ăn phở và uống cà phê sữa đá! Bình thường bạn có thích đồ ăn Trung Quốc không?',
            keyPhrase: { text: '冰奶咖啡', pinyin: 'bīng nǎi kāfēi', vi: 'cà phê sữa đá' },
            suggestions: [
              { zh: '我很喜欢吃火锅和饺子！', pinyin: 'Wǒ hěn xǐhuan chī huǒguō hé jiǎozi!', vi: 'Mình rất thích ăn lẩu và sủi cảo!' },
              { zh: '我也很喜欢越南河粉！', pinyin: 'Wǒ yě hěn xǐhuan Yuènán héfěn!', vi: 'Mình cũng rất thích phở Việt Nam!' }
            ]
          }
        ]
      }
    ]
  };

  // ==================== HALA STATE ====================
  const hala = {
    mode: 'roleplay',       // 'roleplay' (Đối thoại trực tiếp) | 'coach' (Dạy nói 1-kèm-1 giọng Việt)
    viVoiceCoach: false,    // Tắt mặc định để đối thoại mượt; người dùng có thể bật lại bất cứ lúc nào
    phase: 'idle',          // 'idle' | 'listening' | 'thinking' | 'speaking'
    emotion: 'happy',       // 'happy' | 'excited' | 'thinking' | 'encouraging' | 'surprised'
    handsFree: false,       // Auto-listen right after Rabbit finishes speaking
    focusOverlay: false,    // Fullscreen Hala Rabbit Call UI
    subtitleMode: 'full',   // 'full' | 'target_only' | 'blind'
    rate: 1.0,              // 0.75 | 1.0 | 1.15
    liveInterim: '',        // Live speech-to-text preview while user speaks
    liveSpeechText: '',     // Current text Hala Rabbit is speaking aloud
    liveSpeechLang: 'vi',   // 'vi' | 'en' | 'zh'
    coachLessonId: null,
    coachStepIdx: 0,
    coachPassedSteps: {},   // { 'lessonId:stepIdx': true }
    coachAttempt: null,     // { spoken, pct, tokens, feedbackVi, segments, passed }
    coachInput: '',
    completedMissions: [],  // Array of achieved mission indices [0, 1, 2]
    callStartedAt: Date.now(),
    callRewarded: false,
    showReport: false,
    revealedIds: {},        // For 'blind' listening mode tap-to-reveal
    retryTarget: null,      // { msgIdx, text, pinyin } when practicing retry
    retryResult: null,      // { msgIdx, pct, spoken }
    noSpeechStreak: 0,
    autoListenTimer: null,
    timerInterval: null,
    personaId: 'casual',    // 'casual' (THỎ ĐỜI THƯỜNG) | 'drama' (NỮ HOÀNG KỊCH TÍNH) | 'gentle' (GIA SƯ DỊU DÀNG)
    overlayShowSub: false,  // Clean minimal Hala Rabbit look by default; tap ⋮ to show subtitles
    overlayMenuOpen: false,
    keyPhrases: []          // Collected golden phrases during call
  };

  const HALA_PERSONAS = [
    { id: 'casual', label: 'THỎ ĐỜI THƯỜNG', promptEn: 'Hala Rabbit (chill, cool, everyday best friend wearing sunglasses & headphones, super casual and fun)', promptZh: 'Hala Rabbit 小美兔 (轻松酷酷的日常好朋友，幽默自然)' },
    { id: 'drama', label: 'NỮ HOÀNG KỊCH TÍNH', promptEn: 'Drama Queen Hala Rabbit (hilarious, super expressive, playful, dramatic gasps like "OMG no way!!", fun gossip buddy)', promptZh: '戏剧女王兔子 (超级夸张搞笑、爱惊叹“天呐不会吧！”，超有趣的好闺蜜)' },
    { id: 'gentle', label: 'GIA SƯ DỊU DÀNG', promptEn: 'Gentle Hala Rabbit Tutor (warm, patient, encouraging speaking buddy who speaks clearly and simply)', promptZh: '温柔兔子导师 (耐心温暖、语速清晰、鼓励式陪伴对话)' }
  ];

  function getActivePersona(isZh) {
    const p = HALA_PERSONAS.find(x => x.id === hala.personaId) || HALA_PERSONAS[0];
    return isZh ? p.promptZh : p.promptEn;
  }

  function formatCountdown(msElapsed) {
    const rem = Math.max(0, 600 - Math.floor(msElapsed / 1000));
    const m = Math.floor(rem / 60);
    const s = rem % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderHalaCoolRabbitSvg(phase) {
    const isSpeaking = phase === 'speaking';
    return `
      <svg class="hr-rabbit-svg" viewBox="0 0 220 230" role="img" aria-label="Hala Rabbit">
        <!-- Headphone Band -->
        <path d="M44 128 C44 68, 176 68, 176 128" fill="none" stroke="#1E293B" stroke-width="11" stroke-linecap="round"/>
        <path d="M48 126 C48 73, 172 73, 172 126" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>

        <!-- Left Ear -->
        <g class="hr-ear-l">
          <path d="M84 82 C70 28, 74 10, 90 12 C104 14, 108 42, 102 82 Z" fill="#F5E9D6" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M87 74 C79 38, 82 22, 90 23 C97 24, 99 44, 96 74 Z" fill="#F4A9A8"/>
        </g>
        <!-- Right Ear -->
        <g class="hr-ear-r">
          <path d="M136 82 C150 28, 146 10, 130 12 C116 14, 112 42, 118 82 Z" fill="#F5E9D6" stroke="#1E293B" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M133 74 C141 38, 138 22, 130 23 C123 24, 121 44, 124 74 Z" fill="#F4A9A8"/>
        </g>

        <!-- Headphone Ear Cups -->
        <rect x="26" y="108" width="22" height="52" rx="11" fill="#334155" stroke="#1E293B" stroke-width="4"/>
        <rect x="30" y="116" width="8" height="36" rx="4" fill="#64748B" opacity="0.65"/>
        <rect x="172" y="108" width="22" height="52" rx="11" fill="#334155" stroke="#1E293B" stroke-width="4"/>
        <rect x="182" y="116" width="8" height="36" rx="4" fill="#64748B" opacity="0.65"/>

        <!-- Rabbit Face -->
        <ellipse cx="110" cy="136" rx="64" ry="56" fill="#F5E9D6" stroke="#1E293B" stroke-width="4.5"/>

        <!-- Cool Sunglasses -->
        <g class="hr-glasses">
          <path d="M52 114 L168 114" stroke="#0F172A" stroke-width="5" stroke-linecap="round"/>
          <path d="M56 112 L104 112 C106 135, 96 147, 79 147 C62 147, 54 134, 56 112 Z" fill="#111827" stroke="#0F172A" stroke-width="3.5"/>
          <path d="M116 112 L164 112 C166 134, 158 147, 141 147 C124 147, 114 135, 116 112 Z" fill="#111827" stroke="#0F172A" stroke-width="3.5"/>
          <!-- Lens sheen -->
          <path d="M64 118 L76 118 L66 139 L59 139 Z" fill="#FFFFFF" opacity="0.16"/>
          <path d="M124 118 L136 118 L126 139 L119 139 Z" fill="#FFFFFF" opacity="0.16"/>
        </g>

        <!-- Nose -->
        <path d="M103 151 Q110 147 117 151 Q110 159 103 151 Z" fill="#1E293B"/>

        <!-- Mouth: Open happy talking vs Chill smile -->
        ${isSpeaking ? `
          <g class="hr-mouth-talk">
            <path d="M110 156 L110 164" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M90 162 Q110 172 130 162 Q125 182 110 182 Q95 182 90 162 Z" fill="#1E293B"/>
            <ellipse cx="110" cy="176" rx="9" ry="5" fill="#F87171"/>
          </g>
        ` : `
          <g class="hr-mouth-idle">
            <path d="M110 156 L110 166" stroke="#1E293B" stroke-width="3.8" stroke-linecap="round"/>
            <path d="M93 164 Q101 175 110 166 Q119 175 127 164" fill="none" stroke="#1E293B" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        `}
      </svg>
    `;
  }

  function getCoachLessons(lang) {
    const bank = (typeof window !== 'undefined' && window.HALA_COACH_LESSONS) || { en: [], zh: [] };
    return bank[lang || getLang()] || bank.en || [];
  }

  function getCurrentCoachLesson() {
    const list = getCoachLessons();
    if (!list.length) return null;
    const found = list.find(l => l.id === hala.coachLessonId);
    if (found) return found;
    hala.coachLessonId = list[0].id;
    hala.coachStepIdx = 0;
    return list[0];
  }

  function getCurrentCoachStep() {
    const lesson = getCurrentCoachLesson();
    if (!lesson || !lesson.steps || !lesson.steps.length) return null;
    if (hala.coachStepIdx < 0 || hala.coachStepIdx >= lesson.steps.length) hala.coachStepIdx = 0;
    return lesson.steps[hala.coachStepIdx];
  }

  function getLang() {
    return (typeof ui !== 'undefined' && ui.aiLang === 'zh') ? 'zh' : 'en';
  }

  function getScenarios(lang) {
    return HALA_SCENARIOS[lang || getLang()] || HALA_SCENARIOS.en;
  }

  function getCurrentScenario() {
    const list = getScenarios();
    if (typeof ui !== 'undefined' && ui.aiScenarioId) {
      const found = list.find(s => s.id === ui.aiScenarioId);
      if (found) return found;
    }
    return list[0];
  }

  function formatDuration(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  // ==================== ANIMATED HALA RABBIT SVG ====================
  function renderHalaRabbitSvg(isZh, phase, emotion) {
    const isExcited = emotion === 'excited' || emotion === 'happy';
    const isThinking = phase === 'thinking' || emotion === 'thinking';
    const isListening = phase === 'listening';
    const bowColor = isZh ? '#f43f5e' : '#6366f1';
    const bowLight = isZh ? '#fda4af' : '#a5b4fc';
    const earInner = isZh ? '#fecdd3' : '#fbcfe8';

    const eyesMarkup = (isExcited && phase === 'idle') || emotion === 'excited'
      ? `
        <path d="M47 78 Q53 71 59 78" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M81 78 Q87 71 93 78" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      `
      : isThinking
      ? `
        <circle cx="53" cy="76" r="5.2" fill="#1e293b"/>
        <circle cx="55" cy="74" r="1.8" fill="#ffffff"/>
        <circle cx="87" cy="76" r="5.2" fill="#1e293b"/>
        <circle cx="89" cy="74" r="1.8" fill="#ffffff"/>
        <path d="M46 68 L58 66" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
        <path d="M82 66 L94 68" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      `
      : `
        <circle cx="53" cy="77" r="${isListening ? '6' : '5.4'}" fill="#1e293b"/>
        <circle cx="51" cy="75" r="2.1" fill="#ffffff"/>
        <circle cx="55.5" cy="79.5" r="1" fill="#ffffff" opacity="0.8"/>
        <circle cx="87" cy="77" r="${isListening ? '6' : '5.4'}" fill="#1e293b"/>
        <circle cx="85" cy="75" r="2.1" fill="#ffffff"/>
        <circle cx="89.5" cy="79.5" r="1" fill="#ffffff" opacity="0.8"/>
      `;

    const accessoryMarkup = isZh
      ? `
        <!-- Cute cherry blossom hairclip for Xiaomei Rabbit -->
        <g transform="translate(88 46)">
          <circle cx="0" cy="-6" r="4.5" fill="#fb7185"/>
          <circle cx="5.7" cy="-1.8" r="4.5" fill="#fb7185"/>
          <circle cx="3.5" cy="4.8" r="4.5" fill="#fb7185"/>
          <circle cx="-3.5" cy="4.8" r="4.5" fill="#fb7185"/>
          <circle cx="-5.7" cy="-1.8" r="4.5" fill="#fb7185"/>
          <circle cx="0" cy="0" r="3" fill="#fde047"/>
        </g>
      `
      : `
        <!-- Cute scholar glasses + bow for Hala Sarah -->
        <g opacity="0.9">
          <circle cx="53" cy="77" r="10.5" fill="none" stroke="#4f46e5" stroke-width="2.1"/>
          <circle cx="87" cy="77" r="10.5" fill="none" stroke="#4f46e5" stroke-width="2.1"/>
          <path d="M63.5 77 Q70 74.5 76.5 77" fill="none" stroke="#4f46e5" stroke-width="2"/>
        </g>
        <g transform="translate(46 47) rotate(-14)">
          <path d="M0 0 L-10 -6 L-8 6 Z" fill="${bowColor}"/>
          <path d="M0 0 L10 -6 L8 6 Z" fill="${bowColor}"/>
          <circle cx="0" cy="0" r="3.4" fill="${bowLight}"/>
        </g>
      `;

    return `
      <svg class="hala-rabbit-svg" viewBox="0 0 140 140" role="img" aria-label="${isZh ? 'Thỏ Tiểu Mỹ AI' : 'Thỏ Hala Sarah AI'}">
        <defs>
          <radialGradient id="halaFur_${isZh ? 'z' : 'e'}" cx="50%" cy="38%" r="60%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="100%" stop-color="#f8fafc"/>
          </radialGradient>
        </defs>
        <!-- Soft base shadow -->
        <ellipse cx="70" cy="129" rx="34" ry="7" fill="rgba(15,23,42,0.09)"/>
        <!-- Left Ear -->
        <g class="hala-ear-l">
          <ellipse cx="50" cy="31" rx="12" ry="27" transform="rotate(-9 50 31)" fill="url(#halaFur_${isZh ? 'z' : 'e'})" stroke="#e2e8f0" stroke-width="2"/>
          <ellipse cx="50" cy="33" rx="6.2" ry="18" transform="rotate(-9 50 33)" fill="${earInner}"/>
        </g>
        <!-- Right Ear -->
        <g class="hala-ear-r">
          <ellipse cx="90" cy="31" rx="12" ry="27" transform="rotate(9 90 31)" fill="url(#halaFur_${isZh ? 'z' : 'e'})" stroke="#e2e8f0" stroke-width="2"/>
          <ellipse cx="90" cy="33" rx="6.2" ry="18" transform="rotate(9 90 33)" fill="${earInner}"/>
        </g>
        <!-- Neck / Collar -->
        <path d="M46 112 Q70 127 94 112 L97 125 Q70 135 43 125 Z" fill="${bowColor}" opacity="0.92"/>
        <circle cx="70" cy="121" r="4" fill="#fef08a"/>
        <!-- Head -->
        <ellipse cx="70" cy="82" rx="41" ry="35" fill="url(#halaFur_${isZh ? 'z' : 'e'})" stroke="#e2e8f0" stroke-width="2.2"/>
        <!-- Soft Hair Tuft -->
        <path d="M62 49 Q70 42 76 49 Q70 53 62 49 Z" fill="#ffffff"/>
        <!-- Cheeks -->
        <ellipse cx="41" cy="89" rx="7.5" ry="4.5" fill="#fda4af" opacity="0.58"/>
        <ellipse cx="99" cy="89" rx="7.5" ry="4.5" fill="#fda4af" opacity="0.58"/>
        <!-- Eyes -->
        <g class="hala-eye-group">
          ${eyesMarkup}
        </g>
        <!-- Cute Nose -->
        <ellipse cx="70" cy="87" rx="4.2" ry="3" fill="#fb7185"/>
        <!-- Idle Mouth -->
        <g class="hala-mouth-idle">
          <path d="M63 93 Q66.5 98 70 93 Q73.5 98 77 93" fill="none" stroke="#475569" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <!-- Speaking Mouth (Lip-sync animated) -->
        <g class="hala-mouth-speaking">
          <ellipse cx="70" cy="96" rx="7" ry="6.2" fill="#e11d48"/>
          <ellipse cx="70" cy="99" rx="4.2" ry="2.4" fill="#fda4af"/>
        </g>
        ${accessoryMarkup}
        ${isThinking ? `<text x="112" y="54" font-size="16">💭</text>` : ''}
        ${emotion === 'excited' && phase !== 'thinking' ? `<text x="108" y="60" font-size="14">✨</text>` : ''}
      </svg>
    `;
  }

  // ==================== OFFLINE SMART HALA FEEDBACK & COACHING ====================
  function analyzeUserUtteranceOffline(clean, isZh, sc, speechConfidence) {
    const t = String(clean || '').trim();
    const lower = t.toLowerCase();
    let correction = '';
    let betterWay = '';
    let betterPinyin = '';
    let tip = '';
    let grammar = 88;
    let natural = 84;
    const clarity = typeof speechConfidence === 'number'
      ? Math.max(68, Math.min(99, Math.round(speechConfidence * 100)))
      : Math.max(76, Math.min(95, 80 + Math.min(14, t.split(/\s+/).length * 2)));

    if (!isZh) {
      // Common Vietnamese-English mistakes & Hala-style upgrades
      if (/\bi\s+(happy|sad|tired|hungry|busy|fine|good|ready|sorry|excited|great)\b/i.test(lower)) {
        const adj = lower.match(/\bi\s+(happy|sad|tired|hungry|busy|fine|good|ready|sorry|excited|great)\b/i)[1];
        correction = t.replace(new RegExp(`\\bI\\s+${adj}\\b`, 'i'), `I am ${adj}`);
        betterWay = `I'm feeling really ${adj} today!`;
        tip = `Trước tính từ "${adj}" nhớ thêm "am" (I'm ${adj}) để chuẩn ngữ pháp nhé!`;
        grammar = 72; natural = 78;
      } else if (/\bi\s+from\b/i.test(lower)) {
        correction = t.replace(/\bi\s+from\b/i, "I'm from");
        betterWay = "I'm from Vietnam.";
        tip = 'Nhớ thêm động từ to-be "am" → "I am from..." hoặc nói gọn "I\'m from...".';
        grammar = 74; natural = 80;
      } else if (/\bi\s+very\s+(like|love|enjoy)\b/i.test(lower)) {
        correction = t.replace(/\bi\s+very\s+(like|love|enjoy)\b/i, 'I really $1');
        betterWay = correction + '!';
        tip = 'Người bản xứ dùng "really like" hoặc "like ... very much" thay vì "very like".';
        grammar = 74; natural = 76;
      } else if (/\bgo\s+to\s+home\b/i.test(lower)) {
        correction = t.replace(/\bgo\s+to\s+home\b/i, 'go home');
        betterWay = "I'm going home now.";
        tip = 'Trước "home" không cần giới từ "to" → chỉ cần nói "go home" là chuẩn!';
        grammar = 75; natural = 82;
      } else if (/\bi\s+no\s+have\b/i.test(lower)) {
        correction = t.replace(/\bi\s+no\s+have\b/i, "I don't have");
        tip = 'Phủ định của "have" dùng "don\'t have" thay vì "no have" nhé!';
        grammar = 70; natural = 75;
      } else if (/\b(he|she)\s+(go|like|want|have)\b/i.test(lower)) {
        const m = lower.match(/\b(he|she)\s+(go|like|want|have)\b/i);
        const fixMap = { go: 'goes', like: 'likes', want: 'wants', have: 'has' };
        correction = t.replace(new RegExp(`\\b${m[1]}\\s+${m[2]}\\b`, 'i'), `${m[1]} ${fixMap[m[2]]}`);
        tip = `Với chủ ngữ "${m[1]}", động từ hiện tại đơn cần chia thành "${fixMap[m[2]]}".`;
        grammar = 74; natural = 82;
      } else if (/\bvery\s+hard\b/i.test(lower)) {
        betterWay = t.replace(/\bvery\s+hard\b/i, 'quite challenging');
        tip = 'Nâng cấp từ vựng kiểu Hala: thay "very hard" bằng "challenging" nghe tự nhiên và xịn hơn hẳn!';
        grammar = 92; natural = 84;
      } else if (/\bvery\s+good\b/i.test(lower)) {
        betterWay = t.replace(/\bvery\s+good\b/i, 'really great');
        tip = 'Mẹo nói tự nhiên: thay "very good" bằng "really great" hoặc "fantastic" nhé!';
        grammar = 92; natural = 85;
      } else if (/\bi\s+want\s+(a|an)?\s*(coffee|tea|latte|drink|cake|croissant)/i.test(lower) && sc && sc.id === 'cafe') {
        betterWay = t.replace(/\bi\s+want\b/i, "Could I have") + (/\bplease\b/i.test(lower) ? '' : ', please?');
        tip = 'Ở quán cà phê, dùng "Could I have... please?" hoặc "I\'d like..." nghe lịch sự và bản xứ hơn "I want"!';
        grammar = 90; natural = 80;
      } else if (/\bthank\b/i.test(lower) && !/\b(thank you|thanks)\b/i.test(lower)) {
        correction = t.replace(/\bthank\b/i, 'Thank you');
        tip = 'Nói trọn cụm "Thank you" hoặc "Thanks!" thay vì chỉ nói "Thank" nhé.';
        grammar = 78; natural = 78;
      } else if (t.split(/\s+/).length <= 2 && !/^(yes|no|thanks|hello|hi|bye)/i.test(lower)) {
        betterWay = sc && sc.id === 'cafe' ? `Could I have ${t}, please?` : `I'd say ${t}, and I really enjoy it!`;
        tip = 'Bạn trả lời đúng ý rồi! Thử kéo dài thành câu trọn vẹn để tăng điểm Độ trôi chảy nhé.';
        grammar = 86; natural = 80;
      } else {
        grammar = 93; natural = 91;
        tip = 'Câu nói rất rõ ràng và tự nhiên! Giữ vững nhịp này nhé ✨';
      }
    } else {
      // Chinese beginner mistakes & Hala upgrades
      if (/不有/.test(t)) {
        correction = t.replace(/不有/g, '没有');
        betterWay = correction;
        betterPinyin = 'méiyǒu';
        tip = 'Phủ định của 有 (có) luôn là 没有 (méiyǒu), không nói 不有 nhé!';
        grammar = 72; natural = 78;
      } else if (/喜欢很/.test(t)) {
        correction = t.replace(/喜欢很/g, '很喜欢');
        betterWay = correction;
        betterPinyin = 'hěn xǐhuan';
        tip = 'Trong tiếng Trung, 很 (rất) luôn đứng TRƯỚC động từ tâm lý → 很喜欢!';
        grammar = 74; natural = 78;
      } else if (/一(奶茶|咖啡|茶)/.test(t)) {
        correction = t.replace(/一(奶茶|咖啡|茶)/g, '一杯$1');
        betterWay = `请给我${correction}。`;
        betterPinyin = 'Qǐng gěi wǒ yì bēi...';
        tip = 'Đừng quên lượng từ 杯 (bēi — ly/cốc) giữa số từ và đồ uống nhé!';
        grammar = 76; natural = 80;
      } else if (/哪里去/.test(t)) {
        correction = t.replace(/哪里去/g, '去哪里');
        betterPinyin = 'qù nǎlǐ';
        tip = 'Trật tự chuẩn là Động từ + Địa điểm: 去哪里 (đi đâu).';
        grammar = 75; natural = 80;
      } else if (sc && sc.id === 'zh-food' && /我要/.test(t) && !/请|谢谢/.test(t)) {
        betterWay = `${t.replace(/[。！!.]$/, '')}，谢谢！`;
        betterPinyin = '..., xièxie!';
        tip = 'Đúng ngữ pháp rồi! Thêm "请" (làm ơn) hoặc "谢谢" (cảm ơn) ở cuối sẽ nghe cực kỳ lịch sự.';
        grammar = 92; natural = 86;
      } else if (/^[a-zA-Z\s,.'!?]+$/.test(t) && t.length > 2) {
        tip = 'Bạn đang dùng Pinyin — rất tốt cho người mới! Bấm Micro để luyện phát âm 4 thanh điệu cùng Thỏ Tiểu Mỹ nhé.';
        grammar = 85; natural = 84;
      } else {
        grammar = 93; natural = 90;
        tip = 'Phát âm và cách diễn đạt tiếng Trung rất tự nhiên! Quá giỏi luôn ✨';
      }
    }

    return {
      correction,
      betterWay,
      betterPinyin,
      tip,
      scores: { grammar, natural, clarity }
    };
  }

  function detectMissionsLocal(text, sc) {
    if (!sc || !Array.isArray(sc.missions)) return [];
    const hit = [];
    sc.missions.forEach((m, idx) => {
      if (m.kw && m.kw.test(text)) hit.push(idx);
    });
    return hit;
  }

  function checkVietnameseHelpQuery(clean, isZh) {
    const q = String(clean || '').toLowerCase();
    if (!/(làm sao|nói thế nào|nói sao|cách nói|dịch giúp|tiếng anh là gì|tiếng trung là gì)/i.test(q)) return null;
    if (isZh) {
      if (/ít đá|ít đường/.test(q)) {
        return {
          text: '你可以说：“少冰，少糖，谢谢！” 现在你跟着我念一遍吧！',
          pinyin: 'Nǐ kěyǐ shuō: "Shǎo bīng, shǎo táng, xièxie!" Xiànzài nǐ gēnzhe wǒ niàn yíbiàn ba!',
          vi: 'Bạn có thể nói: "少冰，少糖，谢谢！" (Ít đá, ít đường, cảm ơn!). Bây giờ bạn đọc theo cô 1 lần nhé!',
          emotion: 'encouraging',
          keyPhrase: { text: '少冰，少糖', pinyin: 'shǎo bīng, shǎo táng', vi: 'ít đá, ít đường' },
          suggestions: [
            { zh: '少冰，少糖，谢谢！', pinyin: 'Shǎo bīng, shǎo táng, xièxie!', vi: 'Ít đá, ít đường, cảm ơn!' },
            { zh: '我要一杯珍珠奶茶，少糖。', pinyin: 'Wǒ yào yì bēi zhēnzhū nǎichá, shǎo táng.', vi: 'Cho mình 1 ly trà sữa trân châu, ít đường.' }
          ]
        };
      }
      return {
        text: '没关系！学中文时卡壳很正常。你可以先说：“我想说……” 然后试着用简单的词表达哦！',
        pinyin: 'Méi guānxi! Xué Zhōngwén shí kǎké hěn zhèngcháng. Nǐ kěyǐ xiān shuō: "Wǒ xiǎng shuō..." ránhòu shìzhe yòng jiǎndān de cí biǎodá o!',
        vi: 'Không sao đâu! Bí từ khi mới học tiếng Trung là chuyện bình thường. Bạn có thể mở đầu bằng "我想说..." rồi diễn đạt bằng từ đơn giản nhé!',
        emotion: 'encouraging',
        suggestions: [
          { zh: '谢谢老师，我明白了！', pinyin: 'Xièxie lǎoshī, wǒ míngbai le!', vi: 'Cảm ơn cô, em hiểu rồi!' },
          { zh: '请再说慢一点。', pinyin: 'Qǐng zài shuō màn yìdiǎn.', vi: 'Xin cô nói chậm lại một chút.' }
        ]
      };
    }
    if (/du lịch/.test(q)) {
      return {
        en: 'You can say: "I\'d love to travel more this year!" Try saying that out loud to me!',
        vi: 'Bạn có thể nói: "I\'d love to travel more this year!" (Mình rất muốn đi du lịch nhiều hơn năm nay!). Thử nói to câu đó cho mình nghe nhé!',
        emotion: 'encouraging',
        keyPhrase: { text: "I'd love to travel more", vi: 'Tôi rất muốn đi du lịch nhiều hơn' },
        suggestions: [
          { text: "I'd love to travel more this year!", vi: 'Năm nay mình rất muốn đi du lịch nhiều hơn!' },
          { text: "I want to visit Japan next summer.", vi: 'Hè tới mình muốn đi thăm Nhật Bản.' }
        ]
      };
    }
    return {
      en: 'No worries at all! When you get stuck, you can say "How do you say that in English?" Let\'s keep going together!',
      vi: 'Không sao hết! Khi bí từ bạn có thể nói "How do you say that in English?" (Câu đó tiếng Anh nói sao nhỉ?). Mình tiếp tục nhé!',
      emotion: 'encouraging',
      keyPhrase: { text: 'How do you say that in English?', vi: 'Câu đó tiếng Anh nói như thế nào?' },
      suggestions: [
        { text: 'Got it, thank you Sarah!', vi: 'Mình hiểu rồi, cảm ơn Sarah!' },
        { text: 'Could you speak a bit slower, please?', vi: 'Bạn nói chậm hơn một chút được không?' }
      ]
    };
  }

  // ==================== VOICE PLAYBACK & HANDS-FREE LOOP ====================
  function clearAutoListen() {
    if (hala.autoListenTimer) {
      clearTimeout(hala.autoListenTimer);
      hala.autoListenTimer = null;
    }
  }

  function stopTutorMedia(stopMicToo = true, clearOverlays = false) {
    clearAutoListen();
    if (typeof stopAllSpeech === 'function') stopAllSpeech();
    if (stopMicToo && typeof ui !== 'undefined' && ui.activeRecognition) {
      try { ui.activeRecognition.abort(); } catch (e) {}
      ui.activeRecognition = null;
      ui.isListening = false;
      ui.speechListening = false;
    }
    hala.phase = 'idle';
    hala.liveInterim = '';
    if (clearOverlays) {
      hala.focusOverlay = false;
      hala.showReport = false;
      const p = document.getElementById('hala-portal');
      if (p) p.innerHTML = '';
    }
  }

  function updateLiveRibbonDom() {
    const boxes = document.querySelectorAll('.hala-speech-ribbon-text');
    const tags = document.querySelectorAll('.hala-speech-ribbon-tag');
    const isZh = getLang() === 'zh';
    boxes.forEach(b => { b.textContent = hala.liveSpeechText || ''; });
    tags.forEach(t => {
      if (hala.liveSpeechLang === 'vi') {
        t.className = 'hala-speech-ribbon-tag hala-speech-tag is-vi';
        t.textContent = '🇻🇳 Cô Thỏ đang nói tiếng Việt';
      } else {
        t.className = 'hala-speech-ribbon-tag hala-speech-tag is-target';
        t.textContent = isZh ? '🇨🇳 Mẫu tiếng Trung' : '🇬🇧 Mẫu tiếng Anh';
      }
    });
  }

  function speakHalaSequence(segments, triggerAutoListen) {
    const cleanSegs = (Array.isArray(segments) ? segments : []).filter(s => s && String(s.text || '').trim()).map(s => ({ ...s, halaVoice: true }));
    if (!cleanSegs.length) {
      hala.phase = 'idle';
      renderHalaTutor();
      return;
    }
    clearAutoListen();
    if (typeof stopAllSpeech === 'function') stopAllSpeech();
    hala.phase = 'speaking';
    hala.liveSpeechText = cleanSegs[0].text;
    hala.liveSpeechLang = cleanSegs[0].lang || 'vi';
    renderHalaTutor();

    const onDone = () => {
      if (hala.phase === 'speaking') hala.phase = 'idle';
      renderHalaTutor();
      if (triggerAutoListen && hala.handsFree && typeof state !== 'undefined' && state.mainNav === 'tutor' && !hala.showReport) {
        clearAutoListen();
        hala.autoListenTimer = setTimeout(() => {
          if (hala.handsFree && hala.phase === 'idle' && state.mainNav === 'tutor' && !hala.showReport) {
            startHalaMic(false);
          }
        }, 520);
      }
    };

    if (typeof speakBilingualSequence === 'function') {
      speakBilingualSequence(cleanSegs, (seg) => {
        hala.liveSpeechText = seg.text;
        hala.liveSpeechLang = seg.lang || 'vi';
        updateLiveRibbonDom();
      }, onDone);
    } else {
      const first = cleanSegs[0];
      speakHalaLine(first.text, first.lang === 'zh', first.rate || hala.rate, triggerAutoListen);
    }
  }

  function speakHalaLine(text, isZh, customRate, triggerAutoListen) {
    const clean = String(text || '').trim();
    if (!clean) {
      hala.phase = 'idle';
      renderHalaTutor();
      return;
    }
    speakHalaSequence([{ lang: isZh ? 'zh' : 'en', text: clean, rate: typeof customRate === 'number' ? customRate : hala.rate }], triggerAutoListen);
  }

  // ==================== COACH MODE: GUIDED SPEAKING & WORD-BY-WORD ANALYSIS ====================
  function expandEnContractions(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\bi'm\b/g, 'i am')
      .replace(/\bi'd\b/g, 'i would')
      .replace(/\bi'll\b/g, 'i will')
      .replace(/\bit's\b/g, 'it is')
      .replace(/\bthat's\b/g, 'that is')
      .replace(/\bwhat's\b/g, 'what is')
      .replace(/\bdon't\b/g, 'do not')
      .replace(/\bcan't\b/g, 'cannot')
      .replace(/\byou're\b/g, 'you are')
      .replace(/\bwe're\b/g, 'we are')
      .replace(/\b3\b/g, 'three')
      .replace(/\b4\b/g, 'four')
      .replace(/\b5\b/g, 'five')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function playCoachStepIntro(autoListen) {
    const step = getCurrentCoachStep();
    if (!step) return;
    const isZh = getLang() === 'zh';
    hala.emotion = 'happy';
    if (!hala.viVoiceCoach) {
      speakHalaLine(step.target, isZh, hala.rate, autoListen);
      return;
    }
    const segs = [
      { lang: 'vi', text: step.introVi, rate: 1.05, pauseMs: 180 },
      { lang: isZh ? 'zh' : 'en', text: step.target, rate: hala.rate, pauseMs: 260 },
      { lang: 'vi', text: step.afterModelVi, rate: 1.05, pauseMs: 100 }
    ];
    speakHalaSequence(segs, autoListen);
  }

  function evaluateCoachAttempt(spoken, speechConfidence) {
    const lesson = getCurrentCoachLesson();
    const step = getCurrentCoachStep();
    if (!lesson || !step) return;
    const isZh = getLang() === 'zh';
    const clean = String(spoken || '').trim();
    if (!clean) return;

    // 1. Check specific Vietnamese-learner trap mistakes first
    let mistakeHit = null;
    if (Array.isArray(step.commonMistakes)) {
      mistakeHit = step.commonMistakes.find(cm => cm.pattern && cm.pattern.test(clean)) || null;
    }

    // 2. Word-by-word / char-by-char comparison
    const tokens = [];
    let scoreSum = 0;

    if (!isZh) {
      const spokenWords = expandEnContractions(clean).split(' ').filter(Boolean);
      const rawTokens = step.target.split(/\s+/).filter(Boolean);
      rawTokens.forEach(raw => {
        const cleaned = raw.replace(/[^a-zA-Z0-9'’-]/g, '');
        const expExpanded = expandEnContractions(cleaned).split(' ').filter(Boolean);
        let status = 'miss';
        if (expExpanded.length && expExpanded.every(w => spokenWords.includes(w))) {
          status = 'ok';
          scoreSum += 1;
        } else {
          const core = expExpanded[expExpanded.length - 1] || cleaned.toLowerCase();
          // Check near match (e.g., missing ending -s/-ed/-t like ice vs iced, look vs looks, thank vs thanks)
          const nearHit = spokenWords.some(sw => {
            if (!core || core.length < 3) return false;
            if (core.startsWith(sw) && core.length - sw.length <= 2 && sw.length >= 3) return true;
            if (sw.startsWith(core) && sw.length - core.length <= 2) return true;
            if (core.length >= 4 && levenshtein(core, sw) <= 1) return true;
            return false;
          });
          if (nearHit) {
            status = 'near';
            scoreSum += 0.55;
          }
        }
        tokens.push({ display: raw, clean: cleaned.toLowerCase(), status });
      });
    } else {
      const targetChars = step.target.split('');
      const spokenHanzi = clean.replace(/[^\u4e00-\u9fff]/g, '');
      let hanziCount = 0;
      targetChars.forEach(ch => {
        if (!/[\u4e00-\u9fff]/.test(ch)) {
          tokens.push({ display: ch, clean: ch, status: 'punct' });
          return;
        }
        hanziCount += 1;
        const ok = spokenHanzi.includes(ch);
        if (ok) scoreSum += 1;
        tokens.push({ display: ch, clean: ch, status: ok ? 'ok' : 'miss' });
      });
      if (hanziCount === 0) scoreSum = 1;
    }

    const activeTokens = tokens.filter(t => t.status !== 'punct');
    const rawPct = activeTokens.length ? Math.round((scoreSum / activeTokens.length) * 100) : 0;
    const pct = mistakeHit ? Math.min(rawPct, 74) : rawPct;
    const passed = pct >= 85 && !mistakeHit;

    // 3. Build warm, natural Vietnamese + Target bilingual voice coaching!
    const nearTokens = activeTokens.filter(t => t.status === 'near');
    const missTokens = activeTokens.filter(t => t.status === 'miss');
    const okCount = activeTokens.filter(t => t.status === 'ok').length;
    const segments = [];
    let feedbackVi = '';

    const findFocusTip = (wordClean) => {
      if (!Array.isArray(step.focusWords)) return '';
      const f = step.focusWords.find(fw => {
        const k = String(fw.word || '').toLowerCase();
        return k && (wordClean === k || wordClean.includes(k) || k.includes(wordClean));
      });
      return f ? f.tipVi : '';
    };

    if (passed) {
      hala.emotion = 'excited';
      feedbackVi = `${step.praiseVi} Bạn đạt ${pct}% độ chuẩn xác!`;
      segments.push({ lang: 'vi', text: `Xuất sắc luôn! Bạn đạt ${pct} phần trăm. ${step.praiseVi}`, rate: 1.06, pauseMs: 180 });
      const stepKey = `${lesson.id}:${hala.coachStepIdx}`;
      if (!hala.coachPassedSteps[stepKey]) {
        hala.coachPassedSteps[stepKey] = true;
        if (typeof addXp === 'function') addXp(15, `Nói chuẩn bước ${hala.coachStepIdx + 1} (${pct}%) (+15 XP)`);
        if (window.NT_ENGAGE && window.NT_ENGAGE.recordEvent) window.NT_ENGAGE.recordEvent('quiz_correct', { lang: isZh ? 'zh' : 'en' });
        if (window.NT_ENGAGE && window.NT_ENGAGE.playCorrectSfx) window.NT_ENGAGE.playCorrectSfx(hala.coachStepIdx + 2);
        if (typeof confetti === 'function') try { confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } }); } catch (_) {}
      }
      if (hala.coachStepIdx + 1 < lesson.steps.length) {
        segments.push({ lang: 'vi', text: 'Bạn bấm nút Bước tiếp theo để mình học câu mới nha!', rate: 1.05 });
      } else {
        segments.push({ lang: 'vi', text: 'Chúc mừng bạn đã hoàn thành trọn vẹn bài dạy nói này rồi đó!', rate: 1.05 });
      }
    } else if (mistakeHit) {
      hala.emotion = 'encouraging';
      feedbackVi = `${mistakeHit.voiceVi} Câu chuẩn là: “${step.target}”.`;
      segments.push({ lang: 'vi', text: mistakeHit.voiceVi, rate: 1.05, pauseMs: 180 });
      segments.push({ lang: 'vi', text: 'Mình đọc chuẩn câu này là:', rate: 1.05, pauseMs: 120 });
      segments.push({ lang: isZh ? 'zh' : 'en', text: step.target, rate: 0.88, pauseMs: 220 });
      segments.push({ lang: 'vi', text: 'Bạn bấm Micro thử đọc lại một lần nữa cùng cô nha!', rate: 1.05 });
    } else if (nearTokens.length > 0) {
      hala.emotion = 'encouraging';
      const picks = nearTokens.slice(0, 2);
      const pickNames = picks.map(p => p.display.replace(/[.,!?]/g, '')).join(', ');
      const extraTip = findFocusTip(picks[0].clean);
      feedbackVi = `Gần chuẩn rồi (${pct}%)! Bạn đọc hơi bị thiếu âm đuôi ở chữ: ${pickNames}.${extraTip ? ' Mẹo: ' + extraTip : ' Nhớ bật rõ âm cuối rồi đọc lại nhé!'}`;
      segments.push({ lang: 'vi', text: `Ồ gần chuẩn rồi đó, bạn đạt ${pct} phần trăm! Cô nghe bạn hơi bị thiếu mất âm đuôi ở chữ`, rate: 1.05, pauseMs: 100 });
      picks.forEach(p => {
        segments.push({ lang: isZh ? 'zh' : 'en', text: p.display.replace(/[.,!?]/g, ''), rate: 0.78, pauseMs: 160 });
      });
      if (extraTip) segments.push({ lang: 'vi', text: extraTip, rate: 1.05, pauseMs: 150 });
      segments.push({ lang: 'vi', text: 'Nghe cô đọc lại chậm một nhịp rồi bạn thử nói lại nha:', rate: 1.05, pauseMs: 120 });
      segments.push({ lang: isZh ? 'zh' : 'en', text: step.target, rate: 0.86, pauseMs: 120 });
    } else {
      hala.emotion = 'encouraging';
      // Prefer meaningful words (longer or in focusWords) to point out
      const sortedMiss = [...missTokens].sort((a, b) => {
        const fa = findFocusTip(a.clean) ? 1 : 0;
        const fb = findFocusTip(b.clean) ? 1 : 0;
        if (fb !== fa) return fb - fa;
        return b.clean.length - a.clean.length;
      });
      const picks = sortedMiss.slice(0, 2);
      const pickNames = picks.map(p => p.display.replace(/[.,!?。！？，]/g, '')).join(' · ');
      const extraTip = picks.length ? findFocusTip(picks[0].clean) : '';
      const opener = okCount > 0
        ? `Khá tốt rồi (${pct}%), cô nghe rõ ${okCount}/${activeTokens.length} từ bạn đọc!`
        : `Chưa khớp lắm (${pct}%), không sao hết mình tập chậm lại cùng cô nhé!`;
      feedbackVi = `${opener} Bị lướt hoặc chưa rõ chữ: ${pickNames}.${extraTip ? ' Gợi ý: ' + extraTip : ''}`;

      segments.push({ lang: 'vi', text: okCount > 0 ? `Khá tốt rồi, bạn đạt ${pct} phần trăm! Nhưng cô nghe bị lướt hoặc chưa rõ chữ` : 'Không sao hết, mình cứ chậm rãi từng từ nha! Bạn chú ý chữ', rate: 1.05, pauseMs: 100 });
      picks.forEach(p => {
        segments.push({ lang: isZh ? 'zh' : 'en', text: p.display.replace(/[.,!?。！？，]/g, ''), rate: 0.76, pauseMs: 160 });
      });
      if (extraTip) {
        segments.push({ lang: 'vi', text: extraTip, rate: 1.05, pauseMs: 150 });
      }
      segments.push({ lang: 'vi', text: 'Nghe cô đọc mẫu lại cả câu rồi bạn bấm Micro sửa lại nha:', rate: 1.05, pauseMs: 120 });
      segments.push({ lang: isZh ? 'zh' : 'en', text: step.target, rate: 0.86, pauseMs: 100 });
    }

    hala.coachAttempt = {
      spoken: clean,
      pct,
      tokens,
      feedbackVi,
      segments,
      passed,
      mistakeMsg: mistakeHit ? mistakeHit.voiceVi : ''
    };
    hala.coachInput = '';
    hala.phase = 'idle';
    renderHalaTutor();

    if (ui.aiAutoSpeak) {
      if (hala.viVoiceCoach) {
        speakHalaSequence(segments, !passed);
      } else {
        speakHalaLine(step.target, isZh, 0.88, !passed);
      }
    }
  }

  // ==================== MIC CAPTURE WITH LIVE TRANSCRIPT & CONFIDENCE ====================
  function startHalaMic(isRetryMode) {
    const Ctor = typeof getSpeechRecognitionCtor === 'function' ? getSpeechRecognitionCtor() : (window.SpeechRecognition || window.webkitSpeechRecognition || null);
    if (!Ctor) {
      if (typeof showToast === 'function') showToast('Trình duyệt chưa hỗ trợ Micro (hãy dùng Chrome, Edge hoặc Safari mới).');
      return;
    }

    // If currently listening, stop & deliver
    if (hala.phase === 'listening' && typeof ui !== 'undefined' && ui.activeRecognition) {
      try { ui.activeRecognition.stop(); } catch (e) {}
      return;
    }

    // Barge-in: stop AI speaking immediately so user can talk!
    stopTutorMedia(false);

    const isZh = getLang() === 'zh';
    const defaultEn = (typeof state !== 'undefined' && state.settings && state.settings.accent === 'uk') ? 'en-GB' : 'en-US';
    const defaultZh = (typeof state !== 'undefined' && state.settings && state.settings.zhAccent === 'tw') ? 'zh-TW' : 'zh-CN';

    try {
      const rec = new Ctor();
      rec.lang = isZh ? defaultZh : defaultEn;
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 1;

      ui.isListening = true;
      ui.speechListening = true;
      ui.activeRecognition = rec;
      hala.phase = 'listening';
      hala.liveInterim = '';
      renderHalaTutor();

      let latestText = '';
      let bestConf = null;
      let delivered = false;
      let silenceTimer = null;

      const clearSilenceTimer = () => {
        if (silenceTimer) { clearTimeout(silenceTimer); silenceTimer = null; }
      };

      const finish = (spoken, conf) => {
        if (delivered) return;
        delivered = true;
        clearSilenceTimer();
        ui.isListening = false;
        ui.speechListening = false;
        ui.activeRecognition = null;
        hala.liveInterim = '';

        const clean = String(spoken || '').trim();
        if (!clean) {
          hala.phase = 'idle';
          if (hala.handsFree && !isRetryMode && typeof state !== 'undefined' && state.mainNav === 'tutor' && !hala.showReport) {
            hala.noSpeechStreak += 1;
            if (hala.noSpeechStreak < 6) {
              renderHalaTutor();
              clearAutoListen();
              hala.autoListenTimer = setTimeout(() => {
                if (hala.handsFree && hala.phase === 'idle' && state.mainNav === 'tutor' && !hala.showReport) {
                  startHalaMic(false);
                }
              }, 350);
              return;
            } else {
              hala.handsFree = false;
              if (typeof showToast === 'function') showToast('Đã tạm dừng cuộc gọi vì không nghe thấy giọng nói. Bấm "Gọi nói trực tiếp" để nói tiếp nhé!');
            }
          }
          if (isRetryMode) hala.retryTarget = null;
          renderHalaTutor();
          return;
        }

        hala.noSpeechStreak = 0;
        if (isRetryMode && hala.retryTarget) {
          evaluateRetry(clean, isZh);
        } else if (hala.mode === 'coach') {
          evaluateCoachAttempt(clean, conf);
        } else {
          sendHalaMessage(clean, conf);
        }
      };

      rec.onresult = (ev) => {
        let full = '';
        let hasFinal = false;
        for (let i = 0; i < ev.results.length; i++) {
          const seg = ev.results[i];
          if (seg && seg[0] && seg[0].transcript) {
            full += seg[0].transcript;
            if (typeof seg[0].confidence === 'number' && seg[0].confidence > 0) bestConf = seg[0].confidence;
            if (seg.isFinal) hasFinal = true;
          }
        }
        latestText = full.trim();
        hala.liveInterim = latestText;
        const liveEl = document.getElementById('hala-live-interim');
        if (liveEl) liveEl.textContent = latestText ? `“${latestText}”` : (isZh ? 'Đang nghe tiếng Trung...' : 'Đang nghe tiếng Anh...');
        if (hasFinal && latestText) {
          finish(latestText, bestConf);
        } else if (latestText) {
          clearSilenceTimer();
          silenceTimer = setTimeout(() => {
            if (!delivered && latestText) {
              try { rec.stop(); } catch (e) {}
              finish(latestText, bestConf);
            }
          }, 1400);
        }
      };

      rec.onerror = (ev) => {
        const code = ev && ev.error ? ev.error : '';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          hala.handsFree = false;
          if (typeof showToast === 'function') showToast('Chưa cấp quyền Micro. Hãy bấm biểu tượng ổ khóa trên thanh địa chỉ → Cho phép Micro.');
        } else if (code === 'audio-capture') {
          hala.handsFree = false;
          if (typeof showToast === 'function') showToast('Không tìm thấy Micro trên thiết bị của bạn.');
        } else if (code === 'no-speech' && !hala.handsFree) {
          if (typeof showToast === 'function') showToast('Chưa nghe thấy giọng nói. Hãy bấm Micro và nói gần hơn nhé!');
        }
        finish(latestText, bestConf);
      };

      rec.onend = () => {
        finish(latestText, bestConf);
      };

      rec.start();
    } catch (e) {
      hala.phase = 'idle';
      ui.isListening = false;
      ui.speechListening = false;
      ui.activeRecognition = null;
      if (typeof showToast === 'function') showToast('Không thể khởi động Micro lúc này.');
      renderHalaTutor();
    }
  }

  function evaluateRetry(spoken, isZh) {
    const target = hala.retryTarget;
    hala.retryTarget = null;
    hala.phase = 'idle';
    if (!target) { renderHalaTutor(); return; }

    let pct = 0;
    if (isZh) {
      const expChars = String(target.text || '').replace(/[^\u4e00-\u9fff]/g, '').split('');
      const spkChars = String(spoken || '').replace(/[^\u4e00-\u9fff]/g, '');
      if (expChars.length) {
        let ok = 0;
        expChars.forEach(ch => { if (spkChars.includes(ch)) ok += 1; });
        pct = Math.round((ok / expChars.length) * 100);
      } else {
        pct = 85;
      }
    } else if (typeof scorePronunciation === 'function') {
      pct = scorePronunciation(target.text, spoken).pct;
    } else {
      pct = 80;
    }

    hala.retryResult = { msgIdx: target.msgIdx, pct, spoken };
    if (pct >= 75) {
      hala.emotion = 'excited';
      if (typeof addXp === 'function') addXp(5, `Nói lại chuẩn xác ${pct}% (+5 XP)`);
      if (window.NT_ENGAGE && window.NT_ENGAGE.playCorrectSfx) window.NT_ENGAGE.playCorrectSfx(2);
      if (typeof showToast === 'function') showToast(`🎉 Quá chuẩn! Khớp ${pct}% (+5 XP)`);
    } else {
      hala.emotion = 'encouraging';
      if (typeof showToast === 'function') showToast(`Khớp ${pct}% — bạn nghe mẫu rồi thử lại lần nữa nhé!`);
    }
    renderHalaTutor();
  }

  // ==================== INIT & SEND MESSAGE FLOW ====================
  function initHalaScenario(scenarioId, autoSpeak) {
    stopTutorMedia(true);
    const isZh = getLang() === 'zh';
    const list = getScenarios(isZh ? 'zh' : 'en');
    const sc = list.find(s => s.id === scenarioId) || list[0];
    ui.aiScenarioId = sc.id;
    ui.aiTurnIdx = 0;
    ui.aiLoading = false;
    ui.aiInput = '';
    hala.completedMissions = [];
    hala.callStartedAt = Date.now();
    hala.callRewarded = false;
    hala.showReport = false;
    hala.emotion = 'happy';
    hala.revealedIds = {};
    hala.retryTarget = null;
    hala.retryResult = null;
    hala.keyPhrases = [];
    hala.noSpeechStreak = 0;

    if (isZh) {
      ui.aiMessages = [{
        id: 'm0',
        role: 'ai',
        text: sc.greeting,
        pinyin: sc.greetingPinyin,
        vi: sc.greetingVi,
        suggestions: sc.suggestions
      }];
    } else {
      ui.aiMessages = [{
        id: 'm0',
        role: 'ai',
        en: sc.greeting,
        vi: sc.greetingVi,
        suggestions: sc.suggestions
      }];
    }

    renderHalaTutor();
    if (autoSpeak && ui.aiAutoSpeak) {
      speakHalaLine(sc.greeting, isZh, hala.rate, true);
    }
  }

  function applyCompletedMissions(indices, sc) {
    if (!Array.isArray(indices) || !sc || !Array.isArray(sc.missions)) return;
    let newlyAdded = 0;
    indices.forEach(i => {
      const idx = Number(i);
      if (idx >= 0 && idx < sc.missions.length && !hala.completedMissions.includes(idx)) {
        hala.completedMissions.push(idx);
        newlyAdded += 1;
      }
    });
    if (newlyAdded > 0) {
      if (window.NT_ENGAGE && window.NT_ENGAGE.playCorrectSfx) window.NT_ENGAGE.playCorrectSfx(hala.completedMissions.length);
      if (hala.completedMissions.length === sc.missions.length) {
        hala.emotion = 'excited';
        if (typeof showToast === 'function') showToast('🏆 Hoàn thành 3/3 nhiệm vụ cuộc gọi! Bấm "Chấm điểm" để xem bảng tổng kết nhé!');
        if (typeof confetti === 'function') {
          try { confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } }); } catch (_) {}
        }
      }
    }
  }

  function addGoldenPhrase(kp) {
    if (!kp || !kp.text) return;
    const norm = String(kp.text).trim().toLowerCase();
    if (!norm || hala.keyPhrases.some(x => String(x.text).trim().toLowerCase() === norm)) return;
    hala.keyPhrases.push({
      text: String(kp.text).trim(),
      pinyin: kp.pinyin ? String(kp.pinyin).trim() : '',
      vi: kp.vi ? String(kp.vi).trim() : ''
    });
  }

  function normalizeSuggestions(arr, isZh) {
    if (!Array.isArray(arr)) return [];
    return arr.slice(0, 3).map(item => {
      if (typeof item === 'string') return isZh ? { zh: item, pinyin: '', vi: '' } : { text: item, vi: '' };
      if (isZh) return { zh: item.zh || item.text || '', pinyin: item.pinyin || '', vi: item.vi || '' };
      return { text: item.text || item.en || '', vi: item.vi || '' };
    }).filter(x => (isZh ? x.zh : x.text));
  }

  async function sendHalaMessage(text, speechConfidence) {
    const clean = String(text || '').trim();
    if (!clean || ui.aiLoading) return;

    stopTutorMedia(true);
    const isZh = getLang() === 'zh';
    const sc = getCurrentScenario();

    // Auto-switch EN -> ZH if user asks for Chinese
    if (!isZh && /tiếng trung|hoc trung|tieng trung|ni hao|nihao|[\u4e00-\u9fff]/i.test(clean)) {
      ui.aiLang = 'zh';
      initHalaScenario(HALA_SCENARIOS.zh[0].id, true);
      if (typeof showToast === 'function') showToast('Đã chuyển sang Thỏ Tiểu Mỹ (Tiếng Trung) cho bạn rồi nhé!');
      return;
    }

    const offlineEval = analyzeUserUtteranceOffline(clean, isZh, sc, speechConfidence);
    const userMsgIdx = ui.aiMessages.length;
    ui.aiMessages.push({
      id: 'u_' + Date.now(),
      role: 'user',
      en: clean,
      text: clean,
      correction: offlineEval.correction,
      betterWay: offlineEval.betterWay,
      betterPinyin: offlineEval.betterPinyin,
      tip: offlineEval.tip,
      scores: offlineEval.scores
    });

    applyCompletedMissions(detectMissionsLocal(clean, sc), sc);
    if (offlineEval.betterWay) {
      addGoldenPhrase({ text: offlineEval.betterWay, pinyin: offlineEval.betterPinyin, vi: 'Cách nói tự nhiên hơn' });
    }

    ui.aiInput = '';
    ui.aiLoading = true;
    hala.phase = 'thinking';
    hala.emotion = 'thinking';
    renderHalaTutor();

    const finishWithReply = (replyObj, xpLabel) => {
      // If AI provided richer feedback/scores for the user's message, upgrade it
      const uMsg = ui.aiMessages[userMsgIdx];
      if (uMsg) {
        if (replyObj.correction !== undefined && replyObj.correction !== null) uMsg.correction = String(replyObj.correction || '');
        if (replyObj.betterWay !== undefined && replyObj.betterWay !== null) uMsg.betterWay = String(replyObj.betterWay || '');
        if (replyObj.betterPinyin) uMsg.betterPinyin = String(replyObj.betterPinyin);
        if (replyObj.tip) uMsg.tip = String(replyObj.tip);
        if (replyObj.scores && typeof replyObj.scores === 'object') {
          uMsg.scores = {
            grammar: Math.max(55, Math.min(100, Number(replyObj.scores.grammar) || uMsg.scores.grammar)),
            natural: Math.max(55, Math.min(100, Number(replyObj.scores.natural) || uMsg.scores.natural)),
            clarity: typeof speechConfidence === 'number'
              ? uMsg.scores.clarity
              : Math.max(55, Math.min(100, Number(replyObj.scores.clarity) || uMsg.scores.clarity))
          };
        }
        if (uMsg.betterWay) addGoldenPhrase({ text: uMsg.betterWay, pinyin: uMsg.betterPinyin || '', vi: 'Câu nâng cấp từ Thỏ Hala' });
      }

      if (replyObj.keyPhrase) addGoldenPhrase(replyObj.keyPhrase);
      if (Array.isArray(replyObj.completedMissions)) applyCompletedMissions(replyObj.completedMissions, sc);

      const spokenText = isZh ? (replyObj.zh || replyObj.text || '很好！请再说一遍。') : (replyObj.en || replyObj.text || 'Great job! Tell me more.');
      const targetLang = isZh ? 'zh' : 'en';
      const voiceSegs = [];
      if (hala.viVoiceCoach && uMsg) {
        if (uMsg.correction) {
          const viExplain = replyObj.viCoachVoice || (`À cô hiểu ý bạn rồi! Mình chỉnh nhẹ một xíu nhé: ${uMsg.tip || 'bạn sửa lại cấu trúc như sau sẽ chuẩn hơn.'} Mình nói là`);
          voiceSegs.push({ lang: 'vi', text: viExplain, rate: 1.05, pauseMs: 140 });
          voiceSegs.push({ lang: targetLang, text: uMsg.correction, rate: 0.88, pauseMs: 220 });
          voiceSegs.push({ lang: 'vi', text: 'Nào mình nói chuyện tiếp nhé!', rate: 1.06, pauseMs: 140 });
        } else if (uMsg.betterWay) {
          const viBetter = replyObj.viCoachVoice || (`Câu của bạn đúng ý rồi đó! Mách nhỏ cách người bản xứ nói nghe tự nhiên hơn nè:`);
          voiceSegs.push({ lang: 'vi', text: viBetter, rate: 1.05, pauseMs: 140 });
          voiceSegs.push({ lang: targetLang, text: uMsg.betterWay, rate: 0.9, pauseMs: 220 });
          voiceSegs.push({ lang: 'vi', text: 'Mình tiếp tục nha!', rate: 1.06, pauseMs: 120 });
        } else if (replyObj.viCoachVoice) {
          voiceSegs.push({ lang: 'vi', text: replyObj.viCoachVoice, rate: 1.06, pauseMs: 150 });
        } else {
          const praises = ['Tự nhiên lắm!', 'Chuẩn luôn đó!', 'Bạn nói rõ quá!'];
          voiceSegs.push({ lang: 'vi', text: praises[userMsgIdx % praises.length], rate: 1.08, pauseMs: 120 });
        }
        uMsg.coachSegments = voiceSegs.slice(0, -1).length ? voiceSegs.slice(0, -1) : voiceSegs.slice();
        uMsg.viCoachVoice = replyObj.viCoachVoice || uMsg.tip || '';
      }
      voiceSegs.push({ lang: targetLang, text: spokenText, rate: hala.rate, pauseMs: 100 });

      ui.aiMessages.push({
        id: 'a_' + Date.now(),
        role: 'ai',
        text: isZh ? spokenText : undefined,
        en: !isZh ? spokenText : undefined,
        pinyin: isZh ? (replyObj.pinyin || '') : '',
        vi: replyObj.vi || '',
        suggestions: normalizeSuggestions(replyObj.suggestions, isZh)
      });

      ui.aiLoading = false;
      hala.emotion = replyObj.emotion || 'happy';
      if (typeof addXp === 'function') addXp(10, xpLabel);
      if (window.NT_ENGAGE && window.NT_ENGAGE.recordEvent) {
        window.NT_ENGAGE.recordEvent('quiz_correct', { lang: isZh ? 'zh' : 'en' });
      }
      renderHalaTutor();
      if (ui.aiAutoSpeak || hala.handsFree) {
        if (hala.viVoiceCoach && voiceSegs.length > 1) {
          speakHalaSequence(voiceSegs, true);
        } else {
          speakHalaLine(spokenText, isZh, hala.rate, true);
        }
      } else {
        hala.phase = 'idle';
        renderHalaTutor();
      }
    };

    const allowAi = !(typeof state !== 'undefined' && state.settings && state.settings.allowAi === false);
    if (!allowAi && typeof showToast === 'function') {
      showToast('Đang tắt gửi nội dung cho AI trong Cài đặt → dùng Thỏ Hala ngoại tuyến.');
    }

    // Priority 1: Shared Vercel Proxy (/api/chat)
    if (allowAi && window.location && window.location.protocol.startsWith('http') && typeof serverAiEnabled !== 'undefined' && serverAiEnabled !== false) {
      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'hala',
            lang: isZh ? 'zh' : 'en',
            topicTitle: sc.title,
            persona: getActivePersona(isZh),
            missions: (sc.missions || []).map(m => m.label),
            history: ui.aiMessages.slice(-8).map(m => ({ role: m.role, text: m.text || m.en || '' }))
          })
        });
        if (res.ok) {
          if (typeof serverAiEnabled !== 'undefined') serverAiEnabled = true;
          const parsed = await res.json();
          finishWithReply(parsed, isZh ? 'Gọi thoại Thỏ Tiểu Mỹ (+10 XP)' : 'Gọi thoại Thỏ Hala (+10 XP)');
          return;
        } else if (res.status === 404 || res.status === 503) {
          serverAiEnabled = false;
        }
      } catch (_) {
        serverAiEnabled = false;
      }
    }

    // Priority 2: User's own Gemini API Key (optional)
    const apiKey = allowAi && typeof getActiveGeminiKey === 'function' ? getActiveGeminiKey() : '';
    if (apiKey) {
      try {
        const historyText = ui.aiMessages.slice(-8).map(m => `${m.role === 'user' ? 'Student' : 'Hala Rabbit'}: ${m.text || m.en}`).join('\n');
        const mList = (sc.missions || []).map((m, i) => `${i}: ${m.label}`).join('\n');
        const prompt = isZh
          ? `You are Teacher Xiaomei Rabbit (小美兔老师), a warm Hala-Rabbit-style bilingual Mandarin speaking coach helping a Vietnamese learner practice "${sc.title}". In "viCoachVoice", write 1-2 natural spoken Vietnamese sentences (xưng cô - bạn) pointing out any error or praising them warmly so it can be spoken aloud!\nMissions:\n${mList}\nConversation:\n${historyText}\nReturn ONLY raw JSON: {"zh":"1-2 natural Simplified Chinese sentences + 1 easy follow-up question","pinyin":"tone-marked pinyin","vi":"Vietnamese translation","viCoachVoice":"natural spoken Vietnamese feedback pointing out mistakes","emotion":"happy|excited|encouraging|surprised","correction":"corrected sentence or empty","betterWay":"more native Chinese sentence or empty","betterPinyin":"pinyin or empty","tip":"short Vietnamese tip","scores":{"grammar":88,"natural":85,"clarity":90},"completedMissions":[],"keyPhrase":{"text":"useful phrase","pinyin":"pinyin","vi":"meaning"},"suggestions":[{"zh":"...","pinyin":"...","vi":"..."},{"zh":"...","pinyin":"...","vi":"..."},{"zh":"...","pinyin":"...","vi":"..."}]}`
          : `You are Hala Rabbit Teacher Sarah, a warm bilingual English speaking coach helping a Vietnamese learner practice "${sc.title}". In "viCoachVoice", write 1-2 natural spoken Vietnamese sentences (xưng cô - bạn) pointing out any mistake or praising them warmly so it can be spoken aloud!\nMissions:\n${mList}\nConversation:\n${historyText}\nReturn ONLY raw JSON: {"en":"1-2 natural spoken English sentences + 1 easy follow-up question","vi":"Vietnamese translation","viCoachVoice":"natural spoken Vietnamese feedback pointing out mistakes","emotion":"happy|excited|encouraging|surprised","correction":"corrected sentence or empty","betterWay":"more native English sentence or empty","tip":"short Vietnamese tip","scores":{"grammar":88,"natural":85,"clarity":90},"completedMissions":[],"keyPhrase":{"text":"useful phrase","vi":"Vietnamese meaning"},"suggestions":[{"text":"...","vi":"..."},{"text":"...","vi":"..."},{"text":"...","vi":"..."}]}`;
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonMatch = rawText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) throw new Error('No JSON');
        const parsed = JSON.parse(jsonMatch[0]);
        finishWithReply(parsed, isZh ? 'Gọi thoại Thỏ Tiểu Mỹ (+10 XP)' : 'Gọi thoại Thỏ Hala (+10 XP)');
        return;
      } catch (_) {
        if (typeof showToast === 'function') showToast('Chưa kết nối Gemini API → dùng Chế độ Thỏ Hala miễn phí.');
      }
    }

    // Priority 3: Built-in Smart Hala Conversational Engine (works 100% offline/free)
    setTimeout(() => {
      const helpReply = checkVietnameseHelpQuery(clean, isZh);
      if (helpReply) {
        finishWithReply(helpReply, isZh ? 'Học cụm mới cùng Tiểu Mỹ (+10 XP)' : 'Học cụm mới cùng Thỏ Hala (+10 XP)');
        return;
      }

      // Check scenario turns first so roleplay progresses smoothly, then smart keyword matcher
      if (sc && Array.isArray(sc.turns) && ui.aiTurnIdx < sc.turns.length) {
        const turn = sc.turns[ui.aiTurnIdx];
        ui.aiTurnIdx += 1;
        finishWithReply({
          en: !isZh ? turn.reply : undefined,
          zh: isZh ? turn.reply : undefined,
          pinyin: turn.pinyin || '',
          vi: turn.vi || '',
          emotion: 'happy',
          keyPhrase: turn.keyPhrase || null,
          suggestions: turn.suggestions || []
        }, isZh ? 'Trò chuyện với Thỏ Tiểu Mỹ (+10 XP)' : 'Trò chuyện với Thỏ Hala (+10 XP)');
        return;
      }

      const fallback = typeof generateSmartOfflineReply === 'function'
        ? generateSmartOfflineReply(clean, isZh, sc)
        : { en: "That's awesome! Tell me a little more about that.", vi: 'Tuyệt quá! Kể thêm cho mình nghe chút nhé.', suggestions: [] };

      finishWithReply({
        en: fallback.en,
        zh: fallback.text,
        pinyin: fallback.pinyin || '',
        vi: fallback.vi || '',
        emotion: 'happy',
        suggestions: fallback.suggestions || []
      }, isZh ? 'Trò chuyện với Thỏ Tiểu Mỹ (+10 XP)' : 'Trò chuyện với Thỏ Hala (+10 XP)');
    }, 420);
  }

  // ==================== SUMMARY REPORT CALCULATION ====================
  function computeCallStats() {
    const userMsgs = (ui.aiMessages || []).filter(m => m.role === 'user');
    const count = userMsgs.length;
    let gSum = 0, nSum = 0, cSum = 0;
    userMsgs.forEach(m => {
      const sc = m.scores || { grammar: 85, natural: 84, clarity: 86 };
      gSum += sc.grammar;
      nSum += sc.natural;
      cSum += sc.clarity;
    });
    const grammar = count ? Math.round(gSum / count) : 0;
    const natural = count ? Math.round(nSum / count) : 0;
    const clarity = count ? Math.round(cSum / count) : 0;
    const overall = count ? Math.round((grammar + natural + clarity) / 3) : 0;
    const sc = getCurrentScenario();
    const totalMissions = (sc.missions || []).length;
    const doneMissions = hala.completedMissions.length;
    let rankLabel = 'Khởi đầu tốt';
    if (overall >= 92) rankLabel = 'Xuất sắc như bản xứ';
    else if (overall >= 85) rankLabel = 'Phản xạ rất tự nhiên';
    else if (overall >= 76) rankLabel = 'Tiến bộ rõ rệt';
    return {
      turns: count,
      duration: formatDuration(Date.now() - hala.callStartedAt),
      grammar, natural, clarity, overall,
      rankLabel,
      doneMissions, totalMissions
    };
  }

  function openCallReport() {
    stopTutorMedia(true);
    hala.focusOverlay = false;
    hala.showReport = true;
    const stats = computeCallStats();
    if (!hala.callRewarded && stats.turns >= 2) {
      hala.callRewarded = true;
      if (typeof addXp === 'function') addXp(25, 'Hoàn thành cuộc gọi với Thỏ Hala (+25 XP)');
      if (window.NT_ENGAGE && window.NT_ENGAGE.playCelebrateSfx) window.NT_ENGAGE.playCelebrateSfx();
      if (typeof confetti === 'function') {
        try { confetti({ particleCount: 70, spread: 75, origin: { y: 0.6 } }); } catch (_) {}
      }
    }
    renderHalaTutor();
  }

  function savePhraseToNotebook(text, pinyin, vi, isZh) {
    if (typeof state === 'undefined') return;
    if (!Array.isArray(state.notebook)) state.notebook = [];
    const exists = state.notebook.some(x => String(x.en || x.word || '').toLowerCase() === String(text).toLowerCase());
    if (exists) {
      if (typeof showToast === 'function') showToast('Cụm từ này đã có trong Sổ tay của bạn rồi!');
      return;
    }
    state.notebook.unshift({
      en: text,
      ipa: pinyin || (isZh ? 'Tiếng Trung · Thỏ Hala' : 'Hội thoại · Thỏ Hala'),
      vi: vi || 'Cụm từ hay từ cuộc gọi AI',
      lang: isZh ? 'zh' : 'en',
      savedAt: Date.now()
    });
    if (typeof saveState === 'function') saveState();
    if (typeof updateHeader === 'function') updateHeader();
    if (typeof showToast === 'function') showToast(`📌 Đã lưu “${text}” vào Sổ tay!`);
  }

  // ==================== RENDERERS ====================
  function renderStatusLabel(isZh) {
    if (hala.phase === 'listening') return isZh ? 'Thỏ Tiểu Mỹ đang lắng nghe...' : 'Thỏ Sarah đang lắng nghe...';
    if (hala.phase === 'thinking') return isZh ? 'Đang suy nghĩ câu trả lời...' : 'Đang phân tích & trả lời...';
    if (hala.phase === 'speaking') return isZh ? 'Cô Thỏ Tiểu Mỹ đang nói' : 'Cô Thỏ Sarah đang nói';
    return hala.handsFree
      ? 'Chế độ Rảnh tay · Đang chờ bạn'
      : (isZh ? 'Sẵn sàng gọi thoại tiếng Trung' : 'Sẵn sàng gọi thoại tiếng Anh');
  }

  function renderReportModal(isZh) {
    if (!hala.showReport) return '';
    const st = computeCallStats();
    const sc = getCurrentScenario();
    const dashOffset = Math.round(251.2 - (251.2 * st.overall) / 100);
    const phrases = hala.keyPhrases.slice(0, 5);

    return `
      <div class="hala-report-backdrop" id="hala-report-backdrop">
        <div class="hala-report-modal space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${isZh ? 'bg-rose-100 text-rose-700' : 'bg-indigo-100 text-indigo-700'}">
                📋 Tổng kết cuộc gọi kiểu Hala
              </span>
              <h3 class="text-lg font-extrabold text-slate-900 mt-1">${esc(sc.icon)} ${esc(sc.title)}</h3>
              <p class="text-xs text-slate-500">Thời lượng ${st.duration} · ${st.turns} lượt nói · ${st.doneMissions}/${st.totalMissions} nhiệm vụ</p>
            </div>
            <button type="button" data-hala="close-report" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center font-bold">✕</button>
          </div>

          ${st.turns === 0 ? `
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1">
              <div class="text-2xl">🐰</div>
              <div class="text-sm font-bold text-slate-800">Bạn chưa nói lượt nào trong cuộc gọi này!</div>
              <div class="text-xs text-slate-500">Hãy bấm Micro và nói ít nhất 2 câu để Thỏ Hala chấm điểm phát âm, ngữ pháp và tặng +25 XP nhé.</div>
            </div>
          ` : `
            <div class="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-2xl ${isZh ? 'bg-rose-50/70 border border-rose-100' : 'bg-indigo-50/70 border border-indigo-100'}">
              <div class="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg class="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                  <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(148,163,184,0.25)" stroke-width="8"/>
                  <circle cx="48" cy="48" r="40" fill="none" stroke="${isZh ? '#e11d48' : '#4f46e5'}" stroke-width="8" stroke-linecap="round" stroke-dasharray="251.2" stroke-dashoffset="${dashOffset}"/>
                </svg>
                <div class="absolute inset-0 flex flex-col items-center justify-center">
                  <span class="text-2xl font-black text-slate-900">${st.overall}</span>
                  <span class="text-[10px] font-bold text-slate-500">/100 điểm</span>
                </div>
              </div>
              <div class="flex-1 w-full space-y-2">
                <div class="text-sm font-extrabold ${isZh ? 'text-rose-700' : 'text-indigo-700'}">✨ ${esc(st.rankLabel)}</div>
                ${[
                  { label: 'Phát âm / Độ rõ', val: st.clarity, color: 'bg-emerald-500' },
                  { label: 'Ngữ pháp', val: st.grammar, color: 'bg-sky-500' },
                  { label: 'Độ tự nhiên', val: st.natural, color: 'bg-violet-500' }
                ].map(b => `
                  <div class="space-y-0.5">
                    <div class="flex justify-between text-[11px] font-bold text-slate-600"><span>${b.label}</span><span>${b.val}%</span></div>
                    <div class="h-1.5 rounded-full bg-white/80 overflow-hidden"><div class="h-full ${b.color} rounded-full" style="width:${b.val}%"></div></div>
                  </div>
                `).join('')}
              </div>
            </div>
          `}

          ${phrases.length ? `
            <div class="space-y-2">
              <div class="text-xs font-extrabold uppercase tracking-wider text-slate-400">⭐ Cụm từ vàng đáng nhớ từ cuộc gọi</div>
              <div class="space-y-1.5">
                ${phrases.map((kp, idx) => `
                  <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div class="min-w-0">
                      <div class="text-sm font-bold text-slate-900 truncate">${esc(kp.text)}</div>
                      ${kp.pinyin ? `<div class="text-[11px] font-semibold text-rose-600">${esc(kp.pinyin)}</div>` : ''}
                      ${kp.vi ? `<div class="text-[11px] text-slate-500">${esc(kp.vi)}</div>` : ''}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" data-hala="speak-phrase" data-idx="${idx}" class="px-2 py-1 rounded-lg bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-100">🔊</button>
                      <button type="button" data-hala="save-phrase" data-idx="${idx}" class="px-2.5 py-1 rounded-lg ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-[11px] font-bold">+ Lưu</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
            <button type="button" data-hala="close-report" class="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50">Tiếp tục trò chuyện</button>
            <button type="button" data-hala="restart" class="px-4 py-2 rounded-xl ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-xs font-bold">Bắt đầu cuộc gọi mới</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSpeechRibbon(isZh, fallbackText) {
    const isSpeaking = hala.phase === 'speaking' && hala.liveSpeechText;
    const txt = isSpeaking ? hala.liveSpeechText : (fallbackText || '');
    if (!txt) return '';
    const isViTag = isSpeaking ? hala.liveSpeechLang === 'vi' : true;
    return `
      <div class="hala-speech-ribbon">
        <div>
          <span class="hala-speech-ribbon-tag hala-speech-tag ${isViTag ? 'is-vi' : 'is-target'}">
            ${isSpeaking
              ? (isViTag ? '🇻🇳 Cô Thỏ đang nói tiếng Việt' : (isZh ? '🇨🇳 Mẫu tiếng Trung' : '🇬🇧 Mẫu tiếng Anh'))
              : '🇻🇳 Lời cô Thỏ hướng dẫn'}
          </span>
        </div>
        <div class="hala-speech-ribbon-text font-semibold">${esc(txt)}</div>
      </div>
    `;
  }

  function renderCoachRightPanel(isZh, lesson, step) {
    if (!lesson || !step) return '';
    const att = hala.coachAttempt;
    const stepPassedCount = lesson.steps.filter((_, i) => hala.coachPassedSteps[`${lesson.id}:${i}`]).length;
    const hasNext = hala.coachStepIdx + 1 < lesson.steps.length;

    return `
      <section class="hala-chat-card" style="height:auto; max-height:none; min-height:620px;">
        <!-- Header + Stepper -->
        <div class="hala-chat-header px-4 py-3 border-b border-slate-100 bg-slate-50/70 space-y-2">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-extrabold text-slate-900 text-sm">${esc(lesson.icon)} ${esc(lesson.title)}</div>
              <div class="text-[11px] text-slate-500">Cô Thỏ giảng bằng tiếng Việt → bạn bấm Micro nói → cô chỉ đích danh từ đọc sai/thiếu!</div>
            </div>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-emerald-50 text-emerald-700 border border-emerald-200">
              ${stepPassedCount}/${lesson.steps.length} bước đạt
            </span>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${lesson.steps.map((st, i) => {
              const passed = Boolean(hala.coachPassedSteps[`${lesson.id}:${i}`]);
              const isCur = i === hala.coachStepIdx;
              const cls = isCur
                ? (isZh ? 'is-current-zh' : 'is-current')
                : (passed ? 'is-passed' : '');
              return `
                <button type="button" data-hala="coach-step" data-idx="${i}" class="hala-step-pill ${cls}">
                  ${passed ? '✓ ' : ''}Bước ${i + 1}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Body: Target Sentence + Word-by-Word Pronunciation Map + Vietnamese Voice Correction -->
        <div class="flex-1 p-4 sm:p-5 space-y-4">
          <!-- Step Guidance Card -->
          <div class="hala-coach-target-box rounded-2xl border ${isZh ? 'border-rose-200/80 bg-rose-50/40' : 'border-indigo-200/80 bg-indigo-50/40'} p-4 space-y-2.5">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-extrabold ${isZh ? 'text-rose-700' : 'text-indigo-700'}">${esc(step.title)}</span>
              <div class="flex flex-wrap items-center gap-1.5">
                <button type="button" data-hala="coach-play-intro" class="px-2.5 py-1 rounded-lg ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-[11px] font-extrabold shadow-2xs">
                  🇻🇳 Cô giảng bài này
                </button>
                <button type="button" data-hala="speak-msg" data-val="${esc(step.target)}" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-bold">
                  🔊 Nghe mẫu
                </button>
                <button type="button" data-hala="speak-slow" data-val="${esc(step.target)}" class="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-bold">
                  🐢 Chậm
                </button>
              </div>
            </div>

            <div class="text-lg sm:text-xl font-black text-slate-900 leading-snug tracking-tight">
              ${esc(step.target)}
            </div>
            ${step.ipa ? `<div class="text-xs font-semibold text-indigo-600">${esc(step.ipa)}</div>` : ''}
            ${step.pinyin ? `<div class="text-xs font-bold text-rose-600">${esc(step.pinyin)}</div>` : ''}
            <div class="text-xs font-semibold text-slate-600">👉 Nghĩa: ${esc(step.vi)}</div>
            ${step.pronTip ? `
              <div class="hala-coach-tip-box text-xs bg-white/85 border border-slate-200/80 rounded-xl px-3 py-2 text-slate-700">
                🎯 <b>Điểm cần chú ý:</b> ${esc(step.pronTip)}
              </div>
            ` : ''}
          </div>

          <!-- Attempt Analysis Result (Word-by-Word Map + Vietnamese Voice Correction) -->
          ${att ? `
            <div class="hala-coach-result-box rounded-2xl border p-4 space-y-3 ${att.passed ? 'is-passed bg-emerald-50/70 border-emerald-200' : 'is-fix bg-amber-50/70 border-amber-200'}">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="text-xs font-extrabold ${att.passed ? 'text-emerald-800' : 'text-amber-900'}">
                  ${att.passed ? '🎉 Xuất sắc! Bạn đọc chuẩn câu này rồi!' : '🔧 Cô Thỏ phân tích từng từ bạn vừa nói:'}
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-black ${att.passed ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'}">
                  ${att.pct}% chuẩn
                </span>
              </div>

              <div class="text-xs text-slate-600">
                Bạn vừa nói: <span class="font-bold text-slate-900">“${esc(att.spoken)}”</span>
              </div>

              <!-- Clickable Word-by-Word Color Map -->
              <div class="space-y-1.5">
                <div class="text-[11px] font-bold text-slate-500">Bấm vào từng từ bên dưới để nghe cô đọc chậm riêng từ đó (🟢 Chuẩn · 🟡 Thiếu âm đuôi · 🔴 Cần đọc lại):</div>
                <div class="hala-word-map">
                  ${att.tokens.map(tok => {
                    if (tok.status === 'punct') return `<span class="text-slate-400 font-bold">${esc(tok.display)}</span>`;
                    const icon = tok.status === 'ok' ? '✓' : (tok.status === 'near' ? '~' : '!');
                    const speakWord = tok.display.replace(/[.,!?。！？，]/g, '');
                    return `
                      <button type="button" data-hala="speak-slow" data-val="${esc(speakWord)}" class="hala-word-tok is-${tok.status}" title="Bấm để nghe chậm từ “${esc(speakWord)}”">
                        <span>${esc(tok.display)}</span>
                        <span class="text-[10px] opacity-80">${icon}</span>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Spoken Vietnamese Coach Note -->
              <div class="hala-coach-note-box rounded-xl bg-white/90 border border-slate-200/80 p-3 text-xs text-slate-800 leading-relaxed space-y-2">
                <div>🐰 <b>Cô Thỏ nhận xét:</b> ${esc(att.feedbackVi)}</div>
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" data-hala="coach-replay-feedback" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-extrabold">
                    🇻🇳 Nghe lại cô sửa bằng tiếng Việt
                  </button>
                  <button type="button" data-hala="mic" class="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-extrabold">
                    🎤 Nói lại sửa lỗi
                  </button>
                  ${hasNext ? `
                    <button type="button" data-hala="coach-next" class="px-3 py-1.5 rounded-lg ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-[11px] font-extrabold ml-auto">
                      Bước tiếp theo →
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          ` : `
            <div class="hala-coach-prompt-box rounded-2xl border border-dashed border-slate-300 p-4 text-center space-y-2 bg-slate-50/50">
              <div class="text-sm font-extrabold text-slate-800">🎙️ Đến lượt bạn luyện nói!</div>
              <p class="text-xs text-slate-500 max-w-md mx-auto">
                Bấm <b>🇻🇳 Cô giảng bài này</b> để nghe cô Thỏ hướng dẫn bằng tiếng Việt xen mẫu ${isZh ? 'tiếng Trung' : 'tiếng Anh'}, rồi bấm nút <b>Micro</b> đọc theo — cô sẽ nghe và chỉ lỗi sai bằng giọng Việt ngay lập tức!
              </p>
              <div class="flex flex-wrap justify-center gap-2 pt-1">
                <button type="button" data-hala="coach-play-intro" class="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-xs font-extrabold text-slate-700">
                  ▶ Nghe cô giảng &amp; đọc mẫu
                </button>
                <button type="button" data-hala="mic" class="px-4 py-2 rounded-xl ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-xs font-extrabold shadow-xs">
                  🎤 Bấm Micro để nói thử ngay
                </button>
              </div>
            </div>
          `}
        </div>

        <!-- Bottom Fallback Typing Bar (for noisy places / quick check) -->
        <div class="hala-chat-footer p-3.5 border-t border-slate-100 bg-slate-50/60 space-y-1.5">
          <div class="text-[11px] font-bold text-slate-500">Đang ở chỗ ồn? Bạn cũng có thể gõ thử câu muốn nói để cô kiểm tra lỗi &amp; giảng bằng giọng Việt:</div>
          <div class="flex items-center gap-2 min-w-0">
            <button type="button" data-hala="mic" class="w-10 h-10 rounded-xl ${hala.phase === 'listening' ? 'bg-rose-600 text-white animate-pulse' : 'bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200'} flex items-center justify-center shrink-0" title="Bấm để nói bằng Micro">
              <i data-lucide="${hala.phase === 'listening' ? 'square' : 'mic'}" class="w-4 h-4"></i>
            </button>
            <input type="text" id="hala-coach-input" value="${esc(hala.coachInput || '')}" placeholder="${isZh ? 'Gõ thử câu tiếng Trung để cô chấm & sửa lỗi...' : 'Gõ thử câu tiếng Anh (vd: I want ice coffee) để nghe cô sửa...'}" class="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 outline-none text-sm" />
            <button type="button" data-hala="coach-submit-text" class="px-3 sm:px-4 py-2.5 rounded-xl ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-sm font-bold shrink-0">
              Kiểm tra
            </button>
          </div>
        </div>
      </section>
    `;
  }

  function renderFocusOverlay(isZh, sc, lastAi, lastUser) {
    if (!hala.focusOverlay) return '';
    const isSpeaking = hala.phase === 'speaking';
    const isThinking = hala.phase === 'thinking';
    const isListening = hala.phase === 'listening';
    const mainTxt = lastAi ? (lastAi.text || lastAi.en || '') : '';
    const subPinyin = lastAi && lastAi.pinyin ? lastAi.pinyin : '';
    const subVi = lastAi && lastAi.vi ? lastAi.vi : '';
    const countdown = formatCountdown(Date.now() - hala.callStartedAt);

    return `
      <div class="hr-midnight-overlay ${isSpeaking ? 'is-speaking' : isThinking ? 'is-thinking' : 'is-listening'}">
        <!-- Floating Bokeh Particles -->
        <div class="hr-bokeh" aria-hidden="true">
          <span style="left:12%;top:18%;width:8px;height:8px;animation-delay:0s;"></span>
          <span style="left:78%;top:14%;width:10px;height:10px;animation-delay:1.1s;"></span>
          <span style="left:24%;top:36%;width:6px;height:6px;animation-delay:2.2s;"></span>
          <span style="left:85%;top:42%;width:9px;height:9px;animation-delay:0.6s;"></span>
          <span style="left:16%;top:64%;width:11px;height:11px;animation-delay:1.7s;"></span>
          <span style="left:74%;top:68%;width:7px;height:7px;animation-delay:2.8s;"></span>
          <span style="left:48%;top:22%;width:6px;height:6px;animation-delay:0.9s;"></span>
          <span style="left:62%;top:82%;width:10px;height:10px;animation-delay:1.5s;"></span>
          <span style="left:32%;top:84%;width:7px;height:7px;animation-delay:2.4s;"></span>
        </div>

        <!-- Top Bar -->
        <div class="hr-top-bar">
          <button type="button" data-hala="exit-live-call" class="hr-circle-btn" aria-label="Quay lại">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div class="text-center">
            <div class="hr-title">Hala Rabbit</div>
            <div class="hr-timer">kết thúc sau <span class="hala-call-countdown">${countdown}</span></div>
          </div>
          <div class="relative">
            <button type="button" data-hala="toggle-overlay-menu" class="hr-circle-btn" aria-label="Tùy chọn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </button>
            ${hala.overlayMenuOpen ? `
              <div class="hr-menu-pop">
                <button type="button" data-hala="toggle-overlay-sub">${hala.overlayShowSub ? '🙈 Ẩn phụ đề' : '👁️ Hiện phụ đề'}</button>
                <button type="button" data-hala="toggle-accent">${isZh ? (state?.settings?.zhAccent === 'tw' ? '🇹🇼 Giọng Đài Loan' : '🇨🇳 Giọng Phổ thông') : (state?.settings?.accent === 'uk' ? '🇬🇧 Giọng Anh–Anh' : '🇺🇸 Giọng Anh–Mỹ')}</button>
                <button type="button" data-hala="cycle-rate">⚡ Tốc độ: ${hala.rate}x</button>
                <button type="button" data-hala="open-report" style="color:#FDA4AF;">📊 Kết thúc &amp; Xem điểm</button>
              </div>
            ` : ''}
          </div>
        </div>

        <!-- Center Mascot + Curved Name + 4 Neon Bars -->
        <div class="hr-center-stage">
          <div class="hr-aura-wrap" data-hala="mic" title="Chạm vào Thỏ để nói hoặc ngắt lời">
            <div class="hr-aura-glow"></div>
            ${renderHalaCoolRabbitSvg(hala.phase)}
          </div>

          <svg class="hr-arc-label" viewBox="0 0 260 44" aria-hidden="true">
            <defs>
              <path id="hrArcPath" d="M 32,12 Q 130,44 228,12" />
            </defs>
            <text fill="#F8FAFC" font-size="18" font-weight="800" letter-spacing="4.5" text-anchor="middle">
              <textPath href="#hrArcPath" startOffset="50%">Hala Rabbit</textPath>
            </text>
          </svg>

          <!-- 4 Signature Glowing Bars -->
          <div class="hr-bars" aria-hidden="true">
            <span class="hr-bar b1"></span>
            <span class="hr-bar b2"></span>
            <span class="hr-bar b3"></span>
            <span class="hr-bar b4"></span>
          </div>

          <!-- Optional Subtle Subtitle Pill (only when user enables via ⋮) -->
          ${hala.overlayShowSub && mainTxt ? `
            <div class="hr-sub-pill">
              <div class="text-sm font-bold text-white leading-snug">${esc(mainTxt)}</div>
              ${subPinyin ? `<div class="text-xs text-sky-300 mt-0.5">${esc(subPinyin)}</div>` : ''}
              ${subVi ? `<div class="text-xs text-slate-300/90 mt-1">${esc(subVi)}</div>` : ''}
            </div>
          ` : ''}
        </div>

        <!-- Bottom Turn Card (Exact Hala Rabbit Frosted Box when Listening / Idle) -->
        <div class="hr-bottom-zone">
          ${!isSpeaking ? `
            <button type="button" data-hala="mic" class="hr-turn-card ${isListening ? 'is-live' : ''}">
              <span class="hr-mic-circle">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/>
                  <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                  <line x1="12" x2="12" y1="19" y2="22"/>
                </svg>
              </span>
              <div id="hala-live-interim" class="hr-turn-text">
                ${isThinking
                  ? 'Hala Rabbit đang trả lời...'
                  : (hala.liveInterim ? `“${esc(hala.liveInterim)}”` : 'Đến lượt bạn nói...')}
              </div>
            </button>
          ` : `
            <button type="button" data-hala="mic" class="hr-barge-hint">
              Chạm để ngắt lời &amp; nói ngay
            </button>
          `}

          <!-- Bottom Persona Selector -->
          <div class="hr-persona-bar" role="tablist" aria-label="Chọn phong cách Thỏ Hala">
            ${HALA_PERSONAS.map(p => `
              <button type="button" data-hala="set-persona" data-val="${p.id}" class="hr-persona-btn ${hala.personaId === p.id ? 'is-active' : ''}">
                ${esc(p.label)}
              </button>
            `).join('<span class="hr-persona-dot">•</span>')}
          </div>
        </div>
      </div>
    `;
  }

  function renderHalaTutor() {
    const el = document.getElementById('page-tutor');
    if (!el) return;

    const isZh = getLang() === 'zh';
    const isCoach = hala.mode === 'coach';
    const list = getScenarios(isZh ? 'zh' : 'en');
    if (!ui.aiMessages || !ui.aiMessages.length || !list.some(s => s.id === ui.aiScenarioId)) {
      initHalaScenario(list[0].id, false);
      return;
    }

    const sc = getCurrentScenario();
    const coachLessons = getCoachLessons(isZh ? 'zh' : 'en');
    const curLesson = getCurrentCoachLesson();
    const curStep = getCurrentCoachStep();
    const lastAi = [...ui.aiMessages].reverse().find(m => m.role === 'ai');
    const lastUser = [...ui.aiMessages].reverse().find(m => m.role === 'user');
    if (typeof serverAiEnabled !== 'undefined' && serverAiEnabled === null && typeof checkServerAiProxy === 'function') {
      checkServerAiProxy();
    }
    const hasSharedAi = Boolean(typeof serverAiEnabled !== 'undefined' && serverAiEnabled);
    const accent = isZh
      ? ((typeof state !== 'undefined' && state.settings && state.settings.zhAccent === 'tw') ? 'tw' : 'cn')
      : ((typeof state !== 'undefined' && state.settings && state.settings.accent === 'uk') ? 'uk' : 'us');
    const customAvatar = (state.profile && state.profile.customAvatar) || '';
    const googleAvatar = (typeof currentAuthUser !== 'undefined' && currentAuthUser && currentAuthUser.user_metadata && currentAuthUser.user_metadata.avatar_url) || '';
    const userAvatar = customAvatar || googleAvatar;
    const defaultCoachRibbon = isCoach && curStep
      ? (hala.coachAttempt ? hala.coachAttempt.feedbackVi : curStep.introVi)
      : (hala.viVoiceCoach ? 'Đang bật chế độ cô Thỏ nói tiếng Việt chỉ lỗi sai trực tiếp sau mỗi câu bạn nói!' : sc.roleDesc);

    el.innerHTML = `
      <div class="hala-shell">
        <!-- Top Studio Bar -->
        <div class="hala-topbar">
          <div class="flex flex-wrap items-center gap-2">
            <div class="hala-lang-pill">
              <button type="button" data-hala="lang" data-val="en" class="hala-lang-btn ${!isZh ? 'is-active-en' : ''}">
                🇬🇧 Anh · Thỏ Sarah
              </button>
              <button type="button" data-hala="lang" data-val="zh" class="hala-lang-btn ${isZh ? 'is-active-zh' : ''}">
                🇨🇳 Trung · Thỏ Tiểu Mỹ
              </button>
            </div>

            <div class="hala-mode-switch" role="tablist" aria-label="Chế độ học với Cô Thỏ">
              <button type="button" data-hala="mode" data-val="coach" class="hala-mode-btn ${isCoach ? 'is-active' : ''}">
                🎙️ Dạy nói 1-kèm-1
              </button>
              <button type="button" data-hala="mode" data-val="roleplay" class="hala-mode-btn ${!isCoach ? 'is-active' : ''}">
                💬 Đối thoại nhập vai
              </button>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" data-hala="toggle-focus" class="px-3 py-1.5 rounded-xl ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-xs font-extrabold shadow-xs flex items-center gap-1.5">
              <i data-lucide="phone-call" class="w-3.5 h-3.5"></i> Gọi toàn màn hình
            </button>
            ${!isCoach ? `
              <button type="button" data-hala="open-report" class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs flex items-center gap-1">
                <i data-lucide="award" class="w-3.5 h-3.5"></i> Chấm điểm
              </button>
            ` : ''}
            <button type="button" data-hala="restart" class="p-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600" title="Làm mới bài này">
              <i data-lucide="rotate-ccw" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <!-- Horizontal Lesson / Scenario Picker -->
        <div class="hala-scenario-strip" role="tablist" aria-label="${isCoach ? 'Chọn bài dạy nói' : 'Chọn tình huống giao tiếp'}">
          ${(isCoach ? coachLessons : list).map(s => {
            const active = isCoach ? (curLesson && s.id === curLesson.id) : (s.id === sc.id);
            const cls = active ? (isZh ? 'is-active-zh' : 'is-active-en') : '';
            return `
              <button type="button" data-hala="${isCoach ? 'coach-lesson' : 'scenario'}" data-val="${esc(s.id)}" class="hala-sc-chip ${cls}">
                <span>${esc(s.icon)}</span>
                <span>${esc(s.short || s.title)}</span>
                <span class="hala-sc-badge">${esc(s.level.split('·')[0].trim())}</span>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Main 2-Column Hala Voice Studio -->
        <div class="hala-grid">
          <!-- LEFT COLUMN: Animated Hala Rabbit Stage + Live Vietnamese Speech Ribbon + Controls -->
          <aside class="space-y-3.5">
            <div class="hala-stage-card ${isZh ? 'is-zh' : ''} hala-state-${hala.phase}">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-extrabold text-slate-800">${isCoach && curLesson ? `${esc(curLesson.icon)} ${esc(curLesson.short)}` : `${esc(sc.icon)} ${esc(sc.title)}`}</span>
                <span class="text-[11px] font-bold text-slate-500">⏱ <span class="hala-call-clock">${formatDuration(Date.now() - hala.callStartedAt)}</span></span>
              </div>

              <!-- Animated Rabbit + Pulse Rings -->
              <div class="hala-avatar-stage">
                <div class="hala-avatar-orbit">
                  <div class="hala-ring hala-ring-1"></div>
                  <div class="hala-ring hala-ring-2"></div>
                  ${renderHalaRabbitSvg(isZh, hala.phase, hala.emotion)}
                </div>
                <div class="hala-status-pill">
                  <span class="hala-status-dot"></span>
                  <span>${esc(renderStatusLabel(isZh))}</span>
                </div>
                <div class="hala-eq" aria-hidden="true">
                  <span class="hala-eq-bar"></span><span class="hala-eq-bar"></span><span class="hala-eq-bar"></span>
                  <span class="hala-eq-bar"></span><span class="hala-eq-bar"></span><span class="hala-eq-bar"></span><span class="hala-eq-bar"></span>
                </div>
              </div>

              <!-- Live Transcript OR Vietnamese Speech Coaching Ribbon -->
              ${hala.phase === 'listening' ? `
                <div id="hala-live-interim" class="hala-live-transcript">
                  ${hala.liveInterim ? `“${esc(hala.liveInterim)}”` : (isZh ? '🎙️ Đang nghe bạn nói tiếng Trung...' : '🎙️ Đang nghe bạn nói tiếng Anh...')}
                </div>
              ` : renderSpeechRibbon(isZh, defaultCoachRibbon)}

              <!-- Primary Voice Call Controls -->
              <div class="flex items-center justify-center gap-3 pt-1">
                <button type="button" data-hala="toggle-handsfree" class="px-3.5 py-2.5 rounded-xl text-xs font-extrabold border transition-all ${hala.handsFree ? 'bg-rose-600 text-white border-rose-600 shadow-sm animate-pulse' : 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 shadow-sm'}" title="Bấm 1 lần để nói chuyện qua lại liên tục không cần bấm Micro từng câu">
                  ${hala.handsFree ? '🔴 Dừng gọi trực tiếp' : '📞 Gọi nói trực tiếp'}
                </button>

                <button type="button" data-hala="mic" class="hala-mic-hero ${hala.phase === 'listening' ? 'is-recording' : ''}" title="${hala.phase === 'listening' ? 'Bấm để dừng và chấm' : 'Bấm để nói với Thỏ Hala'}">
                  <i data-lucide="${hala.phase === 'listening' ? 'square' : 'mic'}" class="w-6 h-6"></i>
                </button>

                ${hala.phase === 'speaking' ? `
                  <button type="button" data-hala="stop-speak" class="px-3 py-2 rounded-xl text-xs font-extrabold bg-amber-100 text-amber-800 border border-amber-200 hover:bg-amber-200">
                    ⏸ Ngắt lời
                  </button>
                ` : `
                  <button type="button" data-hala="${isCoach ? 'coach-play-intro' : 'replay-last'}" class="px-3 py-2 rounded-xl text-xs font-extrabold bg-white/90 text-slate-700 border border-slate-200 hover:bg-white" title="${isCoach ? 'Nghe cô giảng lại bằng tiếng Việt' : 'Nghe lại câu cuối của cô'}">
                    ${isCoach ? '🇻🇳 Cô giảng' : '🔊 Nghe lại'}
                  </button>
                `}
              </div>

              <!-- Quick Voice Settings Strip (Vietnamese Coach Toggle, Speed, Accent, Auto-Speak) -->
              <div class="flex flex-wrap items-center justify-center gap-1.5 pt-1 text-[11px] font-bold">
                <button type="button" data-hala="toggle-vi-coach" class="px-2.5 py-1 rounded-lg border ${hala.viVoiceCoach ? 'bg-emerald-50 border-emerald-300 text-emerald-800' : 'bg-white/90 border-slate-200 text-slate-500'}" title="Cô Thỏ nói tiếng Việt trực tiếp để giảng bài và chỉ lỗi sai">
                  🇻🇳 Chỉ lỗi giọng Việt: ${hala.viVoiceCoach ? 'Bật' : 'Tắt'}
                </button>
                <button type="button" data-hala="cycle-rate" class="px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 text-slate-700 hover:bg-white">
                  ${hala.rate < 0.9 ? '🐢 0.75x' : (hala.rate > 1.05 ? '⚡ 1.15x' : '🎙️ 1.0x')}
                </button>
                <button type="button" data-hala="toggle-accent" class="px-2.5 py-1 rounded-lg bg-white/90 border border-slate-200 text-slate-700 hover:bg-white">
                  ${isZh ? (accent === 'tw' ? '🇹🇼 Đài Loan' : '🇨🇳 Phổ thông') : (accent === 'uk' ? '🇬🇧 UK' : '🇺🇸 US')}
                </button>
                <button type="button" data-hala="toggle-autospeak" class="px-2.5 py-1 rounded-lg border ${ui.aiAutoSpeak ? (isZh ? 'bg-rose-50 border-rose-200 text-rose-700' : 'bg-indigo-50 border-indigo-200 text-indigo-700') : 'bg-white/90 border-slate-200 text-slate-500'}">
                  🔊 Tự đọc: ${ui.aiAutoSpeak ? 'Bật' : 'Tắt'}
                </button>
              </div>

              ${!isCoach ? `
                <!-- 3-Step Roleplay Mission Checklist -->
                <div class="hala-missions">
                  <div class="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    <span>🎯 Nhiệm vụ cuộc gọi</span>
                    <span class="${hala.completedMissions.length === (sc.missions || []).length ? 'text-emerald-600' : ''}">${hala.completedMissions.length}/${(sc.missions || []).length} xong</span>
                  </div>
                  ${(sc.missions || []).map((m, idx) => {
                    const done = hala.completedMissions.includes(idx);
                    return `
                      <div class="hala-mission-item ${done ? 'is-done' : ''}">
                        <span class="hala-mission-dot">${done ? '✓' : (idx + 1)}</span>
                        <span>${esc(m.label)}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>

            <!-- Collapsible Optional Gemini API Key (keeps stage uncluttered!) -->
            ${hasSharedAi ? '' : `
              <details class="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 text-xs">
                <summary class="font-extrabold text-slate-700 cursor-pointer flex items-center gap-1.5 select-none">
                  <i data-lucide="sparkles" class="w-4 h-4 text-amber-500"></i>
                  <span>Mở khóa AI nói tự do 100% (Gemini Key tuỳ chọn)</span>
                </summary>
                <div class="pt-2.5 space-y-2">
                  <p class="text-[11px] text-slate-500 leading-relaxed">
                    Chế độ Dạy nói 1-kèm-1 và Nhập vai sửa lỗi giọng Việt đều dùng miễn phí ngay! Muốn AI đối đáp tự do mọi chủ đề ngoài kịch bản, dán <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener" class="text-indigo-600 font-bold underline">Gemini API Key miễn phí</a> vào đây:
                  </p>
                  <div class="flex gap-1.5">
                    <input type="password" id="ai-gemini-key-input" value="${esc(state.geminiApiKey || '')}" placeholder="AIzaSy... (tuỳ chọn)" class="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs outline-none focus:border-indigo-400" />
                    <button type="button" data-hala="save-key" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">Lưu</button>
                  </div>
                </div>
              </details>
            `}
          </aside>

          <!-- RIGHT COLUMN: Either Guided Speaking Coach (Default) OR Live Roleplay Dialogue -->
          ${isCoach ? renderCoachRightPanel(isZh, curLesson, curStep) : `
          <section class="hala-chat-card">
            <!-- Chat Header -->
            <div class="hala-chat-header px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70">
              <div>
                <div class="font-extrabold text-slate-900 text-sm">Hội thoại trực tiếp &amp; Sửa lỗi tức thì</div>
                <div class="text-[11px] text-slate-500">Nói → Thỏ Hala sửa câu tự nhiên hơn → Bấm 🎤 Thử nói lại (+5 XP)</div>
              </div>
              <button type="button" data-hala="cycle-subtitle" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border bg-white border-slate-200 text-slate-700 hover:bg-slate-50">
                ${hala.subtitleMode === 'full' ? '👁️ Hiện dịch Việt' : (hala.subtitleMode === 'target_only' ? '👁️ Ẩn dịch Việt' : '🎧 Chỉ nghe (Mờ chữ)')}
              </button>
            </div>

            <!-- Messages Stream -->
            <div id="ai-chat-scroll" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              ${ui.aiMessages.map((m, idx) => {
                if (m.role === 'ai') {
                  const mainTxt = m.text || m.en || '';
                  const isBlind = hala.subtitleMode === 'blind';
                  const isRev = Boolean(hala.revealedIds[m.id]);
                  const showVi = hala.subtitleMode === 'full';
                  return `
                    <div class="flex items-start gap-2.5">
                      <div class="w-8 h-8 rounded-full ${isZh ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-indigo-100 text-indigo-700 border border-indigo-200'} font-extrabold text-sm flex items-center justify-center shrink-0 mt-1">🐰</div>
                      <div class="max-w-[88%] space-y-1.5">
                        <div class="hala-ai-bubble bg-slate-100 rounded-2xl rounded-tl-xs px-4 py-3 text-slate-900 space-y-1">
                          <div class="flex items-start justify-between gap-2">
                            <span data-hala="reveal-msg" data-id="${esc(m.id || ('ai_' + idx))}" class="font-bold text-sm sm:text-[15px] leading-snug ${isBlind && !isRev ? 'hala-blur-text' : ''}">${esc(mainTxt)}</span>
                            <div class="flex items-center gap-1 shrink-0">
                              <button type="button" data-hala="speak-msg" data-val="${esc(mainTxt)}" class="w-7 h-7 rounded-lg bg-white hover:bg-indigo-50 ${isZh ? 'text-rose-600' : 'text-indigo-600'} flex items-center justify-center shadow-2xs" title="Nghe chuẩn">
                                <i data-lucide="volume-2" class="w-3.5 h-3.5"></i>
                              </button>
                              <button type="button" data-hala="speak-slow" data-val="${esc(mainTxt)}" class="w-7 h-7 rounded-lg bg-white hover:bg-indigo-50 text-slate-600 flex items-center justify-center text-[11px] font-bold shadow-2xs" title="Nghe chậm 0.72x">
                                🐢
                              </button>
                            </div>
                          </div>
                          ${m.pinyin ? `<div class="text-xs font-semibold text-rose-600 ${isBlind && !isRev ? 'hala-blur-text' : ''}">${esc(m.pinyin)}</div>` : ''}
                          ${showVi && m.vi ? `<div class="text-xs text-slate-500 pt-1 border-t border-slate-200/70">${esc(m.vi)}</div>` : ''}
                        </div>
                      </div>
                    </div>
                  `;
                }

                // User message + Hala Instant Coach Card
                const retryTargetTxt = m.correction || m.betterWay || '';
                const isGreat = !m.correction;
                const isRetryingThis = hala.retryTarget && hala.retryTarget.msgIdx === idx;
                const retryRes = hala.retryResult && hala.retryResult.msgIdx === idx ? hala.retryResult : null;

                return `
                  <div class="flex flex-col items-end gap-1.5">
                    <div class="flex items-end justify-end gap-2 w-full">
                      <div class="max-w-[82%] ${isZh ? 'bg-rose-600' : 'bg-indigo-600'} text-white rounded-2xl rounded-tr-xs px-4 py-2.5 text-sm font-semibold shadow-2xs">
                        ${esc(m.text || m.en)}
                      </div>
                      ${userAvatar ? `<img src="${esc(userAvatar)}" alt="Bạn" class="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0" />` : ''}
                    </div>

                    ${(m.scores || m.correction || m.betterWay || m.tip) ? `
                      <div class="hala-coach-card ${isGreat ? 'is-great' : ''}">
                        ${m.scores ? `
                          <div class="hala-score-row">
                            <span class="hala-score-pill">🗣️ Độ rõ ${m.scores.clarity}%</span>
                            <span class="hala-score-pill">📐 Ngữ pháp ${m.scores.grammar}%</span>
                            <span class="hala-score-pill">✨ Tự nhiên ${m.scores.natural}%</span>
                          </div>
                        ` : ''}
                        ${m.correction ? `<div>🔧 <b>Sửa nhanh:</b> ${esc(m.correction)}</div>` : ''}
                        ${m.betterWay ? `
                          <div>
                            ✨ <b>Nói tự nhiên như bản xứ:</b> <span class="font-bold">${esc(m.betterWay)}</span>
                            ${m.betterPinyin ? `<div class="text-[11px] font-semibold text-rose-600 mt-0.5">${esc(m.betterPinyin)}</div>` : ''}
                          </div>
                        ` : ''}
                        ${m.tip ? `<div>💡 ${esc(m.tip)}</div>` : ''}
                        ${retryTargetTxt ? `
                          <div class="flex flex-wrap items-center gap-1.5 pt-1">
                            ${m.coachSegments && m.coachSegments.length ? `
                              <button type="button" data-hala="replay-vi-fix" data-idx="${idx}" class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold">
                                🇻🇳 Nghe cô sửa giọng Việt
                              </button>
                            ` : ''}
                            <button type="button" data-hala="speak-msg" data-val="${esc(retryTargetTxt)}" class="px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-slate-200/80 text-[11px] font-bold text-slate-700">
                              🔊 Nghe câu chuẩn
                            </button>
                            <button type="button" data-hala="retry-say" data-idx="${idx}" data-val="${esc(retryTargetTxt)}" data-pinyin="${esc(m.betterPinyin || '')}" class="px-2.5 py-1 rounded-lg ${isRetryingThis ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-900 hover:bg-slate-800 text-white'} text-[11px] font-bold">
                              ${isRetryingThis ? '🎙️ Đang nghe bạn nói lại...' : '🎤 Thử nói lại (+5 XP)'}
                            </button>
                          </div>
                        ` : ''}
                        ${retryRes ? `
                          <div class="text-[11px] font-bold ${retryRes.pct >= 75 ? 'text-emerald-700' : 'text-amber-700'} pt-0.5">
                            ${retryRes.pct >= 75 ? '🎉' : '💪'} Lần nói lại của bạn (“${esc(retryRes.spoken)}”) khớp <b>${retryRes.pct}%</b>!
                          </div>
                        ` : ''}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
              ${ui.aiLoading ? `<div class="text-xs text-slate-400 italic pl-10 flex items-center gap-1.5">🐰 ${isZh ? 'Thỏ Tiểu Mỹ đang nghe và chấm câu...' : 'Thỏ Sarah đang phân tích & trả lời...'}</div>` : ''}
            </div>

            <!-- Rescue Suggestions + Input Bar -->
            <div class="hala-chat-footer p-3.5 border-t border-slate-100 bg-slate-50/60 space-y-2.5">
              ${lastAi && lastAi.suggestions && lastAi.suggestions.length ? `
                <div class="space-y-1.5">
                  <div class="text-[11px] font-bold text-slate-500 flex items-center justify-between">
                    <span>💡 Bí ý? Bấm 🔊 nghe trước rồi tập nói theo, hoặc bấm vào câu để trả lời nhanh:</span>
                  </div>
                  <div class="flex flex-wrap gap-1.5">
                    ${lastAi.suggestions.map(sg => {
                      const val = isZh ? (sg.zh || sg.text || '') : (sg.text || (typeof sg === 'string' ? sg : ''));
                      const py = isZh && sg.pinyin ? ` <span class="text-slate-400 font-normal">(${esc(sg.pinyin)})</span>` : '';
                      const viTitle = sg.vi ? `title="${esc(sg.vi)}"` : '';
                      return `
                        <div class="hala-sug-chip-wrap inline-flex items-center rounded-full bg-white border ${isZh ? 'border-rose-200' : 'border-indigo-200'} overflow-hidden shadow-2xs max-w-full" ${viTitle}>
                          <button type="button" data-hala="speak-msg" data-val="${esc(val)}" class="pl-2.5 pr-1.5 py-1.5 text-slate-500 hover:text-indigo-600 text-xs shrink-0" title="Nghe mẫu trước">🔊</button>
                          <button type="button" data-hala="send-suggest" data-val="${esc(val)}" class="pr-3 pl-1 py-1.5 text-xs font-semibold ${isZh ? 'text-rose-700 hover:bg-rose-50' : 'text-indigo-700 hover:bg-indigo-50'} text-left truncate">
                            ${esc(val)}${py}
                          </button>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="flex items-center gap-2 min-w-0">
                <button type="button" data-hala="mic" class="w-10 h-10 rounded-xl ${hala.phase === 'listening' ? 'bg-rose-600 text-white animate-pulse' : 'bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200'} flex items-center justify-center shrink-0" title="Bấm để nói bằng Micro">
                  <i data-lucide="${hala.phase === 'listening' ? 'square' : 'mic'}" class="w-4 h-4"></i>
                </button>
                <input type="text" id="ai-chat-input" value="${esc(ui.aiInput || '')}" placeholder="${isZh ? 'Nói Micro, gõ chữ Hán/Pinyin...' : 'Nói Micro hoặc gõ tiếng Anh...'}" class="flex-1 min-w-0 px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-indigo-500 outline-none text-sm" />
                <button type="button" data-hala="send" class="px-3 sm:px-4 py-2.5 rounded-xl ${isZh ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'} text-white text-sm font-bold flex items-center gap-1.5 shrink-0">
                  Gửi <i data-lucide="send" class="w-3.5 h-3.5"></i>
                </button>
              </div>
            </div>
          </section>`}
        </div>
      </div>
    `;

    // Mount Fullscreen Focus Overlay & Summary Report directly onto document.body
    // so they cover 100% of the viewport above the left sidebar and top bar!
    let portal = document.getElementById('hala-portal');
    if (!portal) {
      portal = document.createElement('div');
      portal.id = 'hala-portal';
      document.body.appendChild(portal);
    }
    portal.innerHTML = `${renderFocusOverlay(isZh, sc, lastAi, lastUser)}${renderReportModal(isZh)}`;

    if (typeof refreshIcons === 'function') refreshIcons();
    const scroller = document.getElementById('ai-chat-scroll');
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }

  // ==================== CLOCK UPDATER & PAGE LEAVE GUARD ====================
  function startClock() {
    if (hala.timerInterval) return;
    hala.timerInterval = setInterval(() => {
      if (typeof state === 'undefined' || state.mainNav !== 'tutor') {
        if (hala.phase !== 'idle' || hala.focusOverlay || hala.showReport) {
          stopTutorMedia(true, true);
        }
        return;
      }
      const clocks = document.querySelectorAll('.hala-call-clock');
      if (clocks.length) {
        const str = formatDuration(Date.now() - hala.callStartedAt);
        clocks.forEach(c => { c.textContent = str; });
      }
      const cds = document.querySelectorAll('.hala-call-countdown');
      if (cds.length) {
        const cdStr = formatCountdown(Date.now() - hala.callStartedAt);
        cds.forEach(c => { c.textContent = cdStr; });
      }
    }, 1000);
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'hala-report-backdrop') {
      hala.showReport = false;
      renderHalaTutor();
      return;
    }

    const btn = e.target.closest('[data-hala]');
    if (!btn) return;
    const act = btn.dataset.hala;
    const isZh = getLang() === 'zh';

    if (act === 'lang') {
      ui.aiLang = btn.dataset.val === 'zh' ? 'zh' : 'en';
      stopTutorMedia(true);
      const lessons = getCoachLessons(ui.aiLang);
      hala.coachLessonId = lessons.length ? lessons[0].id : null;
      hala.coachStepIdx = 0;
      hala.coachAttempt = null;
      hala.coachInput = '';
      initHalaScenario(getScenarios(ui.aiLang)[0].id, hala.mode === 'roleplay');
      if (typeof updateHeader === 'function') updateHeader();
      return;
    }
    if (act === 'mode') {
      stopTutorMedia(true);
      hala.mode = btn.dataset.val === 'roleplay' ? 'roleplay' : 'coach';
      renderHalaTutor();
      return;
    }
    if (act === 'toggle-vi-coach') {
      hala.viVoiceCoach = !hala.viVoiceCoach;
      if (typeof showToast === 'function') {
        showToast(hala.viVoiceCoach
          ? '🇻🇳 Đã bật: Cô Thỏ sẽ nói tiếng Việt để giảng bài và chỉ thẳng lỗi sai của bạn!'
          : 'Đã tắt giọng Việt: Cô Thỏ chỉ nói 100% ngoại ngữ.');
      }
      renderHalaTutor();
      return;
    }
    if (act === 'coach-lesson') {
      stopTutorMedia(true);
      hala.coachLessonId = btn.dataset.val;
      hala.coachStepIdx = 0;
      hala.coachAttempt = null;
      hala.coachInput = '';
      renderHalaTutor();
      if (ui.aiAutoSpeak) playCoachStepIntro(true);
      return;
    }
    if (act === 'coach-step') {
      stopTutorMedia(true);
      hala.coachStepIdx = Number(btn.dataset.idx) || 0;
      hala.coachAttempt = null;
      hala.coachInput = '';
      renderHalaTutor();
      return;
    }
    if (act === 'coach-next') {
      stopTutorMedia(true);
      const lesson = getCurrentCoachLesson();
      if (lesson && hala.coachStepIdx + 1 < lesson.steps.length) {
        hala.coachStepIdx += 1;
        hala.coachAttempt = null;
        hala.coachInput = '';
        renderHalaTutor();
        if (ui.aiAutoSpeak) playCoachStepIntro(true);
      }
      return;
    }
    if (act === 'coach-play-intro') {
      playCoachStepIntro(true);
      return;
    }
    if (act === 'coach-replay-feedback') {
      if (hala.coachAttempt && Array.isArray(hala.coachAttempt.segments)) {
        speakHalaSequence(hala.coachAttempt.segments, false);
      }
      return;
    }
    if (act === 'coach-submit-text') {
      const inp = document.getElementById('hala-coach-input');
      const val = inp ? inp.value : hala.coachInput;
      if (val && val.trim()) evaluateCoachAttempt(val.trim(), null);
      return;
    }
    if (act === 'replay-vi-fix') {
      const uMsg = (ui.aiMessages || [])[Number(btn.dataset.idx)];
      if (uMsg && Array.isArray(uMsg.coachSegments) && uMsg.coachSegments.length) {
        speakHalaSequence(uMsg.coachSegments, false);
      }
      return;
    }
    if (act === 'scenario') {
      initHalaScenario(btn.dataset.val, true);
      return;
    }
    if (act === 'mic') {
      hala.retryTarget = null;
      startHalaMic(false);
      return;
    }
    if (act === 'stop-speak') {
      stopTutorMedia(false);
      renderHalaTutor();
      return;
    }
    if (act === 'toggle-handsfree') {
      hala.handsFree = !hala.handsFree;
      hala.noSpeechStreak = 0;
      if (hala.handsFree) {
        ui.aiAutoSpeak = true;
        hala.focusOverlay = true;
        hala.overlayMenuOpen = false;
        if (!hala.callStartedAt) hala.callStartedAt = Date.now();
        renderHalaTutor();
        if (hala.mode === 'coach') {
          if (hala.phase === 'idle') startHalaMic(false);
        } else {
          const hasUserTurn = Array.isArray(ui.aiMessages) && ui.aiMessages.some(m => m.role === 'user');
          const lastAi = Array.isArray(ui.aiMessages) ? [...ui.aiMessages].reverse().find(m => m.role === 'ai') : null;
          if (!hasUserTurn && lastAi && hala.phase === 'idle') {
            speakHalaLine(lastAi.text || lastAi.en || '', isZh, hala.rate, true);
          } else if (hala.phase === 'idle') {
            startHalaMic(false);
          }
        }
      } else {
        stopTutorMedia(false);
        if (typeof showToast === 'function') showToast('Đã dừng cuộc gọi rảnh tay.');
        renderHalaTutor();
      }
      return;
    }
    if (act === 'toggle-focus') {
      hala.focusOverlay = !hala.focusOverlay;
      hala.overlayMenuOpen = false;
      renderHalaTutor();
      return;
    }
    if (act === 'exit-live-call') {
      hala.focusOverlay = false;
      hala.overlayMenuOpen = false;
      hala.handsFree = false;
      stopTutorMedia(false);
      renderHalaTutor();
      return;
    }
    if (act === 'toggle-overlay-menu') {
      hala.overlayMenuOpen = !hala.overlayMenuOpen;
      renderHalaTutor();
      return;
    }
    if (act === 'toggle-overlay-sub') {
      hala.overlayShowSub = !hala.overlayShowSub;
      hala.overlayMenuOpen = false;
      renderHalaTutor();
      return;
    }
    if (act === 'set-persona') {
      hala.personaId = btn.dataset.val || 'casual';
      const pObj = HALA_PERSONAS.find(x => x.id === hala.personaId);
      if (typeof showToast === 'function' && pObj) showToast(`🐰 Đã chuyển phong cách: ${pObj.label}`);
      renderHalaTutor();
      return;
    }
    if (act === 'cycle-rate') {
      hala.rate = hala.rate === 1.0 ? 0.75 : (hala.rate === 0.75 ? 1.15 : 1.0);
      renderHalaTutor();
      return;
    }
    if (act === 'toggle-accent') {
      state.settings = state.settings || {};
      if (isZh) {
        state.settings.zhAccent = state.settings.zhAccent === 'tw' ? 'cn' : 'tw';
      } else {
        state.settings.accent = state.settings.accent === 'uk' ? 'us' : 'uk';
      }
      if (typeof saveState === 'function') saveState();
      renderHalaTutor();
      return;
    }
    if (act === 'toggle-autospeak') {
      ui.aiAutoSpeak = !ui.aiAutoSpeak;
      if (!ui.aiAutoSpeak) stopTutorMedia(false);
      renderHalaTutor();
      return;
    }
    if (act === 'cycle-subtitle') {
      hala.subtitleMode = hala.subtitleMode === 'full' ? 'target_only' : (hala.subtitleMode === 'target_only' ? 'blind' : 'full');
      renderHalaTutor();
      return;
    }
    if (act === 'reveal-msg') {
      if (hala.subtitleMode === 'blind' && btn.dataset.id) {
        hala.revealedIds[btn.dataset.id] = !hala.revealedIds[btn.dataset.id];
        renderHalaTutor();
      }
      return;
    }
    if (act === 'speak-msg') {
      speakHalaLine(btn.dataset.val, isZh, hala.rate, false);
      return;
    }
    if (act === 'speak-slow') {
      speakHalaLine(btn.dataset.val, isZh, 0.72, false);
      return;
    }
    if (act === 'replay-last' || act === 'replay-slow') {
      const lastAi = [...(ui.aiMessages || [])].reverse().find(m => m.role === 'ai');
      if (lastAi) speakHalaLine(lastAi.text || lastAi.en || '', isZh, act === 'replay-slow' ? 0.72 : hala.rate, false);
      return;
    }
    if (act === 'retry-say') {
      hala.retryTarget = {
        msgIdx: Number(btn.dataset.idx),
        text: btn.dataset.val || '',
        pinyin: btn.dataset.pinyin || ''
      };
      startHalaMic(true);
      return;
    }
    if (act === 'send-suggest') {
      sendHalaMessage(btn.dataset.val || '');
      return;
    }
    if (act === 'send') {
      const inp = document.getElementById('ai-chat-input');
      sendHalaMessage(inp ? inp.value : ui.aiInput);
      return;
    }
    if (act === 'restart') {
      if (hala.mode === 'coach') {
        stopTutorMedia(true);
        hala.coachStepIdx = 0;
        hala.coachAttempt = null;
        hala.coachInput = '';
        hala.callStartedAt = Date.now();
        renderHalaTutor();
      } else {
        initHalaScenario(ui.aiScenarioId, false);
      }
      return;
    }
    if (act === 'open-report') {
      openCallReport();
      return;
    }
    if (act === 'close-report') {
      hala.showReport = false;
      renderHalaTutor();
      return;
    }
    if (act === 'speak-phrase') {
      const kp = hala.keyPhrases[Number(btn.dataset.idx)];
      if (kp) speakHalaLine(kp.text, isZh, hala.rate, false);
      return;
    }
    if (act === 'save-phrase') {
      const kp = hala.keyPhrases[Number(btn.dataset.idx)];
      if (kp) savePhraseToNotebook(kp.text, kp.pinyin, kp.vi, isZh);
      return;
    }
    if (act === 'save-key') {
      const inp = document.getElementById('ai-gemini-key-input');
      state.geminiApiKey = inp ? inp.value.trim() : '';
      if (typeof saveState === 'function') saveState();
      renderHalaTutor();
      if (typeof showToast === 'function') {
        showToast(state.geminiApiKey ? 'Đã lưu Gemini API Key! Thỏ Hala đã sẵn sàng đối đáp tự do.' : 'Đã xóa Key, dùng chế độ Thỏ Hala miễn phí.');
      }
      return;
    }
  });

  // Sync Enter key in chat & coach inputs
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target && e.target.id === 'ai-chat-input') {
      e.preventDefault();
      e.stopImmediatePropagation();
      sendHalaMessage(e.target.value);
    } else if (e.key === 'Enter' && e.target && e.target.id === 'hala-coach-input') {
      e.preventDefault();
      e.stopImmediatePropagation();
      if (e.target.value && e.target.value.trim()) evaluateCoachAttempt(e.target.value.trim(), null);
    } else if (e.key === 'Escape') {
      if (hala.showReport) { hala.showReport = false; renderHalaTutor(); }
      else if (hala.focusOverlay) { hala.focusOverlay = false; renderHalaTutor(); }
    }
  }, true);

  document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'ai-chat-input' && typeof ui !== 'undefined') {
      ui.aiInput = e.target.value;
    } else if (e.target && e.target.id === 'hala-coach-input') {
      hala.coachInput = e.target.value;
    }
  });

  startClock();

  window.NT_HALA_TUTOR = {
    render: renderHalaTutor,
    send: sendHalaMessage,
    stop: (micToo = true) => stopTutorMedia(micToo, true),
    openReport: openCallReport,
    toggleFocus: () => { hala.focusOverlay = !hala.focusOverlay; renderHalaTutor(); }
  };
})();
