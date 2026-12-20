/* ==================== NGUYỄN THÀNH AI GUIDED SPEAKING LESSONS (v68 — EN & ZH) ==================== */
window.HALA_COACH_LESSONS = {
  en: [
    {
      id: 'coach-en-cafe',
      icon: '☕',
      short: 'Gọi cà phê',
      title: 'Gọi đồ uống ở quán cà phê',
      level: 'A0 · Đời sống',
      desc: 'Tập nói 4 câu tự nhiên như người bản xứ khi gọi nước, chọn ít đá/đường và thanh toán.',
      steps: [
        {
          title: 'Bước 1 · Gọi món thật lịch sự',
          target: 'Could I have an iced coffee, please?',
          ipa: '/kʊd aɪ hæv ən aɪst ˈkɒfi pliːz/',
          vi: 'Cho mình một ly cà phê đá nhé?',
          introVi: "Bạn đang ở quán cà phê, mình thử gọi một ly cà phê đá nhé.",
          afterModelVi: "Bạn để ý âm cuối của “iced” rồi thử gọi món nhé.",
          pronTip: 'Nối nhẹ "Could I" (/kʊdaɪ/), bật âm cuối /t/ ở "iced" và /z/ ở "please".',
          focusWords: [
            { word: 'could', tipVi: 'chữ "could" đừng đọc âm lờ nhé, đọc gọn là khút thôi!' },
            { word: 'iced', tipVi: 'chữ "iced" có âm đuôi tờ rất quan trọng, đừng lướt thành "ai" nha!' },
            { word: 'coffee', tipVi: 'chữ "coffee" nhấn mạnh âm đầu "co", hạ giọng ở "fee" nhé!' },
            { word: 'please', tipVi: 'chữ "please" kéo nhẹ âm y rồi xì nhẹ âm đuôi zờ nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bi\s+want\b/i, voiceVi: "Bạn thử đổi “I want” thành “Could I have” để lời gọi món nghe nhẹ nhàng hơn nhé." },
            { pattern: /\bice\s+coffee\b/i, voiceVi: "Bản chép lời hiện là “ice”, bạn thử nhấn nhẹ âm cuối của “iced” trước từ “coffee” nhé." }
          ],
          praiseVi: "Bạn đã hỏi rất lịch sự, thử đổi cách mở lời khi gọi món mang đi nhé.",
          betterWay: "Could I get an iced coffee, please?"
        },
        {
          title: 'Bước 2 · Chọn ít đá và ít đường',
          target: 'With less ice and a little sugar, please.',
          ipa: '/wɪð les aɪs ænd ə ˈlɪtl ˈʃʊɡər pliːz/',
          vi: 'Cho mình ít đá và một chút đường nhé.',
          introVi: "Bạn muốn ít đá và một chút đường, mình dặn nhân viên thế nào nhỉ?",
          afterModelVi: "Bạn nói liền cụm chỉ lượng đường nhé.",
          pronTip: 'Âm /s/ cuối "less" và "ice", âm /ʃ/ cong môi ở "sugar".',
          focusWords: [
            { word: 'less', tipVi: 'chữ "less" nhớ xì nhẹ âm sờ ở cuối để không bị nhầm với "let" nhé!' },
            { word: 'little', tipVi: 'chữ "little" đọc nhẹ âm đầu "lit" rồi uốn lưỡi nhẹ chữ "tle" nha!' },
            { word: 'sugar', tipVi: 'chữ "sugar" đọc cong môi là "su-gờ", đừng đọc thành "xu-ga" nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bsmall\s+(ice|sugar)\b/i, voiceVi: "Khi muốn bớt đá hoặc đường, bạn dùng “less” thay cho “small” để nói về lượng nhé." }
          ],
          praiseVi: "Bạn nói rõ lượng đá và đường rồi, thử dùng một cụm ngắn hơn để gọi món nhé.",
          betterWay: "Less ice and just a bit of sugar, please."
        },
        {
          title: 'Bước 3 · Hỏi giá tiền tự nhiên',
          target: 'How much is that altogether?',
          ipa: '/haʊ mʌtʃ ɪz ðæt ˌɔːltəˈɡeðər/',
          vi: 'Tổng cộng hết bao nhiêu tiền vậy ạ?',
          introVi: "Bạn muốn biết tổng số tiền cần trả, nghe cách hỏi này nhé.",
          afterModelVi: "Bạn thử nhấn vào từ cuối câu nhé.",
          pronTip: 'Bật /tʃ/ ở "much", nhấn trọng âm ở "altogether" (/ɔːltəˈɡeðər/).',
          focusWords: [
            { word: 'much', tipVi: 'chữ "much" nhớ bật rõ âm chờ ở cuối nhé!' },
            { word: 'altogether', tipVi: 'chữ "altogether" chia làm 4 nhịp "ô-tơ-ghe-đờ", nhấn rõ vào "ghe" nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bhow\s+many\s+money\b/i, voiceVi: "Bạn đổi “how many” thành “how much” vì mình đang hỏi số tiền cần trả nhé." }
          ],
          praiseVi: "Bạn đã hỏi đúng tổng tiền, khi tính tại quầy bạn cũng có thể hỏi gọn thế này.",
          betterWay: "What's the total?"
        },
        {
          title: 'Bước 4 · Thanh toán thẻ & Cảm ơn',
          target: 'Can I pay by card? Thank you so much!',
          ipa: '/kæn aɪ peɪ baɪ kɑːrd θæŋk juː səʊ mʌtʃ/',
          vi: 'Mình trả bằng thẻ được không? Cảm ơn bạn nhiều lắm!',
          introVi: "Giờ mình hỏi xem quán có nhận thẻ rồi cảm ơn nhân viên nhé.",
          afterModelVi: "Bạn ngắt nhẹ giữa câu hỏi và lời cảm ơn nhé.",
          pronTip: 'Cụm cố định "pay by card", âm /θ/ đặt nhẹ đầu lưỡi giữa hai răng ở "Thank".',
          focusWords: [
            { word: 'card', tipVi: 'chữ "card" kéo nhẹ nguyên âm a dài và bật âm đờ cuối nhé!' },
            { word: 'thank', tipVi: 'chữ "thank" đặt nhẹ đầu lưỡi giữa hai răng rồi đẩy hơi ra, đừng đọc thành "thanh" tiếng Việt nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bthank\s+so\s+much\b/i, voiceVi: "Bạn thêm “you” sau “thank” để nói trọn lời cảm ơn rồi mới nhấn mạnh mức độ nhé." }
          ],
          praiseVi: "Bạn đã hỏi đúng cách thanh toán, thử hỏi thẳng xem quán có nhận thẻ không nhé.",
          betterWay: "Do you take cards? Thanks so much!"
        }
      ]
    },
    {
      id: 'coach-en-intro',
      icon: '👋',
      short: 'Giới thiệu',
      title: 'Tự giới thiệu & Bắt chuyện tự nhiên',
      level: 'A0 · Cơ bản',
      desc: 'Luyện 4 mẫu câu mở lời, giới thiệu quê quán, sở thích và hỏi lại đối phương.',
      steps: [
        {
          title: 'Bước 1 · Mở lời làm quen ấm áp',
          target: "Hi, I'm Minh. It's really nice to meet you!",
          ipa: '/haɪ aɪm mɪn ɪts ˈrɪəli naɪs tə miːt juː/',
          vi: 'Chào bạn, mình là Minh. Rất vui được gặp bạn!',
          introVi: "Mình vừa gặp nhau lần đầu, bạn thử giới thiệu tên và chào hỏi nhé.",
          afterModelVi: "Bạn để ý cách nối hai từ cuối câu nhé.",
          pronTip: 'Bật /s/ ở "It\'s" và "nice", giữ nhịp điệu vui vẻ.',
          focusWords: [
            { word: 'really', tipVi: 'chữ "really" đọc nhẹ là "ria-li", nhấn vào âm đầu nhé!' },
            { word: 'nice', tipVi: 'chữ "nice" nhớ xì rõ âm sờ cuối để không thành "nai" nhé!' },
            { word: 'meet', tipVi: 'chữ "meet" kéo dài âm y một chút rồi bật nhẹ chữ tờ nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bnice\s+meet\s+you\b/i, voiceVi: "Bạn thêm “to” giữa “nice” và “meet” để lời chào đúng cấu trúc nhé." }
          ],
          praiseVi: "Bạn đã giới thiệu đủ ý, thử rút gọn lời chào để nghe thân mật hơn nhé.",
          betterWay: "Hi, I'm Minh. Great to meet you!"
        },
        {
          title: 'Bước 2 · Giới thiệu quê quán',
          target: "I'm from Vietnam, and I love delicious food.",
          ipa: '/aɪm frəm ˌvjetˈnæm ænd aɪ lʌv dɪˈlɪʃəs fuːd/',
          vi: 'Mình đến từ Việt Nam, và mình mê đồ ăn ngon lắm.',
          introVi: "Bạn thử kể mình đến từ đâu và thích điều gì nhé.",
          afterModelVi: "Bạn nhấn âm giữa của từ chỉ đồ ăn ngon nhé.",
          pronTip: 'Không bỏ "am" trong "I\'m from", nhấn trọng âm "de-LI-cious".',
          focusWords: [
            { word: 'from', tipVi: 'chữ "from" khép môi cuối ở âm mờ nhẹ nha!' },
            { word: 'delicious', tipVi: 'chữ "delicious" đọc là "đi-LI-sợt", nhấn rõ vào âm giữa và xì nhẹ ở cuối nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bi\s+from\b/i, voiceVi: "Bạn thêm “am” sau “I” hoặc dùng dạng rút gọn “I’m” trước từ “from” nhé." }
          ],
          praiseVi: "Bạn đã nói rõ quê hương và sở thích, thử dùng một cách nói ngắn gọn hơn nhé.",
          betterWay: "I'm from Vietnam, and I love good food."
        },
        {
          title: 'Bước 3 · Nói về sở thích tự nhiên',
          target: 'In my free time, I really enjoy listening to music.',
          ipa: '/ɪn maɪ friː taɪm aɪ ˈrɪəli ɪnˈdʒɔɪ ˈlɪsnɪŋ tə ˈmjuːzɪk/',
          vi: 'Lúc rảnh rỗi, mình rất thích nghe nhạc.',
          introVi: "Mình cùng kể một việc bạn thích làm khi rảnh nhé.",
          afterModelVi: "Bạn nghe kỹ động từ đứng sau “enjoy” nhé.",
          pronTip: 'Cấu trúc chuẩn: enjoy + V-ing, luôn có giới từ "to" sau "listen".',
          focusWords: [
            { word: 'enjoy', tipVi: 'chữ "enjoy" nhấn vào âm hai "JOY", đọc là in-doi nhé!' },
            { word: 'listening', tipVi: 'chữ "listening" câm chữ tờ ở giữa, đọc mượt là "lít-xần-ning" nha!' },
            { word: 'music', tipVi: 'chữ "music" bật nhẹ âm cờ cuối chữ nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bvery\s+(like|enjoy)\b/i, voiceVi: "Bạn dùng “really” thay cho “very” ngay trước động từ diễn tả sở thích nhé." },
            { pattern: /\blisten\s+music\b/i, voiceVi: "Sau “enjoy” bạn dùng “listening” rồi thêm “to” trước từ chỉ loại nhạc nhé." }
          ],
          praiseVi: "Bạn dùng đúng cấu trúc nói về sở thích, thử kể bằng một cụm thân mật hơn nhé.",
          betterWay: "I love listening to music in my spare time."
        },
        {
          title: 'Bước 4 · Kéo dài câu chuyện bằng cách hỏi lại',
          target: 'What about you? How is your day going?',
          ipa: '/wɒt əˈbaʊt juː haʊ ɪz jɔːr deɪ ˈɡəʊɪŋ/',
          vi: 'Còn bạn thì sao? Ngày hôm nay của bạn thế nào?',
          introVi: "Sau khi kể về mình, bạn hỏi thăm người đối diện thế nào nhỉ?",
          afterModelVi: "Bạn thử ngừng một nhịp giữa hai câu hỏi nhé.",
          pronTip: 'Nối "What about" nhẹ nhàng, ngữ điệu thân thiện.',
          focusWords: [
            { word: 'about', tipVi: 'chữ "about" nhấn âm hai "BAO" và bật nhẹ âm tờ cuối nhé!' },
            { word: 'going', tipVi: 'chữ "going" đọc tròn "gâu-inh", đừng nuốt đuôi ing nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn biết cách hỏi lại rồi, thử dùng dạng rút gọn khi hỏi thăm bạn bè nhé.",
          betterWay: "And you? How's your day going?"
        }
      ]
    },
    {
      id: 'coach-en-mistakes',
      icon: '🔥',
      short: 'Sửa lỗi Việt-hóa',
      title: 'Sửa 4 lỗi phát âm & câu "Việt-hóa" kinh điển',
      level: 'A0–A2 · Thực chiến',
      desc: 'Đánh bay 4 lỗi người Việt hay mắc nhất: quên "to be", "very like", "go to home", thiếu âm cuối.',
      steps: [
        {
          title: 'Lỗi 1 · Không quên "am" trước tính từ',
          target: "I'm so excited to practice English today!",
          ipa: '/aɪm səʊ ɪkˈsaɪtɪd tə ˈpræktɪs ˈɪŋɡlɪʃ təˈdeɪ/',
          vi: 'Hôm nay mình rất hào hứng được luyện tiếng Anh!',
          introVi: "Hôm nay bạn hào hứng luyện tiếng Anh, mình diễn tả cảm xúc ấy nhé.",
          afterModelVi: "Bạn chú ý từ đứng ngay trước tính từ nhé.",
          pronTip: 'Luôn có "I\'m" trước tính từ; "excited" có 3 âm tiết /ɪkˈsaɪtɪd/.',
          focusWords: [
            { word: 'excited', tipVi: 'chữ "excited" đọc đủ 3 nhịp "ích-sai-tịt", đừng bỏ âm cuối "tịt" nha!' },
            { word: 'practice', tipVi: 'chữ "practice" nhấn âm đầu "PRAC" và xì nhẹ âm sờ cuối nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bi\s+(so\s+)?excited\b/i, voiceVi: "Bạn thêm “am” sau “I” để nối chủ ngữ với tính từ diễn tả cảm xúc nhé." }
          ],
          praiseVi: "Bạn đã diễn tả được sự hào hứng, thử cách nói thể hiện bạn rất mong chờ nhé.",
          betterWay: "I can't wait to practice English today!"
        },
        {
          title: 'Lỗi 2 · Bỏ "to" trước "home"',
          target: "I'm going home right after work.",
          ipa: '/aɪm ˈɡəʊɪŋ həʊm raɪt ˈɑːftər wɜːrk/',
          vi: 'Mình sẽ về nhà ngay sau giờ làm.',
          introVi: "Bạn định về nhà ngay sau giờ làm, mình nói kế hoạch đó nhé.",
          afterModelVi: "Bạn thử nói liền cụm chỉ việc về nhà nhé.",
          pronTip: 'Tuyệt đối không thêm "to" trước "home"; bật âm cuối /k/ ở "work".',
          focusWords: [
            { word: 'home', tipVi: 'chữ "home" khép môi tròn ở âm mờ cuối, đừng đọc thành "hôm" cụt nha!' },
            { word: 'work', tipVi: 'chữ "work" hơi cong lưỡi âm ơ dài rồi bật nhẹ âm cờ cuối nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bgoing\s+to\s+home\b/i, voiceVi: "Khi nói về nhà, bạn bỏ “to” và nói liền “going home” nhé." }
          ],
          praiseVi: "Bạn nói đúng cụm chỉ việc về nhà, thử đổi động từ khi kể kế hoạch với bạn bè nhé.",
          betterWay: "I'm heading home right after work."
        },
        {
          title: 'Lỗi 3 · Thay "very hard" bằng cách nói tây hơn',
          target: 'Speaking English is challenging, but really fun!',
          ipa: '/ˈspiːkɪŋ ˈɪŋɡlɪʃ ɪz ˈtʃælɪndʒɪŋ bʌt ˈrɪəli fʌn/',
          vi: 'Nói tiếng Anh có chút thử thách, nhưng mà rất vui!',
          introVi: "Bạn thử kể về một việc tuy khó nhưng rất thú vị nhé.",
          afterModelVi: "Bạn nhấn nhẹ hai ý đối lập nhé.",
          pronTip: 'Nhấn mạnh âm 1 của "CHAL-len-ging", nối nhẹ "English is".',
          focusWords: [
            { word: 'speaking', tipVi: 'chữ "speaking" nhớ bật nhẹ âm sờ đầu rồi mới tới pờ nhé!' },
            { word: 'challenging', tipVi: 'chữ "challenging" đọc là "cha-lần-dinh", nhấn mạnh âm đầu nha!' }
          ],
          commonMistakes: [
            { pattern: /\bvery\s+hard\b/i, voiceVi: "Bạn diễn đạt đúng ý rồi, thử thay “very hard” bằng một từ chỉ sự thử thách nhé." }
          ],
          praiseVi: "Bạn đã nối được hai ý đối lập, thử dùng một tính từ ngắn hơn khi trò chuyện nhé.",
          betterWay: "Speaking English is tough but a lot of fun!"
        },
        {
          title: 'Lỗi 4 · Không nuốt âm cuối /s/, /t/, /k/',
          target: 'Thanks for your help! It looks great.',
          ipa: '/θæŋks fɔːr jɔːr help ɪt lʊks ɡreɪt/',
          vi: 'Cảm ơn sự giúp đỡ của bạn! Trông tuyệt lắm.',
          introVi: "Bạn vừa được giúp đỡ, mình cảm ơn rồi khen thành quả nhé.",
          afterModelVi: "Bạn để ý âm cuối của “looks” nhé.",
          pronTip: 'Bật đủ phụ âm cuối: Thank-s, hel-p, look-s, grea-t.',
          focusWords: [
            { word: 'thanks', tipVi: 'chữ "thanks" có âm đuôi k-sờ cuối, nhớ xì rõ ra nhé!' },
            { word: 'help', tipVi: 'chữ "help" mím nhẹ môi bật hơi chữ pờ ở cuối nha!' },
            { word: 'looks', tipVi: 'chữ "looks" đi với "It" nên nhớ có âm sờ cuối nhé!' },
            { word: 'great', tipVi: 'chữ "great" bật nhẹ âm tờ cuối, đừng đọc thành "gờ-rây" không đuôi nha!' }
          ],
          commonMistakes: [
            { pattern: /\bit\s+look\s+great\b/i, voiceVi: "Với chủ ngữ “it”, bạn thêm đuôi “s” vào động từ “look” trong câu này nhé." }
          ],
          praiseVi: "Bạn vừa cảm ơn vừa khen rất đúng lúc, thử nói hai ý đó thân mật hơn nhé.",
          betterWay: "Thanks for helping out! It looks great."
        }
      ]
    },
    {
      id: 'coach-en-travel',
      icon: '🗺️',
      short: 'Du lịch & Đường đi',
      title: 'Hỏi đường & Du lịch tự tin',
      level: 'A1 · Du lịch',
      desc: '4 mẫu câu cứu nguy khi đi du lịch nước ngoài: hỏi đường, hỏi khoảng cách và xin nói chậm.',
      steps: [
        {
          title: 'Bước 1 · Mở lời hỏi đường lịch sự',
          target: 'Excuse me, how do I get to the train station?',
          ipa: '/ɪkˈskjuːz miː haʊ duː aɪ ɡet tə ðə treɪn ˈsteɪʃn/',
          vi: 'Xin lỗi, làm sao để đi tới nhà ga tàu hỏa ạ?',
          introVi: "Bạn cần tìm ga tàu, mình thử hỏi một người đi đường nhé.",
          afterModelVi: "Bạn dừng nhẹ sau lời xin phép nhé.",
          pronTip: 'Nối "Excuse me", nhấn trọng âm "STA-tion".',
          focusWords: [
            { word: 'excuse', tipVi: 'chữ "excuse" đọc là "ích-skiuz", đừng bỏ âm sờ ở giữa nha!' },
            { word: 'station', tipVi: 'chữ "station" đọc là "stây-sần", nhớ xì nhẹ âm sờ ở đầu nhé!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã biết mở lời lịch sự, thử nhờ người nghe chỉ đường bằng một cách khác nhé.",
          betterWay: "Excuse me, could you point me toward the train station?"
        },
        {
          title: 'Bước 2 · Hỏi khoảng cách đi bộ',
          target: 'Is it far to walk from here?',
          ipa: '/ɪz ɪt fɑːr tə wɔːk frəm hɪər/',
          vi: 'Từ đây đi bộ tới đó có xa không ạ?',
          introVi: "Bạn định đi bộ đến đó và muốn biết có xa không.",
          afterModelVi: "Bạn thử nối các từ trong cụm chỉ điểm xuất phát nhé.",
          pronTip: 'Câm chữ "l" trong "walk" (/wɔːk/), lên giọng cuối câu hỏi Có/Không.',
          focusWords: [
            { word: 'walk', tipVi: 'chữ "walk" câm chữ lờ nhé, đọc gọn là "uốc" có bật âm cờ nhẹ ở cuối!' },
            { word: 'far', tipVi: 'chữ "far" kéo dài âm a một chút và hơi cong lưỡi nhẹ nhé!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn hỏi đúng khoảng cách rồi, thử dùng danh từ chỉ quãng đi bộ cho gọn nhé.",
          betterWay: "Is it a long walk from here?"
        },
        {
          title: 'Bước 3 · Nhờ người bản xứ nói chậm lại',
          target: 'Sorry, could you speak a bit slower, please?',
          ipa: '/ˈsɒri kʊd juː spiːk ə bɪt ˈsləʊər pliːz/',
          vi: 'Xin lỗi, bạn nói chậm hơn một chút được không?',
          introVi: "Người chỉ đường nói hơi nhanh, bạn thử nhờ họ nói chậm lại nhé.",
          afterModelVi: "Bạn để ý cách ngắt sau lời xin lỗi nhé.",
          pronTip: 'Cụm "a bit slower" mềm mại hơn nhiều so với "speak slowly".',
          focusWords: [
            { word: 'speak', tipVi: 'chữ "speak" nhớ âm sờ đầu và bật âm cờ cuối nhé!' },
            { word: 'slower', tipVi: 'chữ "slower" đọc là "slâu-ờ", có đuôi "-er" nghĩa là chậm hơn nhé!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã nhờ rất lịch sự, thử rút gọn lời đề nghị khi đang trò chuyện nhé.",
          betterWay: "Sorry, could you slow down a little?"
        }
      ]
    },
    {
      id: 'coach-en-work',
      icon: '💼',
      short: 'Công sở & Phỏng vấn',
      title: 'Phỏng vấn & Giao tiếp công sở',
      level: 'A2 · Công sở',
      desc: '3 mẫu câu đắt giá khi giới thiệu kinh nghiệm, nêu điểm mạnh và cảm ơn nhà tuyển dụng.',
      steps: [
        {
          title: 'Bước 1 · Tự giới thiệu chuyên nghiệp',
          target: 'I have three years of experience in my field.',
          ipa: '/aɪ hæv θriː jɪərz əv ɪkˈspɪəriəns ɪn maɪ fiːld/',
          vi: 'Mình có ba năm kinh nghiệm trong lĩnh vực của mình.',
          introVi: "Trong buổi phỏng vấn, bạn thử nói mình có ba năm kinh nghiệm nhé.",
          afterModelVi: "Bạn nhớ dạng số nhiều sau số ba nhé.",
          pronTip: '"years" có âm /z/ số nhiều; "experience" không đếm được nên không thêm s.',
          focusWords: [
            { word: 'three', tipVi: 'chữ "three" thè nhẹ đầu lưỡi ra rồi kéo sang "ri" nhé, tránh đọc thành "tree"!' },
            { word: 'experience', tipVi: 'chữ "experience" đọc là "ích-spia-ri-ần-s", nhớ xì nhẹ âm sờ cuối nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bthree\s+year\b/i, voiceVi: "Bạn chuyển “year” sang số nhiều vì ở đây mình đang nói về ba năm nhé." }
          ],
          praiseVi: "Bạn đã nêu rõ số năm kinh nghiệm, thử kể về thời gian làm việc bằng một cách khác nhé.",
          betterWay: "I've worked in this field for three years."
        },
        {
          title: 'Bước 2 · Nêu điểm mạnh thuyết phục',
          target: 'My biggest strength is good communication and teamwork.',
          ipa: '/maɪ ˈbɪɡɪst streŋθ ɪz ɡʊd kəˌmjuːnɪˈkeɪʃn ænd ˈtiːmwɜːrk/',
          vi: 'Điểm mạnh lớn nhất của mình là giao tiếp tốt và làm việc nhóm.',
          introVi: "Bạn thử giới thiệu hai thế mạnh của mình khi làm việc cùng đồng nghiệp nhé.",
          afterModelVi: "Bạn nói chậm cụm chỉ kỹ năng giao tiếp nhé.",
          pronTip: 'Nhấn trọng âm "com-mu-ni-CA-tion", bật rõ "biggest".',
          focusWords: [
            { word: 'strength', tipVi: 'chữ "strength" đọc rõ "streng" rồi đẩy nhẹ hơi qua đầu lưỡi ở cuối nhé!' },
            { word: 'communication', tipVi: 'chữ "communication" đọc theo nhịp "cơ-miu-ni-CÂY-sần", nhấn rõ âm "CÂY" nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã nêu được hai thế mạnh, thử nói thẳng điều mình làm tốt trong công việc nhé.",
          betterWay: "I'm especially good at communicating and working with others."
        },
        {
          title: 'Bước 3 · Chốt phỏng vấn ấn tượng',
          target: 'Thank you for your time. I look forward to hearing from you!',
          ipa: '/θæŋk juː fɔːr jɔːr taɪm aɪ lʊk ˈfɔːrwərd tə ˈhɪərɪŋ frəm juː/',
          vi: 'Cảm ơn thời gian của bạn. Mình rất mong nhận được phản hồi từ bạn!',
          introVi: "Cuối buổi phỏng vấn, mình cảm ơn và bày tỏ mong muốn nhận phản hồi nhé.",
          afterModelVi: "Bạn chú ý dạng của động từ sau “look forward to” nhé.",
          pronTip: 'Cấu trúc vàng: look forward to + V-ing ("hearing").',
          focusWords: [
            { word: 'forward', tipVi: 'chữ "forward" đọc là "fo-uợt", nhấn âm đầu nha!' },
            { word: 'hearing', tipVi: 'nhớ dùng "hearing" có đuôi -ing sau "look forward to" nhé!' }
          ],
          commonMistakes: [
            { pattern: /\bforward\s+to\s+hear\b/i, voiceVi: "Bạn dùng “hearing” sau cụm “look forward to” để nói điều mình mong chờ nhé." }
          ],
          praiseVi: "Bạn kết thúc buổi phỏng vấn rất lịch sự, thử cách nói ngắn hơn mà vẫn trang trọng nhé.",
          betterWay: "Thank you for your time. I hope to hear from you soon."
        }
      ]
    }
  ],
  zh: [
    {
      id: 'coach-zh-milktea',
      icon: '🧋',
      short: 'Gọi trà sữa',
      title: 'Gọi trà sữa & Chọn đá đường chuẩn Trung',
      level: 'HSK 1 · Đời sống',
      desc: '4 bước gọi trà sữa cực tự nhiên: dùng đúng lượng từ 杯, chọn ít đá, ít đường và trả WeChat.',
      steps: [
        {
          title: 'Bước 1 · Gọi ly trà sữa (nhớ lượng từ 杯)',
          target: '我要一杯珍珠奶茶。',
          pinyin: 'Wǒ yào yì bēi zhēnzhū nǎichá.',
          vi: 'Cho mình một ly trà sữa trân châu.',
          introVi: "Bạn muốn gọi một ly trà sữa trân châu, nghe cách đếm ly nhé.",
          afterModelVi: "Bạn đọc liền cụm chỉ một ly nhé.",
          pronTip: 'Biến điệu 一 (yī → yì) trước thanh 1 杯 (bēi); nhớ đủ lượng từ 杯.',
          focusWords: [
            { word: '杯', tipVi: 'chữ 杯 (bēi — ly) đọc thanh 1 thật phẳng và cao nhé, đừng bỏ quên lượng từ này nha!' },
            { word: '珍珠', tipVi: '珍珠 (zhēnzhū — trân châu) cả hai chữ đều thanh 1 cao phẳng, cong lưỡi âm zh nhé!' },
            { word: '奶茶', tipVi: '奶茶 (nǎichá — trà sữa) chữ 奶 thanh 3 đi xuống rồi chữ 茶 thanh 2 bật hơi đi lên nha!' }
          ],
          commonMistakes: [
            { pattern: /一奶茶|一珍珠奶茶/, voiceVi: "Bạn thêm lượng từ chỉ ly ngay sau số một rồi mới nói tên đồ uống nhé." }
          ],
          praiseVi: "Bạn đã dùng đúng lượng từ chỉ ly, thêm lời nhờ để gọi món nhẹ nhàng hơn nhé.",
          betterWay: "请给我一杯珍珠奶茶。"
        },
        {
          title: 'Bước 2 · Dặn ít đá, ít đường, cảm ơn',
          target: '大杯，少冰，少糖，谢谢！',
          pinyin: 'Dà bēi, shǎo bīng, shǎo táng, xièxie!',
          vi: 'Ly lớn, ít đá, ít đường, cảm ơn!',
          introVi: "Bạn chọn ly lớn, ít đá và ít đường, mình nói từng ý nhé.",
          afterModelVi: "Bạn ngắt nhẹ sau mỗi yêu cầu nhé.",
          pronTip: 'Cong lưỡi âm sh trong 少 (shǎo), bật hơi t ở 糖 (táng).',
          focusWords: [
            { word: '大', tipVi: 'chữ 大 (dà) thanh 4 đọc dứt khoát từ cao xuống thấp nhé!' },
            { word: '少', tipVi: 'chữ 少 (shǎo) cong lưỡi và đọc thanh 3 xuống giọng nhẹ nhàng nha!' },
            { word: '糖', tipVi: 'chữ 糖 (táng — đường) nhớ bật hơi âm t và lên giọng thanh 2 nhé!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã dặn đủ ba ý, thử nói rõ mình muốn chọn cỡ ly nào trước nhé.",
          betterWay: "我要大杯的，少冰少糖，谢谢！"
        },
        {
          title: 'Bước 3 · Hỏi giá bao nhiêu tiền',
          target: '请问，一共多少钱？',
          pinyin: 'Qǐngwèn, yígòng duōshao qián?',
          vi: 'Xin hỏi tổng cộng bao nhiêu tiền ạ?',
          introVi: "Bây giờ bạn thử hỏi tổng số tiền của cả đơn nhé.",
          afterModelVi: "Bạn để ý cụm chỉ tổng số tiền nhé.",
          pronTip: 'Bật hơi rõ âm q trong 请 (qǐng) và 钱 (qián).',
          focusWords: [
            { word: '请问', tipVi: '请问 (qǐngwèn) bật hơi ở chữ qǐng thanh 3 rồi dứt khoát chữ wèn thanh 4 nhé!' },
            { word: '钱', tipVi: 'chữ 钱 (qián) bật hơi âm q và lên giọng thanh 2 như dấu sắc nhẹ nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã biết hỏi tổng tiền, khi ở quầy bạn có thể hỏi ngắn gọn hơn nhé.",
          betterWay: "一共多少钱呀？"
        },
        {
          title: 'Bước 4 · Thanh toán bằng WeChat',
          target: '我用微信支付，谢谢！',
          pinyin: 'Wǒ yòng Wēixìn zhīfù, xièxie!',
          vi: 'Mình thanh toán bằng WeChat, cảm ơn!',
          introVi: "Bạn muốn thanh toán bằng WeChat, mình báo với nhân viên nhé.",
          afterModelVi: "Bạn đọc liền tên ứng dụng nhé.",
          pronTip: '微信 (Wēixìn — WeChat), 支付 (zhīfù — thanh toán).',
          focusWords: [
            { word: '微信', tipVi: '微信 (Wēixìn) chữ Wēi thanh 1 ngang, chữ xìn thanh 4 xuống nhanh nhé!' },
            { word: '支付', tipVi: '支付 (zhīfù) cong lưỡi chữ zhī rồi dứt khoát chữ fù nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã nêu rõ cách thanh toán, thử đổi sang cách nói thường nghe ở cửa hàng nhé.",
          betterWay: "我用微信付钱，谢谢！"
        }
      ]
    },
    {
      id: 'coach-zh-intro',
      icon: '👋',
      short: 'Làm quen',
      title: 'Chào hỏi & Giới thiệu tiếng Trung',
      level: 'HSK 1 · Dễ nhất',
      desc: '3 câu vỡ lòng giúp bạn mở lời tự tin: chào hỏi, giới thiệu tên & nói sở thích.',
      steps: [
        {
          title: 'Bước 1 · Chào hỏi & giới thiệu tên',
          target: '你好，很高兴认识你！',
          pinyin: 'Nǐ hǎo, hěn gāoxìng rènshi nǐ!',
          vi: 'Xin chào, rất vui được làm quen với bạn!',
          introVi: "Bạn mới gặp một người bạn Trung Quốc, mình thử chào nhau nhé.",
          afterModelVi: "Bạn nghe nhịp câu sau lời chào nhé.",
          pronTip: 'Biến điệu 2 thanh 3: 你好 đọc thành ní hǎo; 认识 đọc rènshi (thanh nhẹ).',
          focusWords: [
            { word: '你好', tipVi: 'hai thanh 3 đi liền nên 你 đọc thành thanh 2 "ní" rồi mới xuống "hǎo" nhé!' },
            { word: '高兴', tipVi: '高兴 (gāoxìng) chữ gāo thanh 1 cao, chữ xìng thanh 4 xuống dứt khoát nha!' },
            { word: '认识', tipVi: '认识 (rènshi) cong lưỡi âm r, chữ shi đọc thanh nhẹ ngắn thôi nhé!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn chào hỏi rất đủ ý, thử đổi vị trí hai cụm để lời chào thêm thân mật nhé.",
          betterWay: "你好，认识你很高兴！"
        },
        {
          title: 'Bước 2 · Giới thiệu mình là người Việt',
          target: '我是越南人，刚开始学中文。',
          pinyin: 'Wǒ shì Yuènán rén, gāng kāishǐ xué Zhōngwén.',
          vi: 'Mình là người Việt Nam, mới bắt đầu học tiếng Trung.',
          introVi: "Bạn đến từ Việt Nam và mới bắt đầu học tiếng Trung, mình cùng giới thiệu nhé.",
          afterModelVi: "Bạn chú ý cụm diễn tả việc vừa mới bắt đầu nhé.",
          pronTip: '越南 (Yuènán — Việt Nam), 开始 (kāishǐ — bắt đầu, bật hơi k).',
          focusWords: [
            { word: '越南', tipVi: '越南 (Yuènán) chữ Yuè tròn môi rồi kéo xuống thanh 4, chữ nán lên giọng thanh 2 nhé!' },
            { word: '中文', tipVi: '中文 (Zhōngwén) cong lưỡi chữ Zhōng thanh 1 rồi lên giọng thanh 2 ở wén nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn giới thiệu được cả hai ý, thử nói mình đến từ Việt Nam theo cách khác nhé.",
          betterWay: "我来自越南，刚开始学中文。"
        },
        {
          title: 'Bước 3 · Nói sở thích với 很喜欢',
          target: '我很喜欢听音乐和看电影。',
          pinyin: 'Wǒ hěn xǐhuan tīng yīnyuè hé kàn diànyǐng.',
          vi: 'Mình rất thích nghe nhạc và xem phim.',
          introVi: "Bạn thử kể hai sở thích là nghe nhạc và xem phim nhé.",
          afterModelVi: "Bạn nghe vị trí của từ chỉ mức độ nhé.",
          pronTip: '很 luôn đứng trước 喜欢; 电影 (diànyǐng — phim ảnh).',
          focusWords: [
            { word: '喜欢', tipVi: '喜欢 (xǐhuan) đọc chữ xǐ thanh 3 rồi chữ huan thanh nhẹ nhé!' },
            { word: '音乐', tipVi: '音乐 (yīnyuè — âm nhạc) chữ yīn thanh 1, chữ yuè tròn môi xuống thanh 4 nha!' }
          ],
          commonMistakes: [
            { pattern: /喜欢很/, voiceVi: "Bạn đưa từ chỉ mức độ lên trước động từ chỉ sở thích để câu đúng trật tự nhé." }
          ],
          praiseVi: "Bạn đã nối đúng hai sở thích, thử tách thành hai vế để nhấn mạnh cả hai nhé.",
          betterWay: "我很喜欢听音乐，也很喜欢看电影。"
        }
      ]
    },
    {
      id: 'coach-zh-mistakes',
      icon: '🎵',
      short: 'Sửa lỗi Việt-hóa',
      title: 'Sửa 3 lỗi câu "Việt-hóa" tiếng Trung kinh điển',
      level: 'HSK 1–2 · Thực chiến',
      desc: 'Tránh 3 lỗi người Việt hay mắc nhất: 没有 (không nói 不有), 去哪里 (không nói 哪里去), 很喜欢.',
      steps: [
        {
          title: 'Lỗi 1 · Phủ định của 有 luôn là 没有',
          target: '对不起，我今天没有时间。',
          pinyin: 'Duìbuqǐ, wǒ jīntiān méiyǒu shíjiān.',
          vi: 'Xin lỗi, hôm nay mình không có thời gian.',
          introVi: "Hôm nay bạn không có thời gian, mình từ chối sao cho nhẹ nhàng nhỉ?",
          afterModelVi: "Bạn chú ý cách diễn tả ý không có nhé.",
          pronTip: 'Luôn dùng 没有 (méiyǒu), tuyệt đối không nói 不有.',
          focusWords: [
            { word: '没有', tipVi: '没有 (méiyǒu) chữ méi thanh 2 đi lên rồi chữ yǒu thanh 3 đi xuống nhé!' },
            { word: '时间', tipVi: '时间 (shíjiān — thời gian) cong lưỡi chữ shí thanh 2 rồi chữ jiān thanh 1 ngang cao nha!' }
          ],
          commonMistakes: [
            { pattern: /不有/, voiceVi: "Khi nói không có, bạn dùng “méi” trước “yǒu” vì đây là cách phủ định sự sở hữu nhé." }
          ],
          praiseVi: "Bạn đã nói rõ lý do, thử một cách xin lỗi thân mật hơn khi từ chối lời rủ nhé.",
          betterWay: "不好意思，我今天没空。"
        },
        {
          title: 'Lỗi 2 · Động từ đi trước địa điểm (去哪里)',
          target: '明天你想去哪里玩？',
          pinyin: 'Míngtiān nǐ xiǎng qù nǎlǐ wán?',
          vi: 'Ngày mai bạn muốn đi đâu chơi?',
          introVi: "Ngày mai bạn muốn rủ người khác đi chơi, mình hỏi địa điểm nhé.",
          afterModelVi: "Bạn chú ý vị trí của động từ chỉ di chuyển nhé.",
          pronTip: '去 (qù) môi tròn bật hơi + 哪里 (nǎlǐ — ở đâu).',
          focusWords: [
            { word: '去', tipVi: 'chữ 去 (qù) chu tròn môi, bật hơi nhẹ và hạ giọng thanh 4 dứt khoát nhé!' },
            { word: '哪里', tipVi: '哪里 (nǎlǐ) thanh 3 + thanh 3 biến điệu thành "ná lǐ" nha!' }
          ],
          commonMistakes: [
            { pattern: /哪里去/, voiceVi: "Bạn đặt động từ chỉ việc đi trước từ hỏi địa điểm để câu nghe tự nhiên hơn nhé." }
          ],
          praiseVi: "Bạn đã hỏi rõ địa điểm, thử đưa chủ ngữ lên trước từ chỉ thời gian nhé.",
          betterWay: "你明天想去哪儿玩？"
        },
        {
          title: 'Lỗi 3 · Hỏi giá & Mặc cả tự nhiên',
          target: '这件衣服太贵了，可以便宜一点吗？',
          pinyin: 'Zhè jiàn yīfu tài guì le, kěyǐ piányi yìdiǎn ma?',
          vi: 'Cái áo này đắt quá, có thể rẻ hơn chút không?',
          introVi: "Bạn thích một món đồ nhưng giá hơi cao, mình thử xin giảm giá nhé.",
          afterModelVi: "Bạn dừng nhẹ trước phần hỏi giảm giá nhé.",
          pronTip: '便宜 đọc piányi (rẻ, bật hơi p), lượng từ áo là 件 (jiàn).',
          focusWords: [
            { word: '件', tipVi: 'chữ 件 (jiàn) là lượng từ của áo, nhớ đừng quên giữa 这 và 衣服 nhé!' },
            { word: '便宜', tipVi: '便宜 (piányi — rẻ) nhớ bật hơi mạnh âm p ở đầu chữ "pián" nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn đã biết hỏi giảm giá, thử nói giá hơi cao để lời mặc cả nhẹ nhàng hơn nhé.",
          betterWay: "这件衣服有点贵，能便宜一点吗？"
        }
      ]
    },
    {
      id: 'coach-zh-travel',
      icon: '🏮',
      short: 'Hỏi đường TQ',
      title: 'Hỏi đường & Du lịch Trung Quốc',
      level: 'HSK 2 · Du lịch',
      desc: '3 mẫu câu đi lại thiết yếu: hỏi trạm tàu điện ngầm, hỏi thời gian đi bộ và cảm ơn.',
      steps: [
        {
          title: 'Bước 1 · Hỏi vị trí tàu điện ngầm',
          target: '请问，地铁站在哪里？',
          pinyin: 'Qǐngwèn, dìtiězhàn zài nǎlǐ?',
          vi: 'Xin hỏi, trạm tàu điện ngầm ở đâu ạ?',
          introVi: "Bạn cần tìm ga tàu điện ngầm, mình thử hỏi người đi đường nhé.",
          afterModelVi: "Bạn nhớ lời xin phép ở đầu câu nhé.",
          pronTip: '地铁站 (dìtiězhàn — trạm tàu điện ngầm), 在哪里 (ở đâu).',
          focusWords: [
            { word: '地铁', tipVi: '地铁 (dìtiě) chữ dì thanh 4, chữ tiě bật hơi thanh 3 nhé!' },
            { word: '哪里', tipVi: '哪里 (nǎlǐ) nhớ đọc biến điệu thanh 2 + thanh 3 thành "ná lǐ" nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn hỏi vị trí ga rất lịch sự, thử dùng cách hỏi địa điểm ngắn hơn nhé.",
          betterWay: "请问，地铁站在哪儿？"
        },
        {
          title: 'Bước 2 · Hỏi đi bộ mất bao lâu',
          target: '从这里走路要多久？',
          pinyin: 'Cóng zhèlǐ zǒulù yào duō jiǔ?',
          vi: 'Từ đây đi bộ mất bao lâu ạ?',
          introVi: "Bạn thử hỏi đi bộ từ chỗ mình đứng thì mất bao lâu nhé.",
          afterModelVi: "Bạn chú ý cụm hỏi khoảng thời gian ở cuối câu nhé.",
          pronTip: '从 (cóng — bật hơi c), 走路 (zǒulù — đi bộ), 多久 (duō jiǔ — bao lâu).',
          focusWords: [
            { word: '从', tipVi: 'chữ 从 (cóng) nhớ bật hơi mạnh âm c và lên giọng thanh 2 nhé!' },
            { word: '多久', tipVi: '多久 (duō jiǔ) chữ duō thanh 1 cao, chữ jiǔ thanh 3 xuống trầm nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn hỏi đúng thời gian đi bộ rồi, thử dùng một cụm khác để hỏi bao lâu nhé.",
          betterWay: "从这儿走过去要多长时间？"
        },
        {
          title: 'Bước 3 · Cảm ơn người chỉ đường thật ấm áp',
          target: '太谢谢你了，你真热心！',
          pinyin: 'Tài xièxie nǐ le, nǐ zhēn rèxīn!',
          vi: 'Cảm ơn bạn nhiều lắm, bạn thật nhiệt tình!',
          introVi: "Có người vừa tận tình chỉ đường, mình thử nói lời cảm ơn nhé.",
          afterModelVi: "Bạn thử ngắt một nhịp trước lời khen nhé.",
          pronTip: '热心 (rèxīn — nhiệt tình, tốt bụng).',
          focusWords: [
            { word: '谢谢', tipVi: '谢谢 (xièxie) chữ đầu thanh 4, chữ sau đọc thanh nhẹ ngắn gọn nhé!' },
            { word: '热心', tipVi: '热心 (rèxīn) cong lưỡi chữ rè thanh 4 rồi xīn thanh 1 ngang cao nha!' }
          ],
          commonMistakes: [],
          praiseVi: "Bạn cảm ơn và khen rất đúng lúc, thử đảo hai ý để nhấn mạnh sự nhiệt tình nhé.",
          betterWay: "你真热心，太感谢你了！"
        }
      ]
    }
  ]
};
