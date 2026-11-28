/* ============================================================
   一日一讲究 / One Custom a Day — per-festival notes
   ------------------------------------------------------------
   One actionable practice for each festival, keyed by the event's
   exact date. This is what makes a festival card a festival card:
   everything shown below the banner is about THAT festival.

   为什么单独一个表 / Why a separate table:
   节日与规矩是多对多的关系（中秋的规矩不该出现在重阳），
   用日期做键比把 tips 塞进每个 event 对象更好维护，
   校验脚本会检查这里的每个日期都能对上 events.js 里的节日。
   ============================================================ */
window.CULTURE_EVENT_TIPS = {

  cn: {
    '2026-02-17': [{
      zh: { t: '红包用双手递、双手接', d: '给晚辈用双手递，收到的人双手接，先道谢再收好。', w: '红包的“压岁”本意是压住邪祟，双手是把这个动作当回事。' },
      en: { t: 'Give and receive red envelopes with both hands', d: 'Both hands, thank first, put it away.', w: 'The envelope is meant to press down bad luck; two hands mark it as serious.' }
    }],
    '2026-03-03': [{
      zh: { t: '汤圆要盛双数', d: '每碗盛双数，别只给一个。', w: '“双”对应团圆完整，单数像落单。' },
      en: { t: 'Serve the rice balls in even numbers', d: 'Two, four, six — never one.', w: 'Even numbers stand for a whole family; one looks left alone.' }
    }],
    '2026-04-05': [{
      zh: { t: '说「清明安康」，不说快乐', d: '发消息用安康、平安。', w: '这是祭扫的节日，祝福落在平安上才合场合。' },
      en: { t: 'Wish people a peaceful Qingming, not a happy one', d: 'Say safe and well, not happy.', w: 'It is a grave-sweeping day; happiness clashes with the occasion.' }
    }],
    '2026-06-19': [{
      zh: { t: '端午说「安康」', d: '祝福用安康，粽子成串送没问题。', w: '端午源自驱疫避邪，祝福落在健康而非快乐。' },
      en: { t: 'Wish health, not happiness, at Dragon Boat', d: 'Say healthy and safe; a string of zongzi is a fine gift.', w: 'The festival began as a ward against illness, so the wish is health.' }
    }],
    '2026-09-25': [{
      zh: { t: '月饼整盒送，别拆单', d: '送礼整盒提着，不要从盒里拿两块。', w: '成盒成双对应团圆，散装像随手分的。' },
      en: { t: 'Gift mooncakes by the box', d: 'Never hand over two from an opened box.', w: 'A full box stands for reunion; loose ones look like leftovers.' }
    }],
    '2026-10-01': [{
      zh: { t: '出行要提前一个月定', d: '开售即抢，往返票一起买。', w: '七天假全国同时流动，晚一天价格和余票都会变。' },
      en: { t: 'Book a month ahead for the golden week', d: 'Buy both legs the day tickets open.', w: 'The whole country moves at once.' }
    }],
    '2026-10-18': [{
      zh: { t: '给长辈打个电话', d: '问候长者，或带一份重阳糕。', w: '“九”与“久”同音，敬老祝寿是这一天的本意。' },
      en: { t: 'Call the older people in your life', d: 'A greeting, or a box of double-ninth cake.', w: 'Nine sounds like “long lasting”; the day is about elders.' }
    }],
    '2026-12-24': [{
      zh: { t: '一个苹果就够，别买贵的', d: '包好一个苹果，同学朋友之间最常见。', w: '「苹」与「平」同音，送的是那句平安，不是水果本身。' },
      en: { t: 'One apple is the whole gift', d: 'A single wrapped apple, nothing fancier.', w: 'Apple (苹) sounds like peace (平); the fruit carries the wish.' }
    }],
    '2026-12-22': [{
      zh: { t: '先问一句「你们家吃饺子还是汤圆」', d: '别替对方决定，也别开玩笑站队。', w: '这是南北差异最明显的一天，问一句最稳。' },
      en: { t: 'Ask: dumplings or rice balls?', d: 'Do not decide for them, and do not take sides as a joke.', w: 'It is the clearest north-south divide on the calendar.' }
    }]
  },

  jp: {
    '2026-02-03': [{
      zh: { t: '撒豆要喊出来', d: '一边撒一边喊「鬼出去，福进来」，吃惠方卷时不出声。', w: '喊词本身是仪式的一部分，安静撒豆等于没做。' },
      en: { t: 'Shout while you throw the beans', d: '“Demons out, fortune in” — and eat the lucky roll in silence.', w: 'The chant is the ritual; silent throwing is not the thing.' }
    }],
    '2026-03-27': [{
      zh: { t: '别摇树枝，垃圾带走', d: '不折枝、不摇树，席子自己收。', w: '樱花是明年还会开的，摇树会伤到花芽。' },
      en: { t: 'Do not shake the branches', d: 'No picking, no shaking; take your mat and rubbish home.', w: 'The buds are next year’s blossom.' }
    }],
    '2026-04-29': [{
      zh: { t: '黄金周别指望随到随走', d: '提前订指定席，大件行李用宅急便。', w: '全国同时休假，自由席基本站满。' },
      en: { t: 'Do not count on walking onto a train', d: 'Reserve seats; send luggage ahead.', w: 'The whole country travels at once.' }
    }],
    '2026-07-07': [{
      zh: { t: '愿望写具体，挂在竹枝上', d: '短册写清一件事，写完再挂。', w: '把愿望交给竹枝是习俗本身，写具体才算真的许愿。' },
      en: { t: 'Write one specific wish, then hang it', d: 'One thing per strip.', w: 'Handing the wish to the bamboo is the custom.' }
    }],
    '2026-08-13': [{
      zh: { t: '盂兰盆的票要更早订', d: '返乡高峰，新干线与酒店都紧张。', w: '迎祖灵的返乡潮是一年最挤的两次之一。' },
      en: { t: 'Book earlier than usual for Obon', d: 'Trains and hotels sell out.', w: 'One of the two biggest travel peaks of the year.' }
    }],
    '2026-11-15': [{
      zh: { t: '七五三早上去神社', d: '上午人少，拍照也顺。', w: '三、五、七岁的家庭集中在同一天参拜。' },
      en: { t: 'Go to the shrine in the morning', d: 'Fewer families, easier photos.', w: 'Every three, five and seven year old goes the same day.' }
    }],
    '2026-11-23': [{
      zh: { t: '寺院开门就进', d: '开门前排队，十点后基本走不动。', w: '红叶季的京都，排队一小时是常态。' },
      en: { t: 'Be there when the gates open', d: 'Queue before opening; by ten it is a crawl.', w: 'An hour in line is normal in leaf season.' }
    }],
    '2026-12-31': [{
      zh: { t: '1–3 日先把吃的买好', d: '年末年始多数店铺关门或缩短营业。', w: '这是全国性休息，不是个别商家偷懒。' },
      en: { t: 'Stock up before 1 January', d: 'Most shops close or shorten hours.', w: 'A nationwide break, not a few shops slacking.' }
    }],
    '2026-12-25': [{
      zh: { t: '炸鸡和蛋糕要提前订', d: '24 日的蛋糕与炸鸡套餐常常提前一周售完。', w: '圣诞在日本是消费节日，热门店当天基本买不到。' },
      en: { t: 'Book the chicken and the cake early', d: 'The 24th sells out a week ahead at popular shops.', w: 'Christmas here is a shopping season, not a day off.' }
    }]
  },

  kr: {
    '2026-02-17': [{
      zh: { t: '行礼与接钱都用双手', d: '세배 之后双手接压岁钱，说一句祝福。', w: '这一天“双手”是基本的礼仪单位。' },
      en: { t: 'Both hands for the bow and the money', d: 'After sebae, receive with both hands and say thanks.', w: 'Two hands is the unit of politeness today.' }
    }],
    '2026-03-01': [{
      zh: { t: '纪念日不安排庆祝', d: '不约酒局、不发庆祝动态。', w: '这是独立运动的纪念日，气氛庄重。' },
      en: { t: 'No celebrations on this day', d: 'Skip drinks and party posts.', w: 'It commemorates the independence movement.' }
    }],
    '2026-05-05': [{
      zh: { t: '乐园与博物馆当天爆满', d: '提前订票，或改去大公园。', w: '全国孩子同一天被带出门。' },
      en: { t: 'Expect every family attraction to be full', d: 'Book ahead or pick a park.', w: 'Every child in the country goes out that day.' }
    }],
    '2026-06-06': [{
      zh: { t: '上午十点停下默哀', d: '听到鸣笛起身，室内也一样。', w: '显忠日是全国统一的默哀时刻。' },
      en: { t: 'Stand still at 10am', d: 'A siren sounds; stand indoors too.', w: 'The whole country observes one minute of silence.' }
    }],
    '2026-08-15': [{
      zh: { t: '看到国旗别奇怪', d: '公寓阳台挂太极旗是常见做法。', w: '光复节挂旗是普遍习惯。' },
      en: { t: 'Flags everywhere is normal', d: 'Balconies hang the taegukgi.', w: 'Standard practice on Liberation Day.' }
    }],
    '2026-09-25': [{
      zh: { t: '松饼做小一点', d: '송편 做得小巧，长辈会夸手巧。', w: '松饼的大小被当作手艺的标准。' },
      en: { t: 'Make the songpyeon small', d: 'Neat and small earns compliments.', w: 'Size is read as skill.' }
    }],
    '2026-11-19': [{
      zh: { t: '考试日别排面试和航班', d: '上午有航班与交通调整。', w: '全国为考生让路，日程会被打乱。' },
      en: { t: 'Avoid interviews and flights that morning', d: 'Flights and traffic are adjusted.', w: 'The country yields to exam takers.' }
    }],
    '2026-12-25': [{
      zh: { t: '圣诞更像情侣与家庭的节日', d: '餐厅当晚难订，礼物偏小而精。', w: '这里的圣诞不主打狂欢，主打约会与家人。' },
      en: { t: 'Christmas is for couples and family', d: 'Restaurants fill up; gifts are small and precise.', w: 'Not a party night — a date night.' }
    }]
  },

  de: {
    '2026-02-16': [{
      zh: { t: '口号跟着城市喊', d: '科隆喊 Alaaf，美因茨喊 Helau。', w: '两个城市的口号不同，喊错会被当场笑。' },
      en: { t: 'Use the local carnival greeting', d: '“Alaaf” in Cologne, “Helau” in Mainz.', w: 'Getting it wrong is the local joke.' }
    }],
    '2026-03-29': [{
      zh: { t: '前一晚把表拨快', d: '周日少睡一小时，周一别排早会。', w: '切换在凌晨，很多人周一迟到。' },
      en: { t: 'Move the clocks the night before', d: 'An hour of sleep vanishes; no early Monday meetings.', w: 'The switch happens overnight and catches people out.' }
    }],
    '2026-09-19': [{
      zh: { t: '帐篷位要提前一年订', d: '没订位只能在园子里逛。', w: '啤酒帐篷的桌子是按年预订的。' },
      en: { t: 'Tent tables are booked a year ahead', d: 'Without a booking you are just walking around.', w: 'Tables are reserved annually.' }
    }],
    '2026-10-03': [{
      zh: { t: '先查今年在哪个城市办', d: '统一日庆典由各州轮流主办。', w: '城市每年轮换，活动随之搬家。' },
      en: { t: 'Check which city hosts this year', d: 'The host state rotates.', w: 'The celebration moves with the host.' }
    }],
    '2026-11-29': [{
      zh: { t: '买热红酒别把杯子带走', d: '杯子有押金，还杯退钱。', w: '押金制让杯子能回收，也成了收集品。' },
      en: { t: 'Return the mulled wine cup', d: 'There is a deposit on it.', w: 'The deposit keeps the cups in circulation.' }
    }],
    '2026-12-06': [{
      zh: { t: '前一晚把鞋擦干净放门口', d: '第二天鞋里有糖果；不擦鞋只有树枝。', w: '擦鞋是这一天的“仪式动作”。' },
      en: { t: 'Clean your shoes and leave them out', d: 'Sweets appear overnight; dirty shoes get a stick.', w: 'Cleaning the shoes is the ritual.' }
    }],
    '2026-05-01': [{
      zh: { t: '避开游行路段', d: '柏林的 Kreuzberg 一带下午开始封路。', w: '工会游行是这一天的主戏，封路是常态而不是意外。' },
      en: { t: 'Steer clear of the march routes', d: 'Kreuzberg in Berlin closes from the afternoon.', w: 'Union marches are the main event; closures are standard.' }
    }],
    '2026-04-05': [{
      zh: { t: '周五到周一商店关门', d: '周四前把食物买好。', w: 'Karfreitag 到 Ostermontag 是连续假日。' },
      en: { t: 'Shop before Good Friday', d: 'Most shops shut until Monday.', w: 'Four days of closure.' }
    }],
    '2026-12-25': [{
      zh: { t: '采购提前到 24 日中午', d: '24 日下午起超市与面包房陆续关门，26 日多数仍关。', w: '这两天都是法定假日，连药店也只留值班窗口。' },
      en: { t: 'Shop before midday on the 24th', d: 'Supermarkets and bakeries wind down on the afternoon of the 24th and stay shut on the 26th.', w: 'Both days are public holidays; even pharmacies keep a skeleton service.' }
    }]
  },

  br: {
    '2026-02-16': [{
      zh: { t: '街头 bloco 免费，但别带贵重物', d: '手机放前面口袋，别背大包。', w: '人群极密，节期是扒手最活跃的时候。' },
      en: { t: 'Street blocos are free — travel light', d: 'Phone in a front pocket, no big bag.', w: 'Crowds are dense and pickpockets work the season.' }
    }],
    '2026-04-03': [{
      zh: { t: '这天很多家庭吃鱼', d: '餐厅的鱼会卖光，早点点单。', w: '宗教传统上这天不吃红肉。' },
      en: { t: 'Many families eat fish that day', d: 'Fish sells out; order early.', w: 'No red meat on Good Friday by tradition.' }
    }],
    '2026-06-24': [{
      zh: { t: '穿成「乡下人」才是对的', d: '格子衬衫、草帽、画小胡子。', w: '扮成 caipira 是这个节的玩法本身。' },
      en: { t: 'Dressing as a country bumpkin is the point', d: 'Check shirt, straw hat, drawn-on moustache.', w: 'Playing caipira is the festival.' }
    }],
    '2026-08-09': [{
      zh: { t: '父亲节是八月第二个周日', d: '餐厅全天爆满，提前订。', w: '日期按周日算，不固定。' },
      en: { t: 'Father’s Day is the second Sunday of August', d: 'Book the restaurant.', w: 'The date moves with the Sunday.' }
    }],
    '2026-09-07': [{
      zh: { t: '穿绿黄两色', d: '球衣最应景。', w: '国旗色就是球队色，穿对了就融进去了。' },
      en: { t: 'Wear green and yellow', d: 'A football shirt is ideal.', w: 'The flag colours are the team colours.' }
    }],
    '2026-10-12': [{
      zh: { t: '商场儿童活动人多，上午去', d: '下午排队时间长。', w: '与圣母日同一天，全国放假。' },
      en: { t: 'Go in the morning', d: 'Queues build after lunch.', w: 'A national holiday shared with Our Lady of Aparecida.' }
    }],
    '2026-11-02': [{
      zh: { t: '墓地是安静场合', d: '别大声说笑、别自拍。', w: '这是扫墓日，不是节庆。' },
      en: { t: 'Keep it quiet at the cemetery', d: 'No loud talk, no selfies.', w: 'A day of remembrance, not celebration.' }
    }],
    '2026-12-31': [{
      zh: { t: '穿白色，跳七道浪', d: '海边人多，提前到并看好随身物。', w: '白色与七道浪是跨年的固定讲究。' },
      en: { t: 'Wear white and jump seven waves', d: 'Arrive early; watch your things.', w: 'White and seven waves are the standard ritual.' }
    }],
    '2026-12-25': [{
      zh: { t: '聚餐在 24 日夜里，不在 25 日中午', d: '圣诞晚餐订在平安夜，25 日多是家里继续吃与去海边。', w: '巴西的圣诞重心在 24 日晚上，25 日更像收尾。' },
      en: { t: 'The meal is on the night of the 24th', d: 'Christmas dinner belongs to Christmas Eve; the 25th is leftovers and the beach.', w: 'The weight of the holiday sits on the 24th, not the 25th.' }
    }]
  },

  ae: {
    '2026-02-18': [{
      zh: { t: '白天连水也别在街上喝', d: '办公室内可以，公共场合不行。', w: '斋月是公共仪式，不只是个人禁食。' },
      en: { t: 'Not even water in public by day', d: 'Fine indoors; not on the street.', w: 'Fasting is a shared public observance.' }
    }],
    '2026-03-20': [{
      zh: { t: '把购物安排到日落后', d: '白天多数店关，晚上才开。', w: '作息整体移到夜间。' },
      en: { t: 'Shop after sunset', d: 'Most places shut by day and open late.', w: 'The day shifts to night.' }
    }],
    '2026-05-27': [{
      zh: { t: '避开这几天飞', d: '与朝觐同期，机场与关卡极挤。', w: '宗教客流叠加在正常客流上。' },
      en: { t: 'Avoid flying on these days', d: 'Airports and borders are jammed.', w: 'Pilgrim traffic stacks on normal traffic.' }
    }],
    '2026-06-16': [{
      zh: { t: '这一天不安排庆祝', d: '宗教纪念日，气氛庄重。', w: '伊斯兰新年不是狂欢式跨年。' },
      en: { t: 'Do not plan a celebration', d: 'A solemn religious day.', w: 'Not a party new year.' }
    }],
    '2026-09-23': [{
      zh: { t: '穿绿或戴绿色饰品', d: '街上会分发小旗。', w: '绿色是沙特的国家色。' },
      en: { t: 'Wear green', d: 'Flags get handed out on the street.', w: 'Green is the national colour.' }
    }],
    '2026-11-30': [{
      zh: { t: '11/30 不安排庆祝', d: '这是悼念日，降半旗。', w: '纪念殉职者，气氛肃穆。' },
      en: { t: 'No celebrations on 30 November', d: 'A commemoration day, flags at half-mast.', w: 'It honours the fallen.' }
    }],
    '2026-12-02': [{
      zh: { t: '国庆假期有大型促销', d: '商场人多，安排在工作日晚上。', w: '国庆是购物季的起点。' },
      en: { t: 'Expect big sales', d: 'Go on a weekday evening.', w: 'National Day opens the shopping season.' }
    }],
    '2026-12-31': [{
      zh: { t: '塔周边提前几小时封路', d: '要么下午就到，要么订能看到塔的位置。', w: '人流按小时增长，晚到只能在外围。' },
      en: { t: 'Roads near the tower close hours early', d: 'Arrive in the afternoon or book a view.', w: 'Crowds build by the hour.' }
    }]
  },

  gb: {
    '2026-02-17': [{
      zh: { t: '柠檬提前一天买', d: '当天超市的柠檬和糖会卖空。', w: '全国同一天做薄饼。' },
      en: { t: 'Buy lemons the day before', d: 'They sell out on the day.', w: 'Everyone cooks pancakes at once.' }
    }],
    '2026-04-05': [{
      zh: { t: '四天连假，长途要提前订', d: 'Good Friday 到 Easter Monday。', w: '这段时间铁路与公路都满。' },
      en: { t: 'Book long trips early', d: 'Four days off from Good Friday.', w: 'Roads and trains fill up.' }
    }],
    '2026-07-05': [{
      zh: { t: '门外排队买当日票是传统', d: '带伞、防晒和水，排几小时正常。', w: 'The Queue 按到达顺序发票，来晚了没有。' },
      en: { t: 'Queue on the day for a ground pass', d: 'Bring water, sun cream, umbrella.', w: 'The Queue allocates tickets by arrival.' }
    }],
    '2026-08-30': [{
      zh: { t: '不带贵重物，约好集合点', d: '伦敦西部封路，手机信号会挤爆。', w: '这是欧洲最大的街头活动之一。' },
      en: { t: 'Travel light and fix a meeting point', d: 'Roads close; mobile data jams.', w: 'One of Europe’s biggest street events.' }
    }],
    '2026-11-05': [{
      zh: { t: '宠物提前关窗', d: '烟花持续到深夜，狗会受惊。', w: '全国同一晚放烟花。' },
      en: { t: 'Shut the windows for pets', d: 'Fireworks run late.', w: 'The whole country does it the same night.' }
    }],
    '2026-11-11': [{
      zh: { t: '11 点停下默哀两分钟', d: '街上、办公室里都会静下来。', w: '纪念一战停战时刻。' },
      en: { t: 'Stop for two minutes at 11am', d: 'Street and office go quiet.', w: 'It marks the 1918 armistice.' }
    }],
    '2026-12-25': [{
      zh: { t: '25 日公交基本停运', d: '提前囤食物，查 26 日班次。', w: 'Boxing Day 才有部分恢复。' },
      en: { t: 'Public transport largely stops', d: 'Stock up; check the 26th.', w: 'Partial service returns on Boxing Day.' }
    }],
    '2026-12-31': [{
      zh: { t: '爱丁堡街头派对要买票', d: '提前订票与住宿。', w: 'Hogmanay 是售票活动，不是随便逛。' },
      en: { t: 'Edinburgh’s street party is ticketed', d: 'Book the ticket and the room early.', w: 'Hogmanay is a ticketed event.' }
    }]
  }
};
