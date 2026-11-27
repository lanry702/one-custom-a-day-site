/* ============================================================
   一日一讲究 / One Custom a Day — 当地语言 / local language lines
   ------------------------------------------------------------
   卡片原来只有中文和英文。对日本、韩国、德国、巴西、中东这些地区，
   当地语言才是那里真正在用的语言，所以每个节日补一条：
   语言名 / 节日的当地叫法 / 当天真会说的一句话 / 罗马字 / 中文对照。

   只覆盖「本地语言既不是中文也不是英文」的地区——中文区和英国区
   的当地语言本来就已经出现在卡片上了，不需要重复。

   Used only in 双语 mode: single-language modes stay clean.
   ============================================================ */
window.CULTURE_LOCAL_LINES = {

  jp: {
    '2026-02-03': { tag: '日本語', n: '節分', roman: 'Setsubun', say: '鬼は外、福は内', sayRoman: 'oni wa soto, fuku wa uchi', zh: '鬼出去，福进来' },
    '2026-03-27': { tag: '日本語', n: '花見', roman: 'Hanami', say: '桜がきれいですね', sayRoman: 'sakura ga kirei desu ne', zh: '樱花真好看' },
    '2026-04-29': { tag: '日本語', n: 'ゴールデンウィーク', roman: 'Gōruden Wīku', say: 'お休みはどこか行きますか', sayRoman: 'oyasumi wa dokoka ikimasu ka', zh: '假期打算去哪儿吗' },
    '2026-07-07': { tag: '日本語', n: '七夕', roman: 'Tanabata', say: '短冊に願いを書く', sayRoman: 'tanzaku ni negai o kaku', zh: '把愿望写在短册上' },
    '2026-08-13': { tag: '日本語', n: 'お盆', roman: 'Obon', say: 'ご先祖さまをお迎えする', sayRoman: 'gosenzo-sama o omukae suru', zh: '迎接祖先回家' },
    '2026-11-15': { tag: '日本語', n: '七五三', roman: 'Shichi-Go-San', say: 'おめでとうございます', sayRoman: 'omedetō gozaimasu', zh: '恭喜' },
    '2026-11-23': { tag: '日本語', n: '紅葉', roman: 'Kōyō', say: '紅葉が見ごろです', sayRoman: 'kōyō ga migoro desu', zh: '红叶正当季' },
    '2026-12-25': {
      romaji: 'Kurisumasu / Merii Kurisumasu',
      tag: '日本語',
      n: 'クリスマス',
      say: 'メリークリスマス！',
      zh: '圣诞快乐'
    },
    '2026-12-31': { tag: '日本語', n: '年末年始', roman: 'Nenmatsu Nenshi', say: 'よいお年をお迎えください', sayRoman: 'yoi otoshi o omukae kudasai', zh: '祝你过个好年' }
  },

  kr: {
    '2026-02-17': { tag: '한국어', n: '설날', roman: 'Seollal', say: '새해 복 많이 받으세요', sayRoman: 'saehae bok mani badeuseyo', zh: '新年多福' },
    '2026-03-01': { tag: '한국어', n: '삼일절', roman: 'Samiljeol', say: '대한 독립 만세', sayRoman: 'daehan dongnip manse', zh: '大韩独立万岁' },
    '2026-05-05': { tag: '한국어', n: '어린이날', roman: 'Eorininal', say: '어린이날 축하해요', sayRoman: 'eorininal chukhahaeyo', zh: '儿童节快乐' },
    '2026-06-06': { tag: '한국어', n: '현충일', roman: 'Hyeonchungil', say: '잠시 묵념하겠습니다', sayRoman: 'jamsi mungnyeom hagetseumnida', zh: '请默哀片刻' },
    '2026-08-15': { tag: '한국어', n: '광복절', roman: 'Gwangbokjeol', say: '대한민국 만세', sayRoman: 'daehanminguk manse', zh: '大韩民国万岁' },
    '2026-09-25': { tag: '한국어', n: '추석', roman: 'Chuseok', say: '풍성한 한가위 되세요', sayRoman: 'pungseonghan hangawi doeseyo', zh: '祝中秋丰足' },
    '2026-11-19': { tag: '한국어', n: '수능', roman: 'Suneung', say: '수능 대박 나세요', sayRoman: 'suneung daebak naseyo', zh: '祝你考试大吉' },
    '2026-12-25': { tag: '한국어', n: '크리스마스', roman: 'Keuriseumaseu', say: '메리 크리스마스', sayRoman: 'meri keuriseumaseu', zh: '圣诞快乐' }
  },

  de: {
    '2026-02-16': { tag: 'Deutsch', n: 'Rosenmontag', say: 'Alaaf! / Helau!', zh: '狂欢节的口号（科隆 / 美因茨不同）' },
    '2026-03-29': { tag: 'Deutsch', n: 'Sommerzeit', say: 'Die Uhr wird vorgestellt', zh: '时钟要拨快一小时' },
    '2026-04-05': { tag: 'Deutsch', n: 'Ostern', say: 'Frohe Ostern!', zh: '复活节快乐' },
    '2026-05-01': { tag: 'Deutsch', n: 'Tag der Arbeit', say: 'Frohen 1. Mai!', zh: '五一快乐' },
    '2026-09-19': { tag: 'Deutsch', n: 'Oktoberfest', say: 'Prost!', zh: '干杯' },
    '2026-10-03': { tag: 'Deutsch', n: 'Tag der Deutschen Einheit', say: 'Einigkeit und Recht und Freiheit', zh: '统一、正义与自由（国歌首句）' },
    '2026-11-29': { tag: 'Deutsch', n: 'erster Advent', say: 'Schönen ersten Advent!', zh: '祝第一个降临节' },
    '2026-12-06': { tag: 'Deutsch', n: 'Nikolaustag', say: 'Frohen Nikolaustag!', zh: '圣尼古拉日快乐' },
    '2026-12-25': {
      tag: 'Deutsch',
      n: 'Weihnachten',
      say: 'Frohe Weihnachten!',
      zh: '圣诞快乐'
    }
  },

  br: {
    '2026-02-16': { tag: 'Português', n: 'Carnaval', say: 'Bom Carnaval!', zh: '狂欢节快乐' },
    '2026-04-03': { tag: 'Português', n: 'Sexta-feira Santa', say: 'Boa Páscoa!', zh: '复活节好' },
    '2026-06-24': { tag: 'Português', n: 'Festa Junina', say: 'Viva São João!', zh: '圣若昂万岁' },
    '2026-08-09': { tag: 'Português', n: 'Dia dos Pais', say: 'Feliz Dia dos Pais!', zh: '父亲节快乐' },
    '2026-09-07': { tag: 'Português', n: 'Independência', say: 'Ordem e progresso', zh: '秩序与进步（国旗上的话）' },
    '2026-10-12': { tag: 'Português', n: 'Dia das Crianças', say: 'Feliz Dia das Crianças!', zh: '儿童节快乐' },
    '2026-11-02': { tag: 'Português', n: 'Finados', say: 'Que descansem em paz', zh: '愿他们安息' },
    '2026-12-31': { tag: 'Português', n: 'Réveillon', say: 'Feliz Ano Novo!', zh: '新年快乐' },
    '2026-12-25': {
      tag: 'Português',
      n: 'Natal',
      say: 'Feliz Natal!',
      zh: '圣诞快乐'
    }
  },

  ae: {
    '2026-02-18': { tag: 'العربية', n: 'رمضان', roman: 'Ramadan', say: 'رمضان كريم', sayRoman: 'Ramadan Kareem', zh: '斋月吉庆' },
    '2026-03-20': { tag: 'العربية', n: 'عيد الفطر', roman: 'Eid al-Fitr', say: 'عيد مبارك', sayRoman: 'Eid Mubarak', zh: '节日吉庆' },
    '2026-05-27': { tag: 'العربية', n: 'عيد الأضحى', roman: 'Eid al-Adha', say: 'كل عام وأنتم بخير', sayRoman: 'kull aam wa antum bikhayr', zh: '愿你年年安好' },
    '2026-06-16': { tag: 'العربية', n: 'السنة الهجرية', roman: 'al-Sana al-Hijriyya', say: 'عام هجري سعيد', sayRoman: 'aam hijri saeed', zh: '伊斯兰新年吉庆' },
    '2026-09-23': { tag: 'العربية', n: 'اليوم الوطني السعودي', roman: 'al-Yawm al-Watani', say: 'دام عزك يا وطن', sayRoman: 'dam azzok ya watan', zh: '愿祖国荣耀长存' },
    '2026-11-30': { tag: 'العربية', n: 'يوم الشهيد', roman: 'Yawm al-Shahid', say: 'ذكرى خالدة', sayRoman: 'dhikra khalida', zh: '永志不忘' },
    '2026-12-02': { tag: 'العربية', n: 'اليوم الوطني', roman: 'al-Yawm al-Watani', say: 'كل عام والإمارات بخير', sayRoman: 'kull aam wal-Imarat bikhayr', zh: '愿阿联酋年年安好' },
    '2026-12-31': { tag: 'العربية', n: 'رأس السنة', roman: 'Raʼs al-Sana', say: 'كل عام وأنتم بخير', sayRoman: 'kull aam wa antum bikhayr', zh: '新年安好' }
  }
};
