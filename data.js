/* ============================================================
   文化习惯卡 / Culture Habits Cards
   Curated bilingual dataset — 8 regions x 7 entries.
   All entries are descriptive ("locals usually..."), not
   prescriptive stereotypes. Curated by hand, not AI-generated
   at runtime, so the app works offline.
   ============================================================ */
window.CULTURE_DATA = {
  cn: {
    flag: '🇨🇳',
    zh: '中国大陆',
    en: 'Mainland China',
    items: [
      {
        emoji: '🎁', tag: { zh: '送礼', en: 'Gifting' },
        zh: { t: '钟表不适合当礼物', d: '送朋友礼物时，避开钟表、伞、梨。', w: '“送钟”与“送终”同音；伞听起来像“散”，梨像“离”，都像在祝愿分离。' },
        en: { t: 'Clocks land badly as gifts', d: 'Avoid clocks, umbrellas and pears as gifts.', w: '“Song zhong” (gifting a clock) sounds like “attending a funeral”. Umbrella sounds like parting, pear like separation.' }
      },
      {
        emoji: '🥢', tag: { zh: '餐桌', en: 'Table manners' },
        zh: { t: '筷子别插在饭里', d: '吃完把筷子平放在筷架或碗边。', w: '筷子直立插在饭里，形状像葬礼上给逝者的香，被视为不祥。' },
        en: { t: 'No chopsticks standing in rice', d: 'Rest chopsticks flat on a rest or across the bowl.', w: 'Upright sticks in rice mirror funeral incense offered to the dead.' }
      },
      {
        emoji: '🍵', tag: { zh: '致谢', en: 'Saying thanks' },
        zh: { t: '倒茶时敲两下桌子', d: '别人为你倒茶，用食指和中指轻敲桌面两三下。', w: '相传源自乾隆微服下江南，随从以“叩指”代替叩头；今天它就是一句不出声的“谢谢”。' },
        en: { t: 'Tap the table to thank the pourer', d: 'Tap two fingers on the table two or three times.', w: 'Legend traces it to Emperor Qianlong travelling incognito; tapping replaced kowtowing. Today it is a silent “thank you”.' }
      },
      {
        emoji: '🔢', tag: { zh: '数字', en: 'Numbers' },
        zh: { t: '楼层房号避开 4', d: '礼金、楼层、房号尽量避开 4；6、8、9 受欢迎。', w: '四与“死”谐音；八像“发”，九像“久”，数字在汉语里自带祝福或忌讳。' },
        en: { t: 'Skip the number 4', d: 'Avoid 4 in amounts, floors and room numbers; 6, 8 and 9 are welcome.', w: 'Si (4) sounds like death; ba (8) like prospering, jiu (9) like “for good”.' }
      },
      {
        emoji: '🧧', tag: { zh: '红包', en: 'Red envelopes' },
        zh: { t: '喜事红，丧事白', d: '喜事用红色信封，丧事用白或素色信封；吉利场合礼金给双数更稳妥。', w: '颜色在这里直接对应吉与凶。信封颜色用错，比金额给错更尴尬。' },
        en: { t: 'Red for joy, white for mourning', d: 'Red envelopes for celebrations, white or plain for funerals; even amounts are safer for happy occasions.', w: 'Colour maps straight onto auspicious versus mourning. The wrong envelope is more awkward than the wrong amount.' }
      },
      {
        emoji: '🐟', tag: { zh: '餐桌', en: 'Table manners' },
        zh: { t: '吃鱼不要翻面', d: '吃完一面，把中间的鱼骨挑出来，而不是整条翻过来。', w: '“翻鱼”让人联想到“翻船”，沿海和船家尤其忌讳。' },
        en: { t: 'Do not flip the fish over', d: 'Lift out the backbone instead of turning the whole fish.', w: 'Flipping a fish evokes capsizing a boat — strongly avoided in coastal and fishing families.' }
      },
      {
        emoji: '👉', tag: { zh: '肢体', en: 'Body language' },
        zh: { t: '指人用整只手', d: '指方向用整只手，或抬一下下巴。', w: '食指指人在汉语语境里带着指责的意味，等于把对方当成被批评的对象。' },
        en: { t: 'Point with an open hand', d: 'Use a flat hand or a lift of the chin.', w: 'A single pointing finger reads as accusation.' }
      },
      {
        emoji: '🧹', tag: { zh: '节日', en: 'Festival' }, scope: { zh: '春节头几天', en: 'First days of the New Year' },
        zh: { t: '初一不扫地', d: '初一前后别扫地、别倒垃圾，也别说晦气话。', w: '旧俗认为新年头几天的尘土是“财气”，扫出去等于把好运扫走。' },
        en: { t: 'No sweeping on day one', d: 'Skip sweeping, binning and unlucky words in the first days.', w: 'The dust of the new year is stored-up fortune; sweeping it out sweeps luck away.' }
      },
      {
        emoji: '🍜', tag: { zh: '生日', en: 'Birthday' }, scope: { zh: '生日饭桌', en: 'Birthday table' },
        zh: { t: '长寿面不要咬断', d: '生日那碗面尽量整根吃。', w: '面条越长越象征长寿绵长，咬断在长辈眼里像把寿命剪短。' },
        en: { t: 'Do not bite the long-life noodle', d: 'Eat it in one continuous strand where you can.', w: 'Long noodles stand for a long life; breaking them cuts it short.' }
      },
      {
        emoji: '🧧', tag: { zh: '红包', en: 'Red envelopes' }, scope: { zh: '拜年 / 收礼', en: 'Receiving a red envelope' },
        zh: { t: '红包不要当面拆', d: '先道谢收好，等主人不在场再看。', w: '当面拆容易被读成急着数钱，重点在心意而不是金额。' },
        en: { t: 'Do not open it in front of the giver', d: 'Thank them, pocket it, look later.', w: 'Opening it on the spot reads as counting the money.' }
      },
      {
        emoji: '🍵', tag: { zh: '待客', en: 'Hosting' }, scope: { zh: '倒茶倒酒', en: 'Pouring drinks' },
        zh: { t: '茶七分满，酒要斟满', d: '给别人倒茶别倒满，倒酒反而要满。', w: '茶满烫手且不便端，被说成“欺客”；酒满则代表诚意。' },
        en: { t: 'Tea seven-tenths, wine to the brim', d: 'Never fill a tea cup; do fill a wine glass.', w: 'A full tea cup is too hot to hold; a full wine glass signals sincerity.' }
      },
      {
        emoji: '🥣', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '等菜时', en: 'Waiting for food' },
        zh: { t: '碗不拿来敲', d: '等菜时把筷子放下，别敲碗沿。', w: '敲碗是旧时乞讨的动作，也像是在催主人。' },
        en: { t: 'Bowls are not drummed on', d: 'Put the chopsticks down while you wait.', w: 'Tapping a bowl is the old beggar gesture and sounds like hurrying the host.' }
      },
      {
        emoji: '🪑', tag: { zh: '座次', en: 'Seating' }, scope: { zh: '聚餐 / 宴请', en: 'Dinner parties' },
        zh: { t: '面对门的位子让给长辈', d: '把正对门口、视野最好的位置留给最年长的人。', w: '这就是传统座次里的“上座”，主动让座是最省事的尊重。' },
        en: { t: 'Give the head seat to the eldest', d: 'That is the seat facing the door.', w: 'Offering it is the cheapest way to show respect.' }
      },
      {
        emoji: '📱', tag: { zh: '线上', en: 'Online' }, scope: { zh: '微信沟通', en: 'WeChat messages' },
        zh: { t: '开口先说事', d: '第一句就说清：谁、什么事、要对方做什么、什么时候要。', w: '只问「在吗」等于让对方先承诺，而对方还不知道要承诺什么。' },
        en: { t: 'Messages open with the request', d: 'Put the whole request in the first message.', w: 'It asks for commitment before saying what the commitment is for.' }
      },
      {
        emoji: '🍻', tag: { zh: '饭局', en: 'Banquets' }, scope: { zh: '敬酒', en: 'Toasting' },
        zh: { t: '敬酒时杯沿压低', d: '向长辈或上级敬酒，让自己的杯沿略低于对方。', w: '杯沿高度就是尊卑刻度，低一点是“把自己放低”。' },
        en: { t: 'Lower your glass rim when toasting upward', d: 'Keep the rim slightly below theirs.', w: 'Rim height draws the hierarchy in one gesture.' }
      },
      {
        emoji: '📚', tag: { zh: '考试季', en: 'Exam season' }, scope: { zh: '送礼给考生', en: 'Gifting a student' },
        zh: { t: '考生不收「书」', d: '礼物避开书，笔记本、笔都比书安全。', w: '“书”与“输”同音，在输赢分明的考试里特别犯忌。' },
        en: { t: 'Books are not given to exam takers', d: 'Notebooks and pens are safe.', w: 'Shu (book) sounds like shu (lose).' }
      },
      {
        emoji: '🕯️', tag: { zh: '丧事', en: 'Funerals' }, scope: { zh: '白事', en: 'Funeral contributions' },
        zh: { t: '白事的礼金不要事后补', d: '得知消息时随礼或到场，错过了就别再转账补上。', w: '丧事讲究一次了结，事后补礼在传统里像是又把不幸提了一次。' },
        en: { t: 'Never send a funeral contribution late', d: 'Give it when you hear, or attend.', w: 'Funeral rites settle once; a late gift re-opens the loss.' }
      },
      {
        emoji: '🍲', tag: { zh: '做客', en: 'Being hosted' }, scope: { zh: '家宴', en: 'Home dinner' },
        zh: { t: '主人夹的菜要接', d: '接下并吃一点，实在不吃可以少吃，别直接推回。', w: '夹菜是热情的表示，推回去等于拒绝这份好意。' },
        en: { t: 'Accept the food the host serves you', d: 'Take it and eat a little.', w: 'Serving you is the hospitality itself.' }
      },
      {
        emoji: '🔴', tag: { zh: '习俗', en: 'Custom' }, scope: { zh: '生肖年', en: 'Your zodiac year' },
        zh: { t: '本命年穿点红', d: '朋友本命年时，红袜子、红绳这类小东西很受用。', w: '传统认为本命年犯太岁，红色用来压住不顺。' },
        en: { t: 'Wear red in your zodiac year', d: 'Red socks or a red cord make a welcome gift.', w: 'The zodiac year is thought unlucky; red offsets it.' }
      },
      {
        emoji: '🌕', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '中秋', en: 'Mid-Autumn' },
        zh: { t: '月饼整盒送，别拆开单送', d: '送月饼整盒提过去，不要从盒里拿两个。', w: '成盒成双对应团圆，散装像随手分剩下的。' },
        en: { t: 'Gift mooncakes by the box', d: 'Never hand over two from an opened box.', w: 'A full box stands for reunion; loose ones look like leftovers.' }
      },
      {
        emoji: '🚪', tag: { zh: '居家', en: 'At home' }, scope: { zh: '进别人家', en: 'Entering a home' },
        zh: { t: '进门换鞋', d: '门口一般有拖鞋，袜子别太随便。', w: '室内地面是坐卧的地方，鞋被视为带进外面的脏。' },
        en: { t: 'Shoes off at the door', d: 'Slippers are usually waiting.', w: 'Indoor floors are sat on; shoes bring the street in.' }
      },
      {
        emoji: '💐', tag: { zh: '探病', en: 'Hospital visits' }, scope: { zh: '探病', en: 'Visiting the sick' },
        zh: { t: '探病别送纯白花束', d: '选明亮颜色或直接送水果。', w: '纯白花束在这里与丧礼、吊唁直接相连。' },
        en: { t: 'Avoid all-white bouquets', d: 'Go for bright flowers or fruit.', w: 'White bouquets belong to funerals here.' }
      },
      {
        emoji: '🍎', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '送水果', en: 'Giving fruit' },
        zh: { t: '水果有寓意', d: '苹果（平安）、橙子（吉）都稳妥；探病不送梨，也不送整串的香蕉。', w: '梨与“离”同音；成串的东西让人联想到“一串接一串地生病”。' },
        en: { t: 'Fruit carries meaning', d: 'Apples and oranges are safe; no pears for hospital visits.', w: 'Pear sounds like separation, and bunches suggest illness that keeps coming.' }
      },
      {
        emoji: '🧧', tag: { zh: '节日', en: 'Festival' }, scope: { zh: '春节布置', en: 'New Year decorations' },
        zh: { t: '「福」字倒着贴', d: '门上贴斗方时上下颠倒，寓意“福到”。', w: '“倒”与“到”同音，这个错字是有意的。' },
        en: { t: 'Hang the 福 character upside down', d: 'On doors, deliberately inverted.', w: 'Dao (upside down) sounds like dao (arrives): fortune arriving.' }
      },
      {
        emoji: '🥢', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '放下筷子时', en: 'Putting chopsticks down' },
        zh: { t: '筷子别横架在碗上', d: '平放在筷架、盘边或桌上。', w: '横架在碗口像给亡者上供的摆法。' },
        en: { t: 'Do not lay chopsticks across the bowl', d: 'Use a rest, the plate edge, or the table.', w: 'Sticks laid across a bowl mirror offerings to the dead.' }
      },
      {
        emoji: '🍵', tag: { zh: '待客', en: 'Hosting' }, scope: { zh: '客人还在时', en: 'While guests are there' },
        zh: { t: '茶凉了要换新的', d: '客人杯里茶凉了，续热的或换一杯。', w: '凉茶待客显得敷衍，换茶是最简单的照顾。' },
        en: { t: 'Refresh tea that has gone cold', d: 'Top up with hot, or brew fresh.', w: 'Cold tea reads as neglect.' }
      },
      {
        emoji: '📞', tag: { zh: '沟通', en: 'Communication' }, scope: { zh: '接电话', en: 'Answering the phone' },
        zh: { t: '接起来先说「喂，你好」', d: '别一接就讲事情。', w: '开场那半秒是确认对方身份与关系的空间。' },
        en: { t: 'Open with a greeting on the phone', d: 'Do not start with the request.', w: 'The first half second establishes who is speaking.' }
      },
      {
        emoji: '🚗', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '打车 / 乘车', en: 'Taxis and cars' },
        zh: { t: '后排右侧让给长辈', d: '打车或别人开车时，右后座让给长辈或客人，自己坐副驾或左后侧。', w: '右后座靠路边、下车最安全，是乘车礼仪里的「上座」；副驾通常是同行者或帮忙付车费的人坐的。' },
        en: { t: 'Give the back right seat to elders', d: 'In a taxi or a borrowed car, the older guest takes the back right; you take the front or the left side.', w: 'It is the seat that opens onto the kerb, and the head seat in taxi etiquette; the front seat belongs to the helper.' }
      },
      {
        emoji: '💬', tag: { zh: '沟通', en: 'Communication' }, scope: { zh: '当众场合', en: 'In front of others' },
        zh: { t: '纠正别人在私下', d: '有错私下拉到一边说，或干脆先放过。', w: '当众指错会让人“下不来台”，代价远大于那个错误的本身。' },
        en: { t: 'Corrections happen in private', d: 'Take them aside, or let it go.', w: 'Public correction costs the person face, which is a bigger price than the mistake.' }
      },
      {
        emoji: '🎊', tag: { zh: '婚礼', en: 'Weddings' }, scope: { zh: '随份子', en: 'Cash gifts at weddings' },
        zh: { t: '份子钱要记账', d: '送出去的礼金记下来，日后对方会按数回礼。', w: '份子钱是长期往来账，不是一次性的红包。' },
        en: { t: 'Keep a record of wedding money', d: 'It is expected to be returned in kind later.', w: 'It is a running ledger between families, not a one-off gift.' }
      },
      {
        emoji: '🎁', tag: { zh: '拜年', en: 'New Year visits' }, scope: { zh: '春节走亲戚', en: 'New Year visits' },
        zh: { t: '拜年不要空手上门', d: '带水果、礼盒或酒，进门先给长辈。', w: '空手上门不是客气问题，是让对方没法回礼。' },
        en: { t: 'Never arrive empty-handed', d: 'Fruit, a gift box or wine; hand it to the elders first.', w: 'Arriving empty leaves the host nothing to reciprocate.' }
      }
    ]
  },

  jp: {
    flag: '🇯🇵',
    zh: '日本',
    en: 'Japan',
    items: [
      {
        emoji: '🥢', tag: { zh: '餐桌', en: 'Table manners' },
        zh: { t: '筷子不能互传、不能插饭', d: '给别人夹菜时放在小碟里；筷子平放，不插在饭上。', w: '这两种动作都出现在日本葬礼的仪式里，餐桌上出现会立刻让人想起丧事。' },
        en: { t: 'Never pass food chopstick to chopstick', d: 'Set food on a small plate; lay chopsticks down, never upright in rice.', w: 'Both gestures belong to Japanese funeral rites.' }
      },
      {
        emoji: '💳', tag: { zh: '商务', en: 'Business' },
        zh: { t: '名片要双手接', d: '双手接过，先看清内容，别当场塞进口袋或在上面写字。', w: '名片被视为对方的“分身”，接收的姿势就是尊重的程度。' },
        en: { t: 'Receive a business card with both hands', d: 'Take it with both hands, read it, do not pocket it or write on it.', w: 'The card stands in for the person; handling it signals respect.' }
      },
      {
        emoji: '🤐', tag: { zh: '公共空间', en: 'Public space' },
        zh: { t: '电车里当静音区', d: '不打电话，手机调静音，不外放声音。', w: '通勤车厢被当作共享的安静空间，保持安静是对陌生人的基本礼貌。' },
        en: { t: 'Keep the train carriage silent', d: 'No calls, phone on silent, no speaker audio.', w: 'Carriages are treated as shared quiet space.' }
      },
      {
        emoji: '🍜', tag: { zh: '餐桌', en: 'Table manners' },
        zh: { t: '吃面吸溜出声没问题', d: '吃拉面可以吸溜出声，但别把碗端到嘴边猛扒饭。', w: '吸溜既表示好吃，也帮面条降温；而“扒饭”的姿势才被认为失礼。' },
        en: { t: 'Slurping noodles is fine', d: 'Slurp ramen happily; do not shovel rice from a raised bowl.', w: 'Slurping shows appreciation and cools the noodles; shovelling looks rude.' }
      },
      {
        emoji: '💴', tag: { zh: '钱', en: 'Money' },
        zh: { t: '不用给小费', d: '账单多少付多少，硬留小费反而让人为难。', w: '服务已经包含在价格和待客之道里，额外给钱像是在“打赏”。' },
        en: { t: 'Do not tip', d: 'Pay exactly the bill; leaving extra can embarrass staff.', w: 'Service is built into the price and the hospitality.' }
      },
      {
        emoji: '♨️', tag: { zh: '温泉', en: 'Onsen' },
        zh: { t: '下水前先彻底冲洗', d: '先在小凳上洗净身体，毛巾不要放进池里，长发扎起来。', w: '浴池是共享的，保持水质是所有人的责任。' },
        en: { t: 'Wash before entering the bath', d: 'Scrub at the shower stools, keep towels out of the water, tie long hair.', w: 'The bath is shared; keeping it clean is a collective duty.' }
      },
      {
        emoji: '👟', tag: { zh: '进门', en: 'Entering' },
        zh: { t: '玄关脱鞋', d: '进门先看有没有一步台阶，鞋头朝外摆好。', w: '室内是“内”的世界，鞋带来外面的脏，也带着“外”的身份。' },
        en: { t: 'Shoes off at the door', d: 'Look for a step at the entrance; leave shoes pointing outward.', w: 'Indoors is the “inside” world; shoes carry the outside in.' }
      },
      {
        emoji: '🧧', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '贺礼 / 红包', en: 'Cash gifts' },
        zh: { t: '红包用新钞，避开 4 和 9', d: '用「のし袋」装新钞，金额避开 4 和 9。', w: '4 与“死”、9 与“苦”同音，这两个数字在多数场合被绕开。' },
        en: { t: 'New notes, no 4s or 9s', d: 'Use a noshi envelope with crisp notes.', w: 'Shi (4) sounds like death, ku (9) like suffering.' }
      },
      {
        emoji: '🙇', tag: { zh: '礼节', en: 'Etiquette' }, scope: { zh: '见面 / 致歉', en: 'Meeting and apologising' },
        zh: { t: '鞠躬角度有讲究', d: '日常点头 15°，商务 30°，正式道歉 45°。', w: '角度是态度的刻度，30° 是职场默认值，15° 只是打招呼。' },
        en: { t: 'Bowing has degrees', d: '15° casual, 30° business, 45° formal apology.', w: 'The angle is the attitude, measured.' }
      },
      {
        emoji: '🗣️', tag: { zh: '沟通', en: 'Communication' }, scope: { zh: '拒绝别人', en: 'Saying no' },
        zh: { t: '拒绝要说得像考虑', d: '不想答应时说「検討します」（我们研究一下），对方通常听得懂。', w: '日语的拒绝靠留白完成，直接说 no 会让双方都难下台。' },
        en: { t: 'Refuse by saying "we will consider it"', d: 'Say kentou shimasu and let it go.', w: 'Refusal is done by leaving space.' }
      },
      {
        emoji: '🍣', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '寿司店', en: 'At a sushi counter' },
        zh: { t: '一贯一口吃完', d: '整贯入口；山葵抹在鱼上，别搅进酱油碟。', w: '师傅设计好的是一口的比例；把山葵搅进酱油会盖掉鱼味。' },
        en: { t: 'One bite per piece', d: 'Wasabi on the fish, not in the soy dish.', w: 'The chef sets the ratio for one bite; wasabi soup kills the fish.' }
      },
      {
        emoji: '🍶', tag: { zh: '酒席', en: 'Drinking' }, scope: { zh: '同桌喝酒', en: 'Drinking together' },
        zh: { t: '别人杯子空了要续', d: '见底就帮着倒，也别让自己的杯子一直空着。', w: '斟酒是照顾，让同伴杯子空着显得不周到。' },
        en: { t: 'Refill when a glass is empty', d: 'Pour for others; keep your own from staying dry.', w: 'Filling a glass is the act of looking after someone.' }
      },
      {
        emoji: '🚶', tag: { zh: '通勤', en: 'Commuting' }, scope: { zh: '车站 / 商场扶梯', en: 'Escalators' },
        zh: { t: '扶梯靠一侧站', d: '东京站左侧，大阪站右侧，把另一侧留给赶时间的人。', w: '这是不成文的通勤秩序，站错会挡住一整列人。' },
        en: { t: 'Stand on one side', d: 'Left in Tokyo, right in Osaka.', w: 'Unwritten order; standing wrong blocks everyone behind.' }
      },
      {
        emoji: '📴', tag: { zh: '公共空间', en: 'Public space' }, scope: { zh: '电车优先席附近', en: 'Near priority seats' },
        zh: { t: '优先席附近手机关机', d: '广播要求的是关机，不只是静音。', w: '源自早期对心脏起搏器的顾虑，这条规定一直保留。' },
        en: { t: 'Power off near priority seats', d: 'Off, not just silent.', w: 'A pacemaker-era rule that never went away.' }
      },
      {
        emoji: '🚭', tag: { zh: '街道', en: 'Streets' }, scope: { zh: '路上', en: 'On the street' },
        zh: { t: '烟停在原地抽', d: '多数城市有条例禁止，找指定吸烟点。', w: '边走边抽会把烟吹到后面的人脸上，是典型的“给人添麻烦”。' },
        en: { t: 'Smoking happens standing still', d: 'Find a designated spot.', w: 'It blows smoke into the face of whoever follows.' }
      },
      {
        emoji: '🙏', tag: { zh: '用餐', en: 'Meals' }, scope: { zh: '开动前后', en: 'Before and after eating' },
        zh: { t: '开动与吃完都要说一句', d: '饭前「いただきます」，吃完「ごちそうさま」。', w: '这两句向食物、做饭的人和招待者致意，不说像少了收尾。' },
        en: { t: 'Say itadakimasu and gochisousama', d: 'Before and after the meal.', w: 'They thank the food and whoever provided it.' }
      },
      {
        emoji: '🗑️', tag: { zh: '公共空间', en: 'Public space' }, scope: { zh: '街头 / 便利店', en: 'Street and convenience stores' },
        zh: { t: '垃圾自己带走', d: '街头与便利店常常没有垃圾桶，装包里带回去分类。', w: '公共空间靠使用者自己维持，这也是街道看起来干净的原因。' },
        en: { t: 'Take your rubbish home', d: 'Bins are rare on the street.', w: 'Users maintain public space — which is why it looks the way it does.' }
      },
      {
        emoji: '🍵', tag: { zh: '茶事', en: 'Tea' }, scope: { zh: '正式茶事', en: 'Formal tea' },
        zh: { t: '茶碗要转半圈', d: '接过茶碗后转两次，把正面花纹朝向对方。', w: '把碗的正面留给自己被视为不懂礼。' },
        en: { t: 'Turn the tea bowl', d: 'Rotate it so the decorated front faces the host.', w: 'Keeping the front to yourself reads as untrained.' }
      },
      {
        emoji: '📸', tag: { zh: '拍照', en: 'Photography' }, scope: { zh: '安静场合', en: 'Quiet places' },
        zh: { t: '日本手机拍照必有快门声', d: '这是系统强制，不是设置问题，别在安静场合反复拍。', w: '为防止偷拍，快门音被规定不能关闭。' },
        en: { t: 'Japanese phones always click', d: 'It is firmware, not a setting.', w: 'Anti-voyeurism rules keep the shutter sound on.' }
      },
      {
        emoji: '🧴', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '出门随身', en: 'Carrying things' },
        zh: { t: '随身带手帕', d: '很多公共洗手间不提供擦手纸。', w: '这是生活习惯而不是应急，包里有一条手帕很正常。' },
        en: { t: 'Carry a handkerchief', d: 'Many public toilets have no hand dryers or paper.', w: 'A daily habit, not an emergency kit.' }
      },
      {
        emoji: '🥤', tag: { zh: '餐厅', en: 'Restaurants' }, scope: { zh: '坐下点餐', en: 'Sitting down to eat' },
        zh: { t: '会先上一杯冰水', d: '那是免费的お冷，不是点单失误。', w: '默认给冰水是待客习惯，想要热茶另点。' },
        en: { t: 'Iced water arrives unasked', d: 'It is free and standard.', w: 'Cold water is the default welcome; hot tea is ordered.' }
      },
      {
        emoji: '🛍️', tag: { zh: '购物', en: 'Shopping' }, scope: { zh: '便利店结账', en: 'Paying at a konbini' },
        zh: { t: '塑料袋要收费', d: '店员会问要不要袋子，自带环保袋最省事。', w: '收费是为了减塑，不是抠门。' },
        en: { t: 'Plastic bags cost money', d: 'They will ask; bringing your own is normal.', w: 'The charge is a plastic-reduction policy.' }
      },
      {
        emoji: '🤲', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '开动前', en: 'Before eating' },
        zh: { t: '先用湿毛巾擦手', d: 'おしぼり 是用来擦手的，不要擦脸和桌子。', w: '它替代了餐前洗手的环节。' },
        en: { t: 'Use the hot towel for your hands', d: 'Not your face, not the table.', w: 'It stands in for washing before the meal.' }
      },
      {
        emoji: '⏰', tag: { zh: '时间', en: 'Timing' }, scope: { zh: '约集合', en: 'Meeting up' },
        zh: { t: '「集合」要提前五分钟到', d: '说好 10 点，9:55 就该站好了。', w: '守时在这里指“五分鐘前到着”，不是踩点。' },
        en: { t: 'Arrive five minutes early', d: 'For 10:00, be there at 9:55.', w: 'On time means five minutes early.' }
      },
      {
        emoji: '🙋', tag: { zh: '服务', en: 'Service' }, scope: { zh: '餐厅叫店员', en: 'Calling staff' },
        zh: { t: '用眼神或一句「すみません」', d: '不大声喊，也不拍手。', w: '过度出声会打断整个空间，安静的示意反而更快被看到。' },
        en: { t: 'Catch their eye or say sumimasen', d: 'No shouting, no clapping.', w: 'Loud signalling disrupts the room; quiet signalling gets noticed faster.' }
      },
      {
        emoji: '🧾', tag: { zh: '报销', en: 'Expenses' }, scope: { zh: '结账时', en: 'At the till' },
        zh: { t: '需要领收书要主动说', d: '「領収書をお願いします」，报账用。', w: '收据和领收书不是一回事，报账要的抬头必须当场开。' },
        en: { t: 'Ask for a receipt (ryoshusho)', d: 'Say it at the till.', w: 'A till slip and a formal receipt are different documents.' }
      },
      {
        emoji: '🍺', tag: { zh: '酒席', en: 'Drinking' }, scope: { zh: '乾杯前', en: 'Before the toast' },
        zh: { t: '等乾杯致辞结束再喝', d: '杯子举起来也要等人说完。', w: '乾杯是一段仪式的结束，提前喝等于跳过开场。' },
        en: { t: 'Wait for the toast to finish', d: 'Even with the glass raised.', w: 'The toast closes the opening; drinking early skips it.' }
      },
      {
        emoji: '🎁', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '收到礼物后', en: 'After receiving a gift' },
        zh: { t: '收到礼物要回礼', d: '下次见面带一份相当价值的东西。', w: 'お返し 是固定环节，金额约为收到的一半。' },
        en: { t: 'Return the favour', d: 'Bring something of roughly half the value next time.', w: 'Okaeshi is expected, usually about half the value.' }
      },
      {
        emoji: '🚲', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '骑自行车', en: 'Cycling' },
        zh: { t: '自行车要办防犯登记', d: '买车或收二手都要登记，警察会查。', w: '登记是为了防盗与证明归属，不是手续麻烦。' },
        en: { t: 'Register your bicycle', d: 'Required for new and second-hand bikes; police do check.', w: 'Registration proves ownership and deters theft.' }
      },
      {
        emoji: '🚉', tag: { zh: '通勤', en: 'Commuting' }, scope: { zh: '等车', en: 'Waiting for a train' },
        zh: { t: '按站台标线排队', d: '地上画着两列候车位，站在线后。', w: '先下后上靠队列维持，站错位置会被后面的人绕过。' },
        en: { t: 'Queue on the platform markings', d: 'Two columns, behind the line.', w: 'Letting passengers off first depends on the queue.' }
      },
      {
        emoji: '🚶', tag: { zh: '街道', en: 'Streets' }, scope: { zh: '走路', en: 'Walking' },
        zh: { t: '步行靠左（大阪靠右）', d: '东京靠左，大阪靠右，跟着人流走。', w: '和靠左行驶一致，逆着走会不断与人相撞。' },
        en: { t: 'Walk on the left (right in Osaka)', d: 'Follow the crowd.', w: 'It matches left-hand traffic; walking against it means collisions.' }
      }
    ]
  },

  kr: {
    flag: '🇰🇷',
    zh: '韩国',
    en: 'South Korea',
    items: [
      {
        emoji: '🍶', tag: { zh: '酒桌', en: 'Drinking' },
        zh: { t: '酒由别人给倒', d: '给长辈和同伴倒酒；喝前稍侧身；接杯用双手。', w: '倒酒与接酒的动作直接显示辈分关系，自己给自己倒也被视为没人照顾你。' },
        en: { t: 'Someone else pours', d: 'Pour for others, turn slightly away when drinking, receive with both hands.', w: 'Pouring encodes seniority — pouring for yourself signals no one is looking after you.' }
      },
      {
        emoji: '⏳', tag: { zh: '餐桌', en: 'Table manners' },
        zh: { t: '长辈先动筷', d: '等最年长的人先拿起筷子再开始。', w: '儒家的长幼秩序至今仍在餐桌上实际运行。' },
        en: { t: 'Elders start first', d: 'Wait until the eldest begins eating.', w: 'Confucian age hierarchy is still practised at the table.' }
      },
      {
        emoji: '✍️', tag: { zh: '禁忌', en: 'Taboo' },
        zh: { t: '名字不用红笔写', d: '记名字用黑笔或蓝笔。', w: '传统上红笔写名字用于讣告和墓碑。' },
        en: { t: 'Names are written in anything but red', d: 'Use black or blue ink.', w: 'Red names are traditionally used for death notices and grave markers.' }
      },
      {
        emoji: '🍲', tag: { zh: '饮食', en: 'Food' },
        zh: { t: '生日喝海带汤，考试前别喝', d: '生日请人喝海带汤；考试季别请考生喝。', w: '汤滑溜溜，象征成绩“滑掉”；生日喝它则是纪念母亲生产。' },
        en: { t: 'Seaweed soup: yes birthdays, no exams', d: 'Serve it on birthdays; skip it before exams.', w: 'The slippery soup symbolises slipping in exams; on birthdays it honours mothers.' }
      },
      {
        emoji: '🙇', tag: { zh: '礼节', en: 'Etiquette' },
        zh: { t: '双手接递东西', d: '对长辈尤其要用双手，或右手递物、左手托住右臂。', w: '单手递物显得随意，双手表示郑重。' },
        en: { t: 'Give and receive with two hands', d: 'Especially to elders: both hands, or right hand supported at the elbow.', w: 'One hand reads as casual.' }
      },
      {
        emoji: '🧦', tag: { zh: '进门', en: 'Entering' },
        zh: { t: '进门脱鞋', d: '住宅和很多餐厅都要脱鞋，注意袜子。', w: '地暖（온돌）的生活方式让席地而坐成为常态。' },
        en: { t: 'Shoes off indoors', d: 'Homes and many restaurants are shoe-free — wear decent socks.', w: 'Ondol floor heating makes floor living normal.' }
      },
      {
        emoji: '🗣️', tag: { zh: '社交', en: 'Socialising' },
        zh: { t: '被问年龄不是冒犯', d: '第一次见面被问年龄、学号，是为了决定用哪种敬语。', w: '韩语的敬语体系让年龄成为开口前必须知道的语言前提。' },
        en: { t: 'Being asked your age is not rude', d: 'Age and year of study decide which speech level is used.', w: 'Honorifics make age a linguistic prerequisite.' }
      },
      {
        emoji: '🍚', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '吃饭', en: 'Everyday meals' },
        zh: { t: '饭碗不要端起来', d: '碗留在桌上，用勺子舀；只有喝汤时才端碗。', w: '韩国餐桌是“碗在桌上”的礼仪，端碗吃饭被看作不稳重。' },
        en: { t: 'Do not lift your rice bowl', d: 'Leave it on the table and use the spoon.', w: 'The bowl is expected to stay put.' }
      },
      {
        emoji: '🥄', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '放下餐具时', en: 'Putting utensils down' },
        zh: { t: '勺筷不要插在饭里', d: '放下时平放在桌上。', w: '插在饭里是祭祀时给亡者的摆法。' },
        en: { t: 'Never stand utensils in rice', d: 'Lay them flat.', w: 'Upright utensils are how food is set out for the dead.' }
      },
      {
        emoji: '🧧', tag: { zh: '节日', en: 'Festival' }, scope: { zh: '설날 春节', en: 'Seollal' },
        zh: { t: '新年要向长辈行大礼', d: '穿韩服行 세배，长辈回压岁钱。', w: '行礼严格按辈分来，是家族秩序一年一次的公开展演。' },
        en: { t: 'Bow to elders at Lunar New Year', d: 'Sebae in hanbok; elders give New Year money.', w: 'The order of bows is the hierarchy performed once a year.' }
      },
      {
        emoji: '📅', tag: { zh: '行政', en: 'Official' }, scope: { zh: '年龄与表格', en: 'Age and forms' },
        zh: { t: '韩国已统一用周岁', d: '2023 年起法律与日常都用周岁，别再说“虚岁”。', w: '过去出生即一岁、过年又加一岁的算法造成大量混乱，修法统一。' },
        en: { t: 'Korea now uses international age', d: 'Since 2023 everything uses the same age as elsewhere.', w: 'The old "Korean age" caused constant confusion.' }
      },
      {
        emoji: '😋', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '吃饭', en: 'Everyday meals' },
        zh: { t: '吃饭出声不算失礼', d: '吸溜汤面、咀嚼声在这里很常见。', w: '出声被读作“吃得香”，和很多东亚餐桌的规矩正好相反。' },
        en: { t: 'Eating sounds are fine', d: 'Slurping is normal.', w: 'Noise reads as enjoying the food.' }
      },
      {
        emoji: '📱', tag: { zh: '线上', en: 'Online' }, scope: { zh: '카톡 / 聊天软件', en: 'KakaoTalk' },
        zh: { t: '已读不回会被介意', d: '看到就回一句，哪怕只是“等一下再细说”。', w: '软件显示“已读”，看到了却不回（읽씹）会被当成态度问题。' },
        en: { t: 'Read receipts matter', d: 'Send even a one-liner.', w: 'KakaoTalk shows when a message is read; being seen and ignored reads as attitude.' }
      },
      {
        emoji: '🍺', tag: { zh: '职场', en: 'Workplace' }, scope: { zh: '회식 聚餐', en: 'Company dinners' },
        zh: { t: '聚餐之后常有二次会', d: '第一轮吃饭、第二轮喝酒唱歌，先走要说清楚。', w: '真正建立关系的是第二轮，只吃第一轮等于没参加。' },
        en: { t: 'Dinners continue into a second round', d: 'Say clearly if you must leave.', w: 'The second round is where the team actually forms.' }
      },
      {
        emoji: '🗣️', tag: { zh: '称呼', en: 'Address' }, scope: { zh: '社交', en: 'Socialising' },
        zh: { t: '称呼按年龄和性别切换', d: '比你大的男生叫 형/오빠，女生叫 누나/언니；不确定先问怎么称呼。', w: '韩语把年龄和性别编进了每个句子，叫错比说错话更容易得罪人。' },
        en: { t: 'Names change with age and gender', d: '형/오빠 for older men, 누나/언니 for older women.', w: 'The address system encodes age and gender in every sentence.' }
      },
      {
        emoji: '🎁', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '送礼 / 礼金', en: 'Gifts and cash' },
        zh: { t: '送礼避开 4', d: '数量与金额都别用 4。', w: '4（사）与“死”同音，是东亚共通的忌讳。' },
        en: { t: 'Avoid 4 in gifts', d: 'No 4 in counts or amounts.', w: 'Sa (4) sounds like death.' }
      },
      {
        emoji: '🚇', tag: { zh: '公共空间', en: 'Public space' }, scope: { zh: '地铁 / 公交', en: 'Subway and buses' },
        zh: { t: '优先席常常真的空着', d: '车厢里空着的粉色座位，年轻人一般不会坐。', w: '让座不是靠提醒，而是靠没人去坐，这是很具体的社会默契。' },
        en: { t: 'Priority seats are genuinely left empty', d: 'Younger riders will not take them.', w: 'The norm works by nobody sitting down.' }
      },
      {
        emoji: '🎤', tag: { zh: '聚会', en: 'Gatherings' }, scope: { zh: '노래방 二次会', en: 'Karaoke round' },
        zh: { t: '被递麦克风就唱两句', d: '推让太久会让气氛僵住。', w: '唱歌是“我加入了”的信号。' },
        en: { t: 'Sing when the mic reaches you', d: 'Refusing too long stalls the room.', w: 'Singing signals you joined.' }
      },
      {
        emoji: '🥢', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '共享小菜', en: 'Shared side dishes' },
        zh: { t: '共享小菜不要翻找', d: '从一边夹，别在盘子里挑。', w: '반찬 是共享的，翻找等于把整盘变成自己的。' },
        en: { t: 'Do not dig in shared side dishes', d: 'Take from the edge.', w: 'Banchan are shared; digging makes the plate yours.' }
      },
      {
        emoji: '🥢', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '小菜吃完时', en: 'When the side dishes run out' },
        zh: { t: '小菜可以免费再要', d: '반찬 吃完了说一声，店家会再上。', w: '续小菜是包含在餐费里的服务，不是额外要求。' },
        en: { t: 'Side dishes are refilled free', d: 'Ask and they bring more.', w: 'Refills are part of the meal price.' }
      },
      {
        emoji: '💳', tag: { zh: '聚餐', en: 'Group meals' }, scope: { zh: '和长辈 / 上级吃饭', en: 'Meals with elders or seniors' },
        zh: { t: '通常由长辈或上级买单', d: '不用抢着付，真诚道谢就好；下次你可以请咖啡。', w: '买单顺序跟着辈分走，抢付反而让对方尴尬。' },
        en: { t: 'The senior person usually pays', d: 'Do not fight over the bill; thank them and buy coffee next time.', w: 'Paying follows seniority; grabbing it embarrasses them.' }
      },
      {
        emoji: '🎓', tag: { zh: '校园', en: 'Campus' }, scope: { zh: '新生入学', en: 'Starting university' },
        zh: { t: '新生营 MT 是必修的社交', d: '两天一夜的集体活动，喝酒游戏都在其中。', w: '大学关系网大多在 MT 里形成，缺席会被记得。' },
        en: { t: 'Freshman MT is where networks form', d: 'A two-day trip with games and drinking.', w: 'Most university friendships start there.' }
      },
      {
        emoji: '♨️', tag: { zh: '休闲', en: 'Leisure' }, scope: { zh: '汗蒸幕', en: 'Jjimjilbang' },
        zh: { t: '汗蒸幕是过夜的地方', d: '洗澡区全裸，公共区穿发的短袖短裤。', w: '分区很清楚：洗浴区与休息区不是同一个规矩。' },
        en: { t: 'Jjimjilbang doubles as a place to sleep', d: 'Bathing area nude; common area in the provided clothes.', w: 'The two zones have different rules.' }
      },
      {
        emoji: '🚌', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '公交', en: 'Buses' },
        zh: { t: '上下车都要刷卡', d: '上车刷一次，下车再刷一次，按距离计费。', w: '只刷一次会被按最远距离扣费。' },
        en: { t: 'Tap in and tap out', d: 'Fare depends on distance.', w: 'One tap charges you the maximum.' }
      },
      {
        emoji: '🏢', tag: { zh: '职场', en: 'Workplace' }, scope: { zh: '办公室称呼', en: 'Office address' },
        zh: { t: '叫「名字 + 님」或职级', d: '不要只叫名字，也不要随便叫「你」。', w: '称呼里必须带一个表示关系的成分。' },
        en: { t: 'Use name plus 님, or the job title', d: 'Never a bare name, never "you".', w: 'An address must carry a relationship marker.' }
      },
      {
        emoji: '🗣️', tag: { zh: '酒席', en: 'Drinking' }, scope: { zh: '乾杯时', en: 'Toasting' },
        zh: { t: '乾杯时说「위하여」', d: '举杯一起喊，别只说 cheers。', w: '这是固定口号，跟着喊就是加入。' },
        en: { t: 'Say "wihayeo" when toasting', d: 'Together, not "cheers".', w: 'It is the standard call; joining it is joining in.' }
      },
      {
        emoji: '✂️', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '吃面', en: 'Noodles' },
        zh: { t: '店里会给剪刀剪面', d: '짜장면、냉면 上桌时配剪刀是正常的。', w: '剪短是为了方便吃，不是食物做得不好。' },
        en: { t: 'Scissors with your noodles is normal', d: 'They come with jajangmyeon and naengmyeon.', w: 'Cutting makes it easier to eat, not a comment on the food.' }
      },
      {
        emoji: '🧊', tag: { zh: '饮食', en: 'Food' }, scope: { zh: '点饮料', en: 'Ordering drinks' },
        zh: { t: '冬天也喝冰美式', d: '「얼죽아」是常态，别惊讶。', w: '冰饮与季节无关，热饮反而要特别点。' },
        en: { t: 'Iced americano in winter', d: 'The "iced until I die" habit is real.', w: 'Ice is not seasonal; hot drinks are the exception.' }
      },
      {
        emoji: '😄', tag: { zh: '线上', en: 'Online' }, scope: { zh: '聊天', en: 'Messaging' },
        zh: { t: '「ㅋㅋ」就是哈哈', d: '一个字也代表笑，别当成敷衍。', w: '笑声被压缩成字母，长度代表笑的强度。' },
        en: { t: '"ㅋㅋ" means haha', d: 'More ㅋ means more laughing.', w: 'Laughter is compressed into a letter; length is intensity.' }
      },
      {
        emoji: '🎁', tag: { zh: '温居', en: 'Housewarming' }, scope: { zh: '朋友搬家', en: 'A friend moving in' },
        zh: { t: '温居送卫生纸或洗衣液', d: '집들이 礼物越实用越好。', w: '卫生纸卷得长，寓意事情长久顺利。' },
        en: { t: 'Bring toilet paper or detergent', d: 'The more practical, the better.', w: 'Long rolls of toilet paper stand for things going on smoothly.' }
      },
      {
        emoji: '🗓️', tag: { zh: '生日', en: 'Birthdays' }, scope: { zh: '问生日', en: 'Asking for a birthday' },
        zh: { t: '生日一般按阳历过', d: '问生日时确认是阳历还是农历。', w: '和中国的习惯相反，这里默认阳历。' },
        en: { t: 'Birthdays are solar by default', d: 'Confirm which calendar they mean.', w: 'The opposite of the Chinese default.' }
      }
    ]
  },

  de: {
    flag: '🇩🇪',
    zh: '德国',
    en: 'Germany',
    items: [
      {
        emoji: '🤫', tag: { zh: '邻里', en: 'Neighbours' },
        zh: { t: '周日是安静日', d: '周日别钻墙、吸尘、剪草，午休时段也别制造噪音。', w: '“Sonntagsruhe”（周日静默）与 Ruhezeit（休息时段）由法规和楼规共同维持。' },
        en: { t: 'Sundays are quiet days', d: 'No drilling, vacuuming or mowing on Sundays; respect midday rest hours.', w: 'Sunday quiet and Ruhezeit are backed by law and house rules.' }
      },
      {
        emoji: '🎂', tag: { zh: '祝福', en: 'Wishes' },
        zh: { t: '生日不能提前祝', d: '当天或之后再说“生日快乐”。', w: '提前祝贺被当作“招来厄运”，是一条非常具体的忌讳。' },
        en: { t: 'Do not wish a birthday early', d: 'Congratulate on the day or later.', w: 'Early wishes are considered bad luck.' }
      },
      {
        emoji: '🚦', tag: { zh: '公共规则', en: 'Public rules' },
        zh: { t: '红灯就站着等', d: '即使一辆车都没有，也别闯；有孩子在旁边时尤其要注意。', w: '规则意识被视为公共道德的一部分，闯红灯会被侧目。' },
        en: { t: 'Wait at the red light', d: 'Wait even with no traffic, especially with children around.', w: 'Rule-following is a public norm.' }
      },
      {
        emoji: '🍻', tag: { zh: '干杯', en: 'Toasting' },
        zh: { t: '干杯要看着对方眼睛', d: '说 Prost 时看着对方，轻碰杯沿。', w: '不看眼睛被说会带来坏运气（旧说法是七年）。' },
        en: { t: 'Make eye contact when toasting', d: 'Look at them, say Prost, clink rims.', w: 'Avoiding eye contact is said to bring bad luck.' }
      },
      {
        emoji: '🕐', tag: { zh: '时间', en: 'Time' },
        zh: { t: '准时等于提前到', d: '约 10:00，09:55 到。', w: '迟到被读作不尊重对方的时间。' },
        en: { t: 'On time means early', d: 'For a 10:00 meeting, arrive at 09:55.', w: 'Lateness signals disrespect for the other person’s time.' }
      },
      {
        emoji: '💶', tag: { zh: '钱', en: 'Money' },
        zh: { t: '小费凑整，说总数', d: '结账时直接告诉服务员你想付的总额（例如 24.50），不必把零钱留在桌上。', w: '德语区习惯把服务费并入你说出的那个数字。' },
        en: { t: 'Tip by rounding, state the total', d: 'Tell the server the total you want to pay rather than leaving coins.', w: 'The tip is folded into the amount you say out loud.' }
      },
      {
        emoji: '🗣️', tag: { zh: '称呼', en: 'Address' },
        zh: { t: '先 Sie，等对方提议 du', d: '对同事、邻居先用尊称，等对方说 “wir können du sagen”。', w: '称呼的转换是一次被明确“允许”的社交升级。' },
        en: { t: 'Start with Sie', d: 'Use the formal Sie until invited to switch.', w: 'Switching address is an explicit social promotion.' }
      },
      {
        emoji: '♻️', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '瓶子回收', en: 'Returning bottles' },
        zh: { t: '瓶子要退押金', d: '塑料瓶、易拉罐别扔，拿去超市机器退 0.25 欧。', w: '押金制让回收率极高，丢进普通垃圾桶在当地人看来很奇怪。' },
        en: { t: 'Return bottles for the deposit', d: 'Take plastic and cans to the supermarket machine.', w: 'The Pfand system is why recycling works here.' }
      },
      {
        emoji: '🪟', tag: { zh: '居家', en: 'At home' }, scope: { zh: '通风', en: 'Air and ventilation' },
        zh: { t: '开窗要一开到底', d: '每天全开 5–10 分钟，而不是留一条缝开一整天。', w: 'Stoßlüften 是防霉的标准做法，也是德国人对“换气”的执念。' },
        en: { t: 'Air the room in bursts', d: 'Windows wide for 5–10 minutes, not a crack all day.', w: 'Stoßlüften is the standard anti-mould method.' }
      },
      {
        emoji: '📅', tag: { zh: '办事', en: 'Errands' }, scope: { zh: '看医生 / 办手续', en: 'Doctors and offices' },
        zh: { t: '一切都要先约 Termin', d: '看医生、办手续、看房都要预约时间。', w: '没有预约直接出现，常被直接拒绝。' },
        en: { t: 'Book a Termin for everything', d: 'Doctors, offices, flat viewings.', w: 'Turning up unannounced gives them nothing to plan with.' }
      },
      {
        emoji: '🎉', tag: { zh: '生日', en: 'Birthday' }, scope: { zh: '过生日', en: 'Birthdays' },
        zh: { t: '生日是自己请别人', d: '过生日的人带蛋糕到办公室，或自己请客。', w: '和“被朋友请”相反，生日的人是主人。' },
        en: { t: 'The birthday person treats the others', d: 'Bring the cake; you are the host.', w: 'You host rather than being hosted.' }
      },
      {
        emoji: '💐', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '送花', en: 'Giving flowers' },
        zh: { t: '送花要当场拆包装', d: '递花前拆掉外层纸和塑料，再双手递过去。', w: '包装留在花上是“没处理完”的礼物，也挡住收花人的手。' },
        en: { t: 'Unwrap flowers first', d: 'Remove paper and plastic before handing them over.', w: 'Wrapped flowers are an unfinished gift.' }
      },
      {
        emoji: '🍽️', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '开饭前', en: 'Before eating' },
        zh: { t: '开饭前说一句 Guten Appetit', d: '动餐具前说一声。', w: '不说会被觉得没打招呼就开始，属于轻度失礼。' },
        en: { t: 'Say Guten Appetit', d: 'Before picking up the cutlery.', w: 'Starting without it skips the greeting.' }
      },
      {
        emoji: '🤝', tag: { zh: '职场', en: 'Workplace' }, scope: { zh: '进办公室 / 开会', en: 'Entering an office or meeting' },
        zh: { t: '进来和人握手', d: '早上到办公室、开会前，和在場的人握手问好。', w: '握手在这里是日常而不是仪式，跳过会被读作疏远。' },
        en: { t: 'Shake hands when you enter a room', d: 'Morning greetings and meeting starts.', w: 'A handshake is routine, not ceremony.' }
      },
      {
        emoji: '💬', tag: { zh: '沟通', en: 'Communication' }, scope: { zh: '职场 / 课堂', en: 'Work and class' },
        zh: { t: '直接的批评通常就事论事', d: '听到“这个不行”，先问具体哪里不行，别先当成否定你个人。', w: '这里把事实和关系分得比较开，绕弯子反而让对方不确定你的意思。' },
        en: { t: 'Blunt criticism is about the work', d: 'Ask what exactly is wrong before taking it personally.', w: 'The issue is separated from the relationship.' }
      },
      {
        emoji: '☕', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '周末下午', en: 'Weekend afternoons' },
        zh: { t: '下午三点有咖啡和蛋糕', d: 'Kaffee und Kuchen 是固定的下午节目。', w: '这是一天里正式的第二次“坐下来”，被邀请是好意。' },
        en: { t: 'Coffee and cake at three', d: 'A fixed weekend ritual.', w: 'The day second proper sit-down; an invitation is a compliment.' }
      },
      {
        emoji: '🚭', tag: { zh: '公共空间', en: 'Public space' }, scope: { zh: '餐厅 / 车站', en: 'Restaurants and stations' },
        zh: { t: '室内基本全面禁烟', d: '餐厅、酒吧、车站室内都不能抽。', w: '执法严格，被提醒是常态。' },
        en: { t: 'Smoking indoors is banned', d: 'Bars and stations included.', w: 'Enforcement is strict.' }
      },
      {
        emoji: '🚲', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '骑车', en: 'Cycling' },
        zh: { t: '自行车要走自行车道', d: '人行道骑车会被请下来，晚上必须开灯。', w: '自行车在这里是交通参与者，不是行人。' },
        en: { t: 'Cyclists belong in the bike lane', d: 'Lights are required at night.', w: 'Bikes are traffic here, not pedestrians.' }
      },
      {
        emoji: '🚪', tag: { zh: '办公室', en: 'Office' }, scope: { zh: '敲门', en: 'Knocking' },
        zh: { t: '敲门后等一句「Herein」', d: '敲两下，等里面回应再开门。', w: '关着的门是私人边界，直接推开等于越过界线。' },
        en: { t: 'Knock and wait for "Herein"', d: 'Two knocks, then wait.', w: 'A closed door is a boundary.' }
      },
      {
        emoji: '🚰', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '喝水', en: 'Drinking water' },
        zh: { t: '自来水可以直接喝', d: '不用买瓶装水，厨房水龙头就是饮用水。', w: '水质标准高，买水反而是浪费。' },
        en: { t: 'Tap water is drinking water', d: 'No need to buy bottles.', w: 'The standard is high; bottled water is waste.' }
      },
      {
        emoji: '🍺', tag: { zh: '酒馆', en: 'Drinking' }, scope: { zh: '点啤酒', en: 'Ordering beer' },
        zh: { t: '点啤酒会被问「哪种」', d: 'Pils、Weizen、Radler（啤酒加柠檬汽水）要选一个。', w: '啤酒是区域文化，选择多到需要解释。' },
        en: { t: 'You will be asked which beer', d: 'Pils, Weizen, or Radler (beer with lemonade).', w: 'Beer is regional culture here.' }
      },
      {
        emoji: '🎄', tag: { zh: '圣诞市集', en: 'Christmas markets' }, scope: { zh: '市集买热红酒', en: 'Buying Glühwein' },
        zh: { t: '热红酒的杯子有押金', d: '还杯子退押金，很多人会留作纪念。', w: '押金制让杯子能回收，也成了收集品。' },
        en: { t: 'Mulled wine comes with a deposit cup', d: 'Return it for the deposit, or keep it.', w: 'The deposit makes the cup returnable — and collectible.' }
      },
      {
        emoji: '🎁', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '收到礼物时', en: 'Receiving a gift' },
        zh: { t: '礼物要当场拆开', d: '当面打开并说谢谢，别留到回家。', w: '当场拆是尊重送礼的人，和东亚“先收好”的习惯相反。' },
        en: { t: 'Open gifts in front of the giver', d: 'Unwrap and thank them there.', w: 'The opposite of the East Asian habit of setting it aside.' }
      },
      {
        emoji: '🍽️', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '用餐全程', en: 'Throughout the meal' },
        zh: { t: '手要放在桌上', d: '手腕搭在桌沿，不要把手放膝盖上。', w: '手放在桌下被视为不专注，甚至不礼貌。' },
        en: { t: 'Keep your hands on the table', d: 'Wrists at the edge, not in your lap.', w: 'Hands out of sight read as disengaged.' }
      },
      {
        emoji: '📞', tag: { zh: '沟通', en: 'Communication' }, scope: { zh: '打电话', en: 'Phone calls' },
        zh: { t: '电话里先报自己的名字', d: '「Hier ist …」，姓在后。', w: '不报名字直接说事，对方无法判断你是谁。' },
        en: { t: 'Say your name first on the phone', d: '"Hier ist …", surname last.', w: 'Without a name the other person has no context.' }
      },
      {
        emoji: '🛍️', tag: { zh: '购物', en: 'Shopping' }, scope: { zh: '周日', en: 'Sundays' },
        zh: { t: '周日商店基本全关', d: '超市、商场都休息，周六要把东西买好。', w: '营业时间法保护周末休息，不只是“懒得开”。' },
        en: { t: 'Almost everything closes on Sunday', d: 'Shop on Saturday.', w: 'Trading-hours law protects the weekend.' }
      },
      {
        emoji: '♻️', tag: { zh: '垃圾', en: 'Recycling' }, scope: { zh: '扔垃圾', en: 'Taking out rubbish' },
        zh: { t: '垃圾分类要按楼里的规矩', d: '纸、包装、生物垃圾、玻璃分开放，玻璃还要按颜色。', w: '分类标准由市政与楼规决定，扔错会被贴条。' },
        en: { t: 'Sort rubbish the way the building says', d: 'Paper, packaging, bio, glass by colour.', w: 'Rules come from the municipality and the building.' }
      },
      {
        emoji: '🚗', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '开车', en: 'Driving' },
        zh: { t: '高速不限速，但规则很严', d: '保持右道、左侧只用来超车，超车后回右。', w: '不限速不等于随意，占左道慢行会被闪灯。' },
        en: { t: 'No speed limit, strict lane rules', d: 'Keep right; the left lane is for overtaking only.', w: 'Free speed does not mean free style.' }
      },
      {
        emoji: '🧾', tag: { zh: '报销', en: 'Expenses' }, scope: { zh: '消费后', en: 'After paying' },
        zh: { t: '要正规发票（Rechnung）', d: '写明抬头与税号才能报销。', w: '小票不等于发票，报销需要正式文件。' },
        en: { t: 'Ask for a proper Rechnung', d: 'It needs the company name and VAT number.', w: 'A till slip is not an invoice.' }
      },
      {
        emoji: '🍞', tag: { zh: '早餐', en: 'Breakfast' }, scope: { zh: '早餐', en: 'Breakfast' },
        zh: { t: '早餐是冷食', d: '面包、奶酪、冷切肠、煮蛋，热菜不多。', w: '热的留给午餐和晚餐，早餐简单是有意的。' },
        en: { t: 'Breakfast is cold', d: 'Bread, cheese, cold cuts, a boiled egg.', w: 'Hot food belongs to lunch and dinner.' }
      },
      {
        emoji: '🕐', tag: { zh: '课堂', en: 'Classroom' }, scope: { zh: '研讨课', en: 'Seminars' },
        zh: { t: '研讨课要真的发言', d: '沉默会被看作没准备。', w: '课堂是讨论场而不是听讲场，参与度可能计入成绩。' },
        en: { t: 'Speak up in seminars', d: 'Silence reads as unprepared.', w: 'Seminars are discussion, and participation often counts.' }
      }
    ]
  },

  br: {
    flag: '🇧🇷',
    zh: '巴西',
    en: 'Brazil',
    items: [
      {
        emoji: '👌', tag: { zh: '手势', en: 'Gestures' },
        zh: { t: '“OK”手势在这里是脏话', d: '想表示“没问题”，用竖大拇指，或直接说 beleza。', w: '拇指与食指成圈的手势在巴西带有强烈的粗俗含义。' },
        en: { t: 'The OK sign is obscene', d: 'Use a thumbs-up or say “beleza”.', w: 'The circled-fingers gesture is vulgar there.' }
      },
      {
        emoji: '🤗', tag: { zh: '问候', en: 'Greetings' },
        zh: { t: '熟人见面会拥抱、贴面', d: '朋友见面常拥抱或左右贴面，握手留给陌生人。', w: '身体距离比东亚小得多，后退反而显得冷淡。' },
        en: { t: 'Greetings involve touch', d: 'Friends hug or air-kiss; handshake for strangers.', w: 'Physical distance is smaller; stepping back reads as coldness.' }
      },
      {
        emoji: '🌍', tag: { zh: '语言', en: 'Language' },
        zh: { t: '巴西说葡萄牙语', d: '别用 “Hola” 打招呼，用 “Olá”。', w: '巴西是南美唯一以葡语为国语的国家，语言身份对巴西人很重要。' },
        en: { t: 'Brazil speaks Portuguese', d: 'Say “Olá”, not “Hola”.', w: 'Linguistic identity matters — Brazil is the only Portuguese-speaking country in South America.' }
      },
      {
        emoji: '⏰', tag: { zh: '时间', en: 'Time' },
        zh: { t: '社交时间有弹性', d: '朋友聚会晚到 15–30 分钟很常见；正式商务仍要准时。', w: '关系优先于日程，晚到常被理解为“不打断手头的事”。' },
        en: { t: 'Social time is flexible', d: '15–30 minutes late is normal for parties; be punctual for business.', w: 'Relationships outrank schedules.' }
      },
      {
        emoji: '🍽️', tag: { zh: '餐桌', en: 'Table' },
        zh: { t: '晚餐可以吃三个小时', d: '别急着结账走人，聊天才是主菜。', w: '餐桌是社交主场，提前离席像在拒绝陪伴。' },
        en: { t: 'Dinner can run three hours', d: 'Do not rush the bill; conversation is the main course.', w: 'The table is the social stage.' }
      },
      {
        emoji: '🙅', tag: { zh: '沟通', en: 'Communication' },
        zh: { t: '拒绝要包一层礼貌', d: '用 “vamos ver”（再看看）代替硬邦邦的“不”。', w: '直接的否定被视为伤人，迂回是一种体贴。' },
        en: { t: 'Soften your refusals', d: 'Use “vamos ver” instead of a flat no.', w: 'Blunt refusal is seen as harsh.' }
      },
      {
        emoji: '🩴', tag: { zh: '穿着', en: 'Dress' },
        zh: { t: '人字拖可以外穿', d: '休闲场合人字拖完全正常，正式场合再换鞋。', w: '人字拖是国民日常鞋，不代表不修边幅。' },
        en: { t: 'Flip-flops are everyday wear', d: 'Fine casually; switch for formal occasions.', w: 'They are standard footwear, not sloppiness.' }
      },
      {
        emoji: '☕', tag: { zh: '待客', en: 'Hospitality' }, scope: { zh: '办公室 / 拜访', en: 'Office and visits' },
        zh: { t: '会有人给你一杯小咖啡', d: '接过 cafezinho，加糖喝掉，别问有没有拿铁。', w: '这杯浓咖啡是社交动作，一天好几次，重点不在咖啡本身。' },
        en: { t: 'Accept the small coffee', d: 'Take it, add sugar, drink it.', w: 'A social gesture repeated through the day.' }
      },
      {
        emoji: '🍚', tag: { zh: '饮食', en: 'Food' }, scope: { zh: '日常三餐', en: 'Everyday meals' },
        zh: { t: '米饭配豆子才算一顿饭', d: 'arroz e feijão 是每餐基础，午餐通常最丰盛。', w: '这对组合就是“一顿饭”的定义，只有菜不算。' },
        en: { t: 'Rice and beans define a meal', d: 'The base of lunch and dinner.', w: 'The pair is what makes it a meal.' }
      },
      {
        emoji: '📱', tag: { zh: '线上', en: 'Online' }, scope: { zh: '工作与社交联系', en: 'Work and social contact' },
        zh: { t: 'WhatsApp 是主战场', d: '教授、社团、实习同事都可能用 WhatsApp 找你。', w: '它同时是私人聊天和工作工具，回复速度被当成态度指标。' },
        en: { t: 'WhatsApp is where things happen', d: 'Supervisors and teammates will message you there.', w: 'Reply speed reads as attitude.' }
      },
      {
        emoji: '💳', tag: { zh: '消费', en: 'Shopping' }, scope: { zh: '买东西', en: 'Buying things' },
        zh: { t: '分期付款很常见', d: '买贵一点的东西，商家默认问你要分几期。', w: '分期是消费习惯，不是“没钱”，别露出惊讶。' },
        en: { t: 'Instalments are normal', d: 'Shops ask how many you want.', w: 'A habit, not a sign of trouble.' }
      },
      {
        emoji: '🧾', tag: { zh: '钱', en: 'Money' }, scope: { zh: '餐厅结账', en: 'Paying in restaurants' },
        zh: { t: '账单常含 10% 服务费', d: '先看有没有含，含了就不用再加。', w: '这是写在账单上的制度，不是看心情给的。' },
        en: { t: 'Check for the 10% service charge', d: 'If it is there, no extra tip.', w: 'Printed policy, not a mood-based extra.' }
      },
      {
        emoji: '🥗', tag: { zh: '午餐', en: 'Lunch' }, scope: { zh: '上班族午餐', en: 'Office lunch' },
        zh: { t: '称重自助餐很普遍', d: 'comida por quilo 拿多少称多少，别一次堆太多。', w: '这是默认午餐方式，浪费的是你自己的钱。' },
        en: { t: 'Buffets charge by weight', d: 'Comida por quilo — you pay for what you take.', w: 'The default office lunch.' }
      },
      {
        emoji: '👋', tag: { zh: '问候', en: 'Greeting' }, scope: { zh: '见面', en: 'Meeting' },
        zh: { t: '贴面次数看城市', d: '圣保罗常一次，里约常两次，跟着对方来。', w: '跟错节拍会撞到脸，最稳的是等对方先动。' },
        en: { t: 'One or two air kisses, by city', d: 'São Paulo often one, Rio often two.', w: 'Follow their lead to avoid a collision.' }
      },
      {
        emoji: '🤝', tag: { zh: '问候', en: 'Greeting' }, scope: { zh: '开口第一句', en: 'Opening a conversation' },
        zh: { t: '先说 tudo bem?', d: '相当于“还好吗”，回一句 tudo bem 就够。', w: '这是问候不是问诊，语气比内容重要。' },
        en: { t: 'Open with "tudo bem?"', d: 'Answer "tudo bem" and move on.', w: 'A greeting; tone matters more than content.' }
      },
      {
        emoji: '⚽', tag: { zh: '闲聊', en: 'Small talk' }, scope: { zh: '第一次聊天', en: 'First conversations' },
        zh: { t: '足球是最安全的入口', d: '知道几个俱乐部名字，聊天就不会冷场；不关心也可以，但别贬低别人的队。', w: '足球在这里是社会黏合剂。' },
        en: { t: 'Football is the universal opener', d: 'Knowing a couple of clubs carries a conversation.', w: 'Not caring is fine; mocking someone club is not.' }
      },
      {
        emoji: '👨‍👩‍👧', tag: { zh: '时间', en: 'Timing' }, scope: { zh: '周日', en: 'Sundays' },
        zh: { t: '周日中午属于家庭', d: '这个时段约人不太合适。', w: '周日家庭午餐常持续到下午，是固定安排。' },
        en: { t: 'Sunday lunch belongs to family', d: 'Avoid scheduling then.', w: 'It runs into the afternoon.' }
      },
      {
        emoji: '🍖', tag: { zh: '聚会', en: 'Gatherings' }, scope: { zh: 'churrasco 烤肉', en: 'A churrasco' },
        zh: { t: '会一直给你上肉', d: '吃不下就说「obrigado, estou cheio」。', w: '主人不断上肉是热情，沉默拒绝会让对方继续切。' },
        en: { t: 'The meat keeps coming', d: 'Say "obrigado, estou cheio" when done.', w: 'Constant serving is generosity; silence means keep carving.' }
      },
      {
        emoji: '🏖️', tag: { zh: '穿着', en: 'Dress' }, scope: { zh: '海滩周边', en: 'Around the beach' },
        zh: { t: '沙滩上穿什么都可以', d: '泳装、人字拖在沙滩及周边街区正常，进商场再换。', w: '海滩是独立的社交空间，穿着规则跟着它走。' },
        en: { t: 'Beach dress is relaxed', d: 'Swimwear and flip-flops are fine on and near the sand.', w: 'The beach sets its own code.' }
      },
      {
        emoji: '🍺', tag: { zh: '饮酒', en: 'Drinking' }, scope: { zh: '喝啤酒', en: 'Ordering beer' },
        zh: { t: '啤酒要冰到极致', d: '不冰的啤酒在这里几乎不算啤酒。', w: '热带的饮酒习惯让“冰”变成基本要求。' },
        en: { t: 'Beer must be ice cold', d: 'Anything warmer is barely beer.', w: 'A tropical drinking habit makes ice non-negotiable.' }
      },
      {
        emoji: '🍫', tag: { zh: '甜点', en: 'Sweets' }, scope: { zh: '生日 / 派对', en: 'Birthdays and parties' },
        zh: { t: '派对一定有 brigadeiro', d: '这种巧克力小球是默认甜点，不出现反而奇怪。', w: '它是派对的最低配置，比蛋糕更普遍。' },
        en: { t: 'Parties come with brigadeiro', d: 'The chocolate balls are the default.', w: 'More universal than cake.' }
      },
      {
        emoji: '🚪', tag: { zh: '居家', en: 'At home' }, scope: { zh: '公寓楼', en: 'Apartment buildings' },
        zh: { t: '包裹交给门卫', d: 'porteiro 代收快递，进出门打个招呼。', w: '门卫是楼里的信息中枢，认识他办事方便很多。' },
        en: { t: 'The doorman takes your parcels', d: 'Say hello to the porteiro.', w: 'The doorman is the building information hub.' }
      },
      {
        emoji: '🎉', tag: { zh: '社交', en: 'Socialising' }, scope: { zh: '派对时间', en: 'Party timing' },
        zh: { t: '派对 23 点才热闹', d: '写 20 点开始，真正到齐要到 22 点之后。', w: '早到会撞上主人还在准备。' },
        en: { t: 'Parties get going around 11pm', d: 'An 8pm start means people after 10.', w: 'Arriving on time catches the host still setting up.' }
      },
      {
        emoji: '🥤', tag: { zh: '饮食', en: 'Food' }, scope: { zh: '吃饭时', en: 'With a meal' },
        zh: { t: '鲜榨果汁像水一样普遍', d: 'suco de maracujá、açaí 都可以点。', w: '果汁是餐桌标配，不是健康选项。' },
        en: { t: 'Fresh juice is everywhere', d: 'Passion fruit, açaí, cashew.', w: 'Juice is table furniture, not a health choice.' }
      },
      {
        emoji: '🕐', tag: { zh: '校园', en: 'Campus' }, scope: { zh: '大学上课', en: 'University classes' },
        zh: { t: '上课晚到几分钟不算事故', d: '安静进去坐下即可，不必道歉演讲。', w: '社交时间弹性也延伸到了教室，但考试与截止日期不含在内。' },
        en: { t: 'A few minutes late is survivable', d: 'Sit down quietly, no speech needed.', w: 'Flexible social time extends to class — not to exams or deadlines.' }
      },
      {
        emoji: '🎶', tag: { zh: '音乐', en: 'Music' }, scope: { zh: '聚会', en: 'Gatherings' },
        zh: { t: '现场音乐很常见', d: 'pagode、sertanejo、forró，酒吧常有乐队。', w: '音乐是聚会结构的一部分，不是背景音。' },
        en: { t: 'Live music is normal', d: 'Pagode, sertanejo, forró — bars often have a band.', w: 'Music structures the evening.' }
      },
      {
        emoji: '💒', tag: { zh: '婚礼', en: 'Weddings' }, scope: { zh: '参加婚礼', en: 'Attending a wedding' },
        zh: { t: '婚礼有一群 padrinhos', d: '证婚人是一大群朋友，不只是两位。', w: '伴郎伴娘团规模很大，被邀请是一种关系确认。' },
        en: { t: 'Weddings have a crowd of padrinhos', d: 'Not two witnesses — a whole group.', w: 'Being asked is a statement about the relationship.' }
      },
      {
        emoji: '🚌', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '坐公交', en: 'Buses' },
        zh: { t: '公交前门上车、先刷卡', d: '有旋转闸，人多时从后门下车。', w: '闸机决定动线，跟着人流走不会错。' },
        en: { t: 'Board at the front and pay first', d: 'There is a turnstile; exit at the back.', w: 'The turnstile sets the flow.' }
      },
      {
        emoji: '💳', tag: { zh: '办事', en: 'Bureaucracy' }, scope: { zh: '注册 / 购物', en: 'Sign-ups and shops' },
        zh: { t: '到处都要 CPF', d: '这是税号，办卡、网购、买票都会被问。', w: '没有 CPF 很多日常操作会卡住，早点办好。' },
        en: { t: 'You will be asked for a CPF', d: 'A tax number needed for cards, shops and tickets.', w: 'Without it many everyday things stall.' }
      },
      {
        emoji: '🏖️', tag: { zh: '周末', en: 'Weekends' }, scope: { zh: '周日', en: 'Sundays' },
        zh: { t: '周日海滩全是家庭', d: '海滩是家庭场景，不只是年轻人在晒太阳。', w: '带帐篷、带cooler，一家人待一整天是标准玩法。' },
        en: { t: 'Sunday beaches are family space', d: 'Tents, coolers, all-day stays.', w: 'The beach is a family setting, not just sunbathing.' }
      },
      {
        emoji: '🌧️', tag: { zh: '天气', en: 'Weather' }, scope: { zh: '雨季', en: 'Rainy season' },
        zh: { t: '雨季的雨是短促的暴击', d: '来得急去得快，街道会积水。', w: '不是整天下雨，而是几小时的强降雨，安排户外活动要留余地。' },
        en: { t: 'Rainy season means short, violent rain', d: 'Minutes of downpour, then gone; streets flood.', w: 'Not all-day rain — hours of force, so leave slack in outdoor plans.' }
      }
    ]
  },

  ae: {
    flag: '🇦🇪',
    zh: '中东（海湾）',
    en: 'Middle East (Gulf)',
    // 这是一个地区，不是一个国家——卡片底部那句话要跟着换措辞
    kind: 'region',
    items: [
      {
        emoji: '🤝', tag: { zh: '礼节', en: 'Etiquette' },
        zh: { t: '用右手递东西', d: '递名片、递食物用右手；可以双手，但不要单用左手。', w: '左手在传统中用于清洁，单用左手递物会被读到轻慢。' },
        en: { t: 'Right hand for handing things over', d: 'Use the right hand, or both — never the left alone.', w: 'The left hand is reserved for hygiene.' }
      },
      {
        emoji: '🌙', tag: { zh: '斋月', en: 'Ramadan' },
        zh: { t: '斋月白天别在公共场合吃喝', d: '白天不在街上吃喝、抽烟；多数餐厅日落后才热闹。', w: '斋戒是共同的公共仪式，不只是个人选择。' },
        en: { t: 'No public eating in Ramadan daylight', d: 'Avoid eating, drinking or smoking in public by day.', w: 'Fasting is a shared public observance.' }
      },
      {
        emoji: '👞', tag: { zh: '肢体', en: 'Body language' },
        zh: { t: '鞋底不朝向人', d: '坐着时双脚落地，不要翘脚对着别人。', w: '鞋底最脏，朝向别人等同于侮辱。' },
        en: { t: 'Soles stay out of sight', d: 'Keep feet on the floor when seated.', w: 'Soles are unclean; pointing them insults.' }
      },
      {
        emoji: '👉', tag: { zh: '肢体', en: 'Body language' },
        zh: { t: '指人用整只手', d: '用整只手或点头示意。', w: '食指指人带着命令和轻蔑的意味。' },
        en: { t: 'An open hand, not a finger', d: 'Use a flat hand or a nod.', w: 'A single finger carries a commanding tone.' }
      },
      {
        emoji: '📸', tag: { zh: '隐私', en: 'Privacy' },
        zh: { t: '拍照先问', d: '拍人，尤其是女性和宗教场所，先征得同意。', w: '隐私与家族声誉在这里非常受重视。' },
        en: { t: 'Ask before photographing', d: 'Ask first — especially women and religious sites.', w: 'Privacy and family reputation matter greatly.' }
      },
      {
        emoji: '☕', tag: { zh: '待客', en: 'Hospitality' },
        zh: { t: '递来的咖啡先接下', d: '右手接过小杯，喝一口就算接受。', w: '待客是荣誉的一部分，拒绝会被读成拒绝这个人。' },
        en: { t: 'Take the coffee when it is offered', d: 'Take the small cup in your right hand and sip.', w: 'Hospitality is honourable; refusal reads as rejection.' }
      },
      {
        emoji: '🫱', tag: { zh: '问候', en: 'Greetings' },
        zh: { t: '异性握手等对方先伸手', d: '先微笑点头，等对方伸手再握；男性不必主动向女性伸手。', w: '部分人出于宗教原因不与异性握手，主动伸手会让对方为难。' },
        en: { t: 'Let the other person offer a hand first', d: 'Smile and nod; wait to be offered a handshake.', w: 'Some avoid cross-gender handshakes for religious reasons.' }
      },
      {
        emoji: '🕌', tag: { zh: '宗教', en: 'Religion' }, scope: { zh: '清真寺', en: 'Mosques' },
        zh: { t: '脱鞋，女性备一条头巾', d: '门口脱鞋，衣着宽松，头发遮住。', w: '这是进入礼拜空间的必要条件，不是可选的礼貌。' },
        en: { t: 'Shoes off, scarf for women', d: 'Bring a scarf and loose clothing.', w: 'A condition of entering the prayer space.' }
      },
      {
        emoji: '🥩', tag: { zh: '请客', en: 'Hosting' }, scope: { zh: '点菜 / 宴请', en: 'Ordering and hosting' },
        zh: { t: '不点猪肉，也不劝酒', d: '请客前问清饮食禁忌，不要给穆斯林同事倒酒。', w: 'halal 与禁酒是宗教规定，不是口味偏好。' },
        en: { t: 'No pork, no pushing alcohol', d: 'Ask about dietary rules before ordering.', w: 'Halal and abstaining are requirements, not preferences.' }
      },
      {
        emoji: '🗓️', tag: { zh: '时间', en: 'Timing' }, scope: { zh: '安排会议', en: 'Scheduling' },
        zh: { t: '周末是周五和周六', d: '周日通常是工作日，约人先确认。', w: '周五主麻日是休息日，周末结构与很多国家不同。' },
        en: { t: 'The weekend is Friday and Saturday', d: 'Sunday is often a working day.', w: 'Friday prayers shape the week.' }
      },
      {
        emoji: '⏰', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '购物 / 办事', en: 'Shopping and errands' },
        zh: { t: '祈祷时间店铺会短暂关门', d: '一天五次，每次十几分钟，等一会儿就好。', w: '这是公共时间结构的一部分，不是服务态度问题。' },
        en: { t: 'Shops close briefly at prayer times', d: 'Five times a day, about fifteen minutes.', w: 'Part of the public rhythm.' }
      },
      {
        emoji: '🤲', tag: { zh: '问候', en: 'Greeting' }, scope: { zh: '见面第一句', en: 'Opening a greeting' },
        zh: { t: '用 As-salamu alaykum 开口', d: '回一句 Wa alaykum as-salam。', w: '这是最通用、最安全的问候，比 “Hi” 更受欢迎。' },
        en: { t: 'Greet with As-salamu alaykum', d: 'Reply Wa alaykum as-salam.', w: 'The safest and warmest opener.' }
      },
      {
        emoji: '🎁', tag: { zh: '送礼', en: 'Gifting' }, scope: { zh: '送礼', en: 'Gifts' },
        zh: { t: '礼物选甜点、椰枣、香水', d: '避开酒和过于私人的东西。', w: '礼物要能被分享，也要合乎宗教规定。' },
        en: { t: 'Gift sweets, dates or perfume', d: 'Avoid alcohol and anything too personal.', w: 'Gifts should be shareable and compliant.' }
      },
      {
        emoji: '👗', tag: { zh: '着装', en: 'Dress' }, scope: { zh: '商场 / 政府机构', en: 'Malls and offices' },
        zh: { t: '公共场合着装偏保守', d: '避免过短的短裤和背心。', w: '着装被视作对公共空间的尊重，海滩与酒店内另论。' },
        en: { t: 'Dress modestly in public buildings', d: 'Skip very short shorts and vests.', w: 'Dress signals respect for shared space.' }
      },
      {
        emoji: '👨‍👩‍👧', tag: { zh: '社交', en: 'Socialising' }, scope: { zh: '初次见面', en: 'First meetings' },
        zh: { t: '被问家人和健康是关心', d: '这类私人问题在这里是建立关系的常规开场。', w: '关系优先的沟通方式，先关心人再谈事。' },
        en: { t: 'Questions about family are care', d: 'Personal openers are normal here.', w: 'Relationships come before business.' }
      },
      {
        emoji: '💬', tag: { zh: '话题', en: 'Topics' }, scope: { zh: '交谈', en: 'Conversation' },
        zh: { t: '不主动聊地区政治和宗教', d: '不确定立场时，把话题带回具体事务。', w: '这类话题牵扯身份与立场，初次见面谈风险很高。' },
        en: { t: 'Do not open on politics or religion', d: 'Steer to concrete work.', w: 'These topics carry identity and allegiance.' }
      },
      {
        emoji: '🏛️', tag: { zh: '商务', en: 'Business' }, scope: { zh: '办事 / 谈合作', en: 'Meetings' },
        zh: { t: '办正事前先寒暄', d: '进办公室先问候、问家人，再进入主题。', w: '直接谈事会被读作不重视这段关系。' },
        en: { t: 'Small talk comes before business', d: 'Greet, ask after family, then start.', w: 'Straight-to-business dismisses the relationship.' }
      },
      {
        emoji: '💰', tag: { zh: '购物', en: 'Shopping' }, scope: { zh: '传统市集', en: 'Traditional markets' },
        zh: { t: '市集可以讲价，商场不行', d: '先问价、再还价。', w: '议价是市场规则的一部分，不是占便宜。' },
        en: { t: 'Bargain in the souk, not the mall', d: 'Ask, then counter.', w: 'Haggling belongs to the market.' }
      },
      {
        emoji: '🍽️', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '共享大盘', en: 'Shared platters' },
        zh: { t: '大盘菜是共享的', d: '从靠近自己的一侧取，用右手。', w: '共享餐盘体现待客，从别人面前夹是不礼貌的。' },
        en: { t: 'Shared platters are common', d: 'Take from the side nearest you, right hand.', w: 'Reaching across the dish is impolite.' }
      },
      {
        emoji: '🧴', tag: { zh: '待客', en: 'Hospitality' }, scope: { zh: '做客', en: 'Being a guest' },
        zh: { t: '会被熏香（bakhoor）招待', d: '主人拿香炉过来时，用手把烟往自己身上扇。', w: '熏香是待客的固定动作，接受就是接受这份招待。' },
        en: { t: 'Expect to be perfumed with bakhoor', d: 'Waft the smoke toward yourself.', w: 'Incense is part of hospitality; accepting it accepts the welcome.' }
      },
      {
        emoji: '☕', tag: { zh: '待客', en: 'Hospitality' }, scope: { zh: '喝阿拉伯咖啡', en: 'Drinking Arabic coffee' },
        zh: { t: '小杯摇一下表示够了', d: '喝完把杯子左右轻晃再递回，主人就不再续。', w: '不晃杯子会被一直续，这是唯一明确的“停”信号。' },
        en: { t: 'Wobble the cup to say enough', d: 'A small side-to-side shake hands it back without a refill.', w: 'Otherwise the cup keeps coming; the wobble is the stop signal.' }
      },
      {
        emoji: '🛐', tag: { zh: '公共空间', en: 'Public space' }, scope: { zh: '商场 / 机场', en: 'Malls and airports' },
        zh: { t: '商场里有祈祷室', d: '标识通常是清真寺图标，男女分开。', w: '祈祷是日常节奏，专用空间是基础设施的一部分。' },
        en: { t: 'Malls have prayer rooms', d: 'Marked with a mosque icon, separate for men and women.', w: 'Prayer is part of the daily rhythm, so the rooms are infrastructure.' }
      },
      {
        emoji: '🏠', tag: { zh: '社交', en: 'Socialising' }, scope: { zh: '家庭聚会', en: 'Family gatherings' },
        zh: { t: '部分家庭男女分区', d: '进门先看主人怎么安排，不要自己往客厅深处走。', w: '这是家庭内部的选择，不是统一规定；跟着主人的引导最稳。' },
        en: { t: 'Some households separate men and women', d: 'Follow the host lead rather than walking in.', w: 'A household choice, not a uniform rule.' }
      },
      {
        emoji: '👗', tag: { zh: '着装', en: 'Dress' }, scope: { zh: '海滩 / 酒店', en: 'Beaches and hotels' },
        zh: { t: '泳装只在海滩和酒店内', d: '离开沙滩就换回日常衣服。', w: '公共空间与度假空间的界线很清楚。' },
        en: { t: 'Swimwear stays at the beach or hotel', d: 'Change before heading out.', w: 'The line between resort space and public space is sharp.' }
      },
      {
        emoji: '💵', tag: { zh: '钱', en: 'Money' }, scope: { zh: '打车 / 小商户', en: 'Taxis and small shops' },
        zh: { t: '现金仍然有用', d: '小商户、出租车可能不收卡，备一点现金。', w: '刷卡普及但不均匀，现金是保险。' },
        en: { t: 'Carry some cash', d: 'Small shops and taxis may not take cards.', w: 'Card acceptance is uneven.' }
      },
      {
        emoji: '📱', tag: { zh: '沟通', en: 'Communication' }, scope: { zh: '联系同事', en: 'Contacting people' },
        zh: { t: 'WhatsApp 比邮件快', d: '工作联络常直接发 WhatsApp 或语音。', w: '语音消息很普遍，长文字反而不太被读完。' },
        en: { t: 'WhatsApp beats email', d: 'Voice notes are normal.', w: 'Long text is often left unread.' }
      },
      {
        emoji: '🚭', tag: { zh: '社交', en: 'Socialising' }, scope: { zh: '咖啡馆', en: 'Cafés' },
        zh: { t: '水烟是社交活动', d: '咖啡馆的水烟（shisha）常常抽一两个小时。', w: '水烟是坐下来聊天的载体，不是快速抽一口的事。' },
        en: { t: 'Shisha is a social activity', d: 'An hour or two in a café.', w: 'It is the vehicle for conversation, not a quick smoke.' }
      },
      {
        emoji: '🍽️', tag: { zh: '斋月', en: 'Ramadan' }, scope: { zh: '开斋饭', en: 'Iftar' },
        zh: { t: '被邀请吃开斋饭要答应', d: '日落后的一餐，主人往往准备很多。', w: '开斋邀请是很高规格的善意，推掉等于拒绝这份关系。' },
        en: { t: 'Accept an iftar invitation', d: 'The sunset meal, usually generous.', w: 'An iftar invitation is a high form of goodwill.' }
      },
      {
        emoji: '🏢', tag: { zh: '商务', en: 'Business' }, scope: { zh: '交换名片', en: 'Exchanging cards' },
        zh: { t: '名片常是双语的', d: '一面阿拉伯语、一面英语，用哪面朝上递要看对方。', w: '语言面的选择本身就是一种礼貌。' },
        en: { t: 'Cards are often bilingual', d: 'Arabic on one side, English on the other.', w: 'Which side faces up is itself a courtesy.' }
      },
      {
        emoji: '🕐', tag: { zh: '时间', en: 'Timing' }, scope: { zh: '会面', en: 'Meetings' },
        zh: { t: '会面可能推迟，但你别迟到', d: '对方晚到是常见的，你准时到是基本。', w: '时间弹性是给主人的，不是给客人的。' },
        en: { t: 'Meetings may start late; you should not', d: 'Flexibility is for the host, not the guest.', w: 'Lateness is tolerated upward, not downward.' }
      },
      {
        emoji: '🎓', tag: { zh: '校园', en: 'Campus' }, scope: { zh: '部分国家的大学', en: 'Universities in some countries' },
        zh: { t: '部分大学男女分区上课', d: '沙特等地的校区与课堂可能分开，先问清安排。', w: '这是制度安排，按学校规则走即可。' },
        en: { t: 'Some campuses split men and women', d: 'Campuses and classes may be split; ask first.', w: 'It is institutional, so follow the institution.' }
      }
    ]
  },

  gb: {
    flag: '🇬🇧',
    zh: '英国',
    en: 'United Kingdom',
    items: [
      {
        emoji: '🚶', tag: { zh: '公共秩序', en: 'Public order' },
        zh: { t: '排队是信仰', d: '谁先到谁在前；插队会被当场提醒。', w: '排队被视为一种公平的日常仪式。' },
        en: { t: 'Always queue', d: 'First come, first served; queue-jumping gets you told off.', w: 'Queuing is a fairness ritual.' }
      },
      {
        emoji: '🙂', tag: { zh: '问候', en: 'Greetings' },
        zh: { t: '“How are you?” 不是问诊', d: '回答 “Good, thanks, you?” 就够了。', w: '它是问候语不是真问题，长篇回答会让对方不知所措。' },
        en: { t: '“How are you?” is a greeting', d: 'Answer “Good, thanks, you?” and move on.', w: 'It is phatic, not a question.' }
      },
      {
        emoji: '🙏', tag: { zh: '礼貌', en: 'Politeness' },
        zh: { t: 'Please / Sorry 密度很高', d: '请求、打扰，甚至别人撞到你，都可以先说 sorry。', w: '礼貌词是维持“不麻烦别人”这套秩序的工具。' },
        en: { t: 'Say please and sorry a lot', d: 'Say sorry when you ask, when you interrupt, when you are bumped into.', w: 'Politeness keeps the “don’t impose” order running.' }
      },
      {
        emoji: '💬', tag: { zh: '禁忌话题', en: 'Taboo topics' },
        zh: { t: '工资和房价不主动问', d: '不主动问收入、物业价格、体重、婚姻状况。', w: '“钱与私事”被视为不适合开场的话题。' },
        en: { t: 'Salary and house prices stay unasked', d: 'Avoid income, property prices, weight and marital status.', w: 'Money and private matters are off-limits openers.' }
      },
      {
        emoji: '☕', tag: { zh: '社交', en: 'Socialising' },
        zh: { t: '烧水时问一句 “Tea?”', d: '别人请你，也要记得回请。', w: '茶水轮值是最基础的办公室社交货币。' },
        en: { t: 'Offer the tea round', d: 'Join the round, and reciprocate next time.', w: 'The tea round is basic social currency.' }
      },
      {
        emoji: '🍺', tag: { zh: '社交', en: 'Socialising' },
        zh: { t: '买一轮酒是互相的', d: '别人给你买了一杯，下次记得买回来。', w: '轮值制让社交保持平等，赖账会被记住。' },
        en: { t: 'Buying a round is reciprocal', d: 'If someone buys you a drink, buy the next round.', w: 'Rounds keep things even; skipping is remembered.' }
      },
      {
        emoji: '🌦️', tag: { zh: '聊天', en: 'Small talk' },
        zh: { t: '天气是最安全的开场', d: '不确定聊什么就聊天气，没人会因此失礼。', w: '安全话题让双方都不必暴露立场。' },
        en: { t: 'Weather is the safe opener', d: 'Start with the weather when in doubt.', w: 'Safe topics protect both sides.' }
      },
      {
        emoji: '🍴', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '正式用餐', en: 'Sitting down to eat' },
        zh: { t: '刀叉不换手', d: '左手叉、右手刀；吃完把刀叉并排放在盘里。', w: '并排放下＝吃完了，交叉放＝还没吃完，服务生按这个判断。' },
        en: { t: 'Do not swap knife and fork', d: 'Fork left, knife right; place them together to signal you are done.', w: 'Parallel means finished, crossed means still eating.' }
      },
      {
        emoji: '🚇', tag: { zh: '通勤', en: 'Commuting' }, scope: { zh: '伦敦地铁扶梯', en: 'Tube escalators' },
        zh: { t: '扶梯靠右站', d: '左侧留给走上去的人。', w: '站错边会被后面的人礼貌地请让开。' },
        en: { t: 'Stand on the right', d: 'Leave the left for walkers.', w: 'Standing wrong gets you politely moved on.' }
      },
      {
        emoji: '🗣️', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '道谢', en: 'Saying thanks' },
        zh: { t: 'Cheers 常常只是「谢谢」', d: '不用回敬酒，回一句 cheers 就行。', w: '同一个词兼做干杯和道谢，看语境。' },
        en: { t: '"Cheers" often just means thanks', d: 'No toast required.', w: 'One word covers both.' }
      },
      {
        emoji: '🍺', tag: { zh: '酒馆', en: 'Pubs' }, scope: { zh: 'pub 点单', en: 'Ordering in a pub' },
        zh: { t: '吧台点单并先付', d: '没有服务生过来，酒好了自己端走。', w: '桌边服务在 pub 里不成立，干等只会一直等。' },
        en: { t: 'Order and pay at the bar', d: 'No table service.', w: 'Waiting at a table gets you nothing.' }
      },
      {
        emoji: '💬', tag: { zh: '聊天', en: 'Small talk' }, scope: { zh: '开玩笑时', en: 'Joking around' },
        zh: { t: '自嘲是社交润滑剂', d: '听到别人自贬，笑一下或轻微反驳，别认真安慰。', w: '这是拉平关系的说话方式，认真同情反而让气氛尴尬。' },
        en: { t: 'Self-deprecation is humour', d: 'Laugh or mildly disagree; do not console.', w: 'It levels the room; sympathy kills it.' }
      },
      {
        emoji: '💷', tag: { zh: '钱', en: 'Money' }, scope: { zh: '聚餐结账', en: 'Paying together' },
        zh: { t: '分账是常态', d: '各付各的，抢着买单会让对方尴尬。', w: '“going Dutch” 是默认规则，不是关系不够好。' },
        en: { t: 'Splitting the bill is normal', d: 'Do not fight over it.', w: 'Going Dutch is the default.' }
      },
      {
        emoji: '🍟', tag: { zh: '点餐', en: 'Ordering' }, scope: { zh: '餐厅', en: 'Restaurants' },
        zh: { t: 'chips 是薯条，crisps 是薯片', d: '点餐时说清楚，别指望 “fries”。', w: '同一个词在英美指向不同东西，点错会上错菜。' },
        en: { t: 'Chips are fries, crisps are chips', d: 'Say what you mean.', w: 'The words point to different food.' }
      },
      {
        emoji: '🤝', tag: { zh: '称呼', en: 'Address' }, scope: { zh: '职场 / 社团', en: 'Work and societies' },
        zh: { t: '很快就可以直呼名字', d: '跟着对方自我介绍的方式叫。', w: '正式程度下降得快，一直用 title 反而显得生分。' },
        en: { t: 'First names come quickly', d: 'Follow how they introduce themselves.', w: 'Staying on titles feels distant.' }
      },
      {
        emoji: '🎂', tag: { zh: '生日', en: 'Birthday' }, scope: { zh: '办公室生日', en: 'Office birthdays' },
        zh: { t: '生日自己带蛋糕来', d: '寿星买蛋糕请大家，同事凑钱送礼。', w: '和“被请”相反，生日的人负责发起。' },
        en: { t: 'Bring the cake to the office', d: 'The birthday person provides it.', w: 'You initiate rather than being hosted.' }
      },
      {
        emoji: '🚭', tag: { zh: '公共空间', en: 'Public space' }, scope: { zh: '餐厅 / pub / 车站', en: 'Restaurants, pubs, stations' },
        zh: { t: '室内全面禁烟', d: '包括门口屋檐下，别想着“就一口”。', w: '禁烟令执行得很实。' },
        en: { t: 'Smoking indoors is banned', d: 'Doorways included.', w: 'The ban is enforced.' }
      },
      {
        emoji: '☕', tag: { zh: '邀约', en: 'Invitations' }, scope: { zh: '被邀请时', en: 'Being invited' },
        zh: { t: '「tea」可能指晚饭', d: '北部和部分家庭里 tea = dinner，别以为是喝茶。', w: '同一个词在南北指向不同的一餐，问一句最保险。' },
        en: { t: '"Tea" can mean dinner', d: 'Especially in the north.', w: 'The word shifts meaning by region.' }
      },
      {
        emoji: '🏠', tag: { zh: '社交', en: 'Socialising' }, scope: { zh: '闲聊', en: 'Small talk' },
        zh: { t: '随口邀请未必是邀请', d: '没有具体时间地点，就当礼貌话。', w: '礼貌性邀请很常见，认真追问反而让对方为难。' },
        en: { t: 'A casual "come round" may be politeness', d: 'Without a date, it is not a plan.', w: 'Asking for specifics puts them on the spot.' }
      },
      {
        emoji: '🍵', tag: { zh: '饮食', en: 'Food' }, scope: { zh: '喝茶', en: 'Tea' },
        zh: { t: '茶默认加奶', d: '想要清茶要说 black tea 或 lemon tea。', w: '这里的“tea”指的是加奶的那杯，默认值不同。' },
        en: { t: 'Tea comes with milk by default', d: 'Ask for black or lemon tea.', w: 'Default settings differ.' }
      },
      {
        emoji: '🚻', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '问洗手间', en: 'Asking for the toilet' },
        zh: { t: '洗手间叫 loo 或 toilet', d: '餐厅里问“loo”最自然。', w: 'bathroom 在这里指浴室，容易指错地方。' },
        en: { t: 'Say loo or toilet', d: 'Bathroom means the room with a bath.', w: 'Word choice avoids a wrong turn.' }
      },
      {
        emoji: '🎓', tag: { zh: '课堂', en: 'Classroom' }, scope: { zh: 'tutorial / seminar', en: 'Tutorials and seminars' },
        zh: { t: '小课要真的发言', d: '沉默会被记成没准备。', w: '小课的存在意义就是讨论，参与度常计入成绩。' },
        en: { t: 'Speak in tutorials', d: 'Silence reads as unprepared.', w: 'Tutorials exist to be discussed in.' }
      },
      {
        emoji: '🍺', tag: { zh: '酒馆', en: 'Pubs' }, scope: { zh: 'pub 打烊前', en: 'Closing time' },
        zh: { t: '打烊前会摇铃', d: 'last orders 之后还能点最后一轮。', w: '铃声是最后一次机会，不是催你走。' },
        en: { t: 'The bell means last orders', d: 'One final round is still allowed.', w: 'It is the last chance, not a signal to leave.' }
      },
      {
        emoji: '🚌', tag: { zh: '出行', en: 'Getting around' }, scope: { zh: '坐公交', en: 'Taking the bus' },
        zh: { t: '公交要招手才停', d: '站牌下不招手，车可能直接开过去。', w: '不是所有站都必停，需要给司机信号。' },
        en: { t: 'Hail the bus or it may not stop', d: 'Not every stop is served by default.', w: 'The driver needs a signal.' }
      },
      {
        emoji: '🎄', tag: { zh: '圣诞', en: 'Christmas' }, scope: { zh: '圣诞餐桌', en: 'Christmas dinner' },
        zh: { t: '圣诞拉炮要两人对拉', d: '里面有小礼物和纸帽，戴上就对了。', w: '拉炮是餐桌开场，不拉就少了一个环节。' },
        en: { t: 'Pull the cracker with your neighbour', d: 'Paper hat goes on your head.', w: 'The cracker opens the meal.' }
      },
      {
        emoji: '🕐', tag: { zh: '时间', en: 'Timing' }, scope: { zh: '社交邀约', en: 'Social invitations' },
        zh: { t: '社交场合晚到十分钟正常', d: '写 19:30，19:40 到不算无礼。', w: '准点到达会让主人还没准备好，但商务场合必须准时。' },
        en: { t: 'Ten minutes late is fine socially', d: 'Business is different.', w: 'Arriving exactly on time catches the host out.' }
      },
      {
        emoji: '🍮', tag: { zh: '餐桌', en: 'Table manners' }, scope: { zh: '点甜点', en: 'Ordering dessert' },
        zh: { t: '甜点常叫 pudding', d: '不管是不是布丁。', w: 'pudding 在这里指“甜点”这一类，不是特定食物。' },
        en: { t: 'Dessert is often called pudding', d: 'Whatever it actually is.', w: 'Pudding means the course, not the food.' }
      },
      {
        emoji: '👋', tag: { zh: '问候', en: 'Greeting' }, scope: { zh: '见面', en: 'Meeting' },
        zh: { t: '握手或拥抱要看对方', d: '第一次见面握手，熟悉之后可能变成拥抱。', w: '别先伸手抱，等对方给出信号。' },
        en: { t: 'Handshake or hug depends on them', d: 'First meetings shake; friends may hug.', w: 'Wait for the signal.' }
      },
      {
        emoji: '🚰', tag: { zh: '日常', en: 'Everyday' }, scope: { zh: '出门喝水', en: 'Drinking water out' },
        zh: { t: '街头有直饮水', d: '公园和车站常有饮水点，可以带空瓶。', w: '公共饮水是基础设施，不必一直买瓶装水。' },
        en: { t: 'Free drinking fountains exist', d: 'Parks and stations; carry an empty bottle.', w: 'Public water is infrastructure.' }
      },
      {
        emoji: '🧾', tag: { zh: '钱', en: 'Money' }, scope: { zh: '餐厅结账', en: 'Paying in restaurants' },
        zh: { t: '服务费是自愿的', d: '账单上没有 service charge 时，留 10% 左右。', w: '有的店已含服务费，看清再决定。' },
        en: { t: 'Service charge is optional', d: 'If it is not on the bill, leave about 10%.', w: 'Some places include it, so check.' }
      },
      {
        emoji: '🌡️', tag: { zh: '居家', en: 'At home' }, scope: { zh: '冬天室内', en: 'Indoors in winter' },
        zh: { t: '室内暖气足，冬天穿短袖', d: '出门再加大衣，别一层层穿死。', w: '室内外温差极大，叠穿加一件外套最实用。' },
        en: { t: 'Heating is strong indoors', d: 'T-shirt inside, coat on the way out.', w: 'The indoor-outdoor gap is huge.' }
      }
    ]
  }
};
