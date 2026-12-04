/* ============================================================
   一日一讲究 / One Custom a Day — app logic
   Vanilla JS. No dependencies, no network calls.
   ============================================================ */
(function () {
  'use strict';

  /* -------- Rename here only. 改名字只改这里。 -------- */
  var APP = { zh: '一日一讲究', en: 'One Custom a Day' };

  /* Shown in the About dialog and logged once on boot: without it there is no
     way to tell "the fix does not work" from "the browser is running last
     night's file". Bump it with every release. */
  var BUILD = '20261126d34';

  var DATA = window.CULTURE_DATA;
  var EVENTS = window.CULTURE_EVENTS || {};
  var EVENT_TIPS = window.CULTURE_EVENT_TIPS || {};
  var LOCAL_LINES = window.CULTURE_LOCAL_LINES || {};
  var REGION_IDS = Object.keys(DATA);

  /* ---------------- Region registry ----------------
     Core regions ship inside data.js / events.js, so the page runs with
     zero network requests. Everything else is a static JSON "pack" that
     is fetched on demand and cached in localStorage — no backend, no key,
     and still offline once installed.
     ------------------------------------------------- */

  var PACK_INDEX_URL = 'packs/index.json';
  var PACK_KEY = 'ec.packs.v1';
  var REGIONS = {};

  function loadInstalled() {
    try { return JSON.parse(localStorage.getItem(PACK_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveInstalled(map) {
    try { localStorage.setItem(PACK_KEY, JSON.stringify(map)); return true; }
    catch (e) { return false; }
  }

  function buildRegions() {
    REGIONS = {};
    REGION_IDS.forEach(function (id) {
      REGIONS[id] = {
        flag: DATA[id].flag, zh: DATA[id].zh, en: DATA[id].en, bundled: true,
        kind: DATA[id].kind === 'region' ? 'region' : 'country',
        // Which language leads in 双语 mode: Chinese leads for the China entry
        // (you are reading it from there), English leads everywhere else.
        firstLang: id === 'cn' ? 'zh' : 'en'
      };
    });
    var inst = loadInstalled();
    Object.keys(inst).forEach(function (id) {
      var p = inst[id];
      if (!p || !p.items || !p.items.length) return;
      /* Packs built before the third-language change put the region's language
         in the `en` slot, so English is simply missing from them. Move that text
         to `other` (where it now belongs) and say so on the card, instead of
         leaving a card that claims "ENGLISH" over Arabic. */
      if (p.custom && !p.migrated) {
        var lang = String(p.langName || '');
        var isEnglish = /^english$/i.test(lang.trim());
        if (lang && !isEnglish) {
          p.items.forEach(function (it) {
            if (!it.other && it.en && it.en.t) {
              it.other = it.en;
              it.en = { t: '', d: '', w: '' };
            }
          });
          p.missingEnglish = true;
        }
        p.migrated = true;
      }
      /* Whether English is actually missing is a fact about the items, not a flag
         worth trusting: an old pack that was migrated once kept saying
         "No English (old format)" long after it had English again. */
      var hasEn = (p.items || []).some(function (it) {
        return it && it.en && String(it.en.t || '').trim();
      });
      REGIONS[id] = {
        flag: p.flag, zh: p.zh, en: p.en, bundled: false, pack: p,
        kind: p.kind === 'region' ? 'region' : 'country',
        /* 代号是自动生成的，没有让用户手填的入口，所以每次都按名字重算：
           早期存的 "Ho" 就是这样变成 "HK" 的，不用重造地区。 */
        code: p.custom ? autoCode(p.en, p.zh) : (p.code || ''),
        // anything you built yourself says so on the card, every day
        draft: !!p.draft,
        langName: p.langName || '',
        missingEnglish: !hasEn,
        firstLang: p.firstLang === 'zh' ? 'zh' : 'en'
      };
    });
  }

  function regionList() { return Object.keys(REGIONS); }
  function itemsOf(id) {
    var d = activeDeck();
    if (d && d.region === id && d.items && d.items.length) return d.items;
    var r = REGIONS[id];
    return (r && r.bundled ? DATA[id].items : (r && r.pack ? r.pack.items : [])) || [];
  }
  function eventsOf(id) {
    // a deck is about dishes or songs, not festivals — the calendar stays clean
    if (activeDeck()) return [];
    var r = REGIONS[id];
    return (r && r.bundled ? (EVENTS[id] || []) : (r && r.pack ? (r.pack.events || []) : []));
  }

  /* ---------------- UI strings ---------------- */

  var STR = {
    zh: {
      tagline: '今天是什么日子，有什么讲究。',
      region: '地区',
      about: '关于',
      look: '风格',
      themeTitle: '主题',
      markTitle: '图标',
      today: '回到今天',
      read: '标记已读',
      readDone: '✓ 已读',
      readMode: '已读方式',
      autoRead: '自动已读',
      manualRead: '手动标记',
      whatToDo: '怎么做',
      why: '为什么',
      monthRead: '本月已读 {a} / {b} 天',
      emptyTitle: '点日历上的任意一天',
      emptySub: '看那天有什么节日、有什么规矩',
      index: '',
      caveatCountry: '同一个国家里，差异往往比国与国之间更大。',
      caveatRegion: '同一个地区里，差异往往比地区与地区之间更大。',
      monthEvents: '本月节日',
      noEvents: '本月没有收录的节日',
      daysUntil: '还有 {n} 天',
      isToday: '就是今天',
      daysAgo: '{n} 天前',
      approxLabel: '推算',
      approxTip: '按历法计算，可能与当地公告相差一天',
      /* 日期模板：语言包会替换中文这一侧，所以年月日也要能翻 */
      dateFmt: '{y} 年 {m} 月 {d} 日 · 周{w}',
      weekdays: '一二三四五六日',
      monthTitle: '{y} 年 {m} 月',
      packTitle: '更多地区',
      packSearch: '搜索地区',
      /* 造地区：自带 key 的生成流程 */
      makeEntry: '自己造一个地区 →',
      makeTitle: '造一个地区',
      nameZh: '地区名（中文）',
      nameOther: '地区名（当地语言 / English）',
      langName: '语言',
      count: '条数',
      genEvents: '生成节日',
      evWorking: '正在挑这个地区的重要节日…',
      evDone: '草稿里加了 {n} 个节日，可以删掉不像的。',
      evNone: '这次没拿到能用的节日日期，再试一次。',
      gen: '生成草稿',
      regen: '重新生成',
      saveRegion: '保存这个地区',
      apiBtn: 'API 设置',
      apiTitle: 'API 设置',
      apiProvider: '服务商',
      apiBase: '接口地址',
      apiModel: '模型',
      apiKey: 'API key',
      apiSave: '保存',
      apiTest: '测试连接',
      apiClear: '清除 key',
      apiNote: 'key 只写进这台浏览器的 localStorage，请求直连服务商，不经过任何服务器。公用电脑别填。',
      promptCopy: '没有 key 或者断网？复制提示词，自己粘回来',
      copyPrompt: '复制提示词',
      pasteHint: '把模型返回的 JSON 粘到下面。',
      readPaste: '读取粘贴的内容',
      customTag: '自定义',
      draftNote: 'AI 草稿 · 未校订',
      draftTag: '草稿',
      missingEnShort: '缺英文（旧格式）。',
      drop: '删掉这一条',
      /* 语言包：只翻界面词条 */
      langTitle: '加一种语言',
      langName2: '语言名',
      langGen: '生成界面词条',
      langWorking: '正在翻 {n} 条界面词…',
      langDone: '拿到 {n} 条界面词，点「保存并切换」。',
      langPartial: '有 {n} 条没翻好，那几处先用英文顶着。',
      langSave: '保存并切换',
      langNeedName: '先填一个语言名（比如 Tagalog、العربية）。',
      langBad: '读不出来：需要形如 {"strings":{…}} 的 JSON。',
      langEmpty: '一条都没拿到，再试一次。',
      langSaved: '已加到语言开关里。',
      langRemove: '移除',
      langRemoved: '已移除。',
      langTranslate: '翻译此地区',
      langTrWorking: '正在翻译 {a} / {b} 条…',
      langTrDone: '已翻译 {n} 条，刷新后卡片就是这个语言了。',
      langTrEmpty: '这个地区还没有内容可翻。',
      langTrEventsFail: '节日那部分没翻成，再点一次「翻译此地区」。',
      langMissing: '缺 {n} 个词条（重新生成界面词条可补齐）',
      langFill: '补齐缺的 {n} 条',
      langFilled: '补齐了。',
      langNothingMissing: '这个语言包不缺词条。',
      needTrRegion: '这个地区的内容还没翻成当前语言。',
      /* 换一批内容：同一个地区的另一种题材 */
      deckLabel: '主题',
      deckEntry: '换一批内容 →',
      placesMissing: '还有 {n} 个地区名没翻——补上 →',
      dataTitle: '数据',
      dataExport: '导出一份备份',
      dataImport: '从备份恢复',
      dataNote: '一个 JSON 文件：已读、主题、语言包、自己造的地区。不含 API key。换手机或换浏览器时导入即可。',
      dataDone: '已导出。',
      dataBad: '这个文件看不懂，不是本应用的备份。',
      dataLoaded: '已恢复，正在重新打开…',
      placesNeedKey: '还有 {n} 个地区名没翻：先填一个 API key，或用「复制提示词」手动帖回。',
      deckTitle: '换一批内容',
      deckDefault: '日常讲究',
      deckGen: '生成草稿',
      deckSave: '保存这一批',
      deckWorking: '正在起草…',
      deckDone: '草案 {n} 条。删掉不像的，再保存。',
      deckNeedType: '先选一种类型。',
      deckSaved: '已保存，可以在顶部「主题」里切换。',
      deckEmpty: '一条都没生成出来，再试一次。',
      deckOther: '其他',
      deckCustomHint: '自己写类型（例如「街头小吃」）',
      deckTypeDish: '特色菜',
      deckTypePlace: '景点',
      deckTypeBook: '文学',
      deckTypeMusic: '音乐',
      deckTypeFilm: '影视',
      deckTypeHistory: '历史',
      deckTypeFun: '趣事',
      /* 状态与错误：整句，按地区主语言只显示一种 */
      needName: '先填一个地区名。',
      drafting: '正在起草 {a} / {b} 条…',
      draftDone: '草案 {n} 条。删掉不像的，再保存。',
      noKey: '还没填 API key。点「API 设置」填一个，或者用下面的复制提示词。',
      errAuth: 'key 无效或没有权限（401 / 403）。',
      errRate: '额度或频率到了上限（429），过一会儿再试。',
      errNet: '连不上服务商。若是双击 file:// 打开，请先起一个本地服务器再试。',
      errJson: '模型这次没给出可用的 JSON。可以点下面的「复制提示词」，在聊天窗口里跑一次，再把结果粘回来。',
      errShape: '返回格式不对，再试一次。',
      errHttp: '服务商返回 HTTP {n}。检查接口地址（DeepSeek 是 https://api.deepseek.com/v1）和模型名。',
      errEmpty: '一条都没生成出来，换个地区名或再试一次。',
      saveOk: '已保存，现在可以在地区菜单里选它。',
      copied: '提示词已复制。',
      badPaste: '读不出来：需要形如 {"items":[…]} 的 JSON。',
      apiSaved: '已保存。',
      apiCleared: 'key 已清除。',
      apiTesting: '正在连接…',
      apiOk: '连接正常。',
      apiMissing: '先填 key 和接口地址。',
      quotaFull: '浏览器存储空间不足，先移除几个地区再试。',
    },
    en: {
      tagline: 'What today is, and what the custom is.',
      region: 'Region',
      about: 'About',
      look: 'Style',
      themeTitle: 'Theme',
      markTitle: 'Icon',
      today: 'Back to today',
      read: 'Mark as read',
      readDone: '✓ Read',
      readMode: 'Read tracking',
      autoRead: 'Auto',
      manualRead: 'Manual',
      whatToDo: 'What to do',
      why: 'Why it matters',
      monthRead: 'Read {a} / {b} days this month',
      emptyTitle: 'Click any day on the calendar',
      emptySub: 'to see what is happening and what the rules are',
      index: '',
      caveatCountry: 'Variation inside a country is often larger than variation between countries.',
      caveatRegion: 'Variation inside a region is often larger than variation between regions.',
      monthEvents: 'This month',
      noEvents: 'No festivals recorded this month',
      daysUntil: 'in {n} days',
      isToday: 'today',
      daysAgo: '{n} days ago',
      approxLabel: 'est.',
      approxTip: 'Calculated from the calendar — may differ by a day from local announcements',
      /* these three are the *source* a language pack translates: same token names
         as the Chinese ones ({y} {m} {d} {w}), so nothing is left unfilled */
      dateFmt: '{y}-{m}-{d} · {w}',
      weekdays: 'MonTueWedThuFriSatSun',
      monthTitle: '{y}-{m}',
      packTitle: 'More regions',
      packSearch: 'Filter regions',
      makeEntry: 'Make your own region →',
      makeTitle: 'Make a region',
      nameZh: 'Name in Chinese',
      nameOther: 'Name locally / in English',
      langName: 'Language',
      count: 'Entries',
      genEvents: 'Draft festivals',
      evWorking: 'Picking the festivals that matter there…',
      evDone: '{n} festivals added to the draft — delete any that ring false.',
      evNone: 'No usable dates came back. Try again.',
      gen: 'Draft it',
      regen: 'Draft again',
      saveRegion: 'Save this region',
      apiBtn: 'API settings',
      apiTitle: 'API settings',
      apiProvider: 'Provider',
      apiBase: 'Endpoint',
      apiModel: 'Model',
      apiKey: 'API key',
      apiSave: 'Save',
      apiTest: 'Test connection',
      apiClear: 'Clear key',
      apiNote: 'The key is written to this browser\'s localStorage only. Requests go straight to the provider — no server in between. Not on a shared machine.',
      promptCopy: 'No key, or offline? Copy the prompt and paste the reply back',
      copyPrompt: 'Copy prompt',
      pasteHint: 'Paste the JSON the model returned below.',
      readPaste: 'Read the pasted JSON',
      customTag: 'yours',
      draftNote: 'AI draft · unedited',
      draftTag: 'draft',
      missingEnShort: 'No English (old format).',
      drop: 'Delete this entry',
      langTitle: 'Add a language',
      langName2: 'Language name',
      langGen: 'Translate the interface',
      langWorking: 'Translating {n} interface strings…',
      langDone: '{n} strings came back. Press "Save and switch".',
      langPartial: '{n} of them failed the check — those stay in English for now.',
      langSave: 'Save and switch',
      langNeedName: 'Give the language a name first (Tagalog, العربية…).',
      langBad: 'Could not read that: it needs to be JSON shaped like {"strings":{…}}.',
      langEmpty: 'Nothing usable came back. Try again.',
      langSaved: 'Added to the language switch.',
      langRemove: 'Remove',
      langRemoved: 'Removed.',
      langTranslate: 'Translate this region',
      langTrWorking: 'Translating {a} / {b} entries…',
      langTrDone: '{n} entries translated — the cards use them now.',
      langTrEmpty: 'This region has no entries to translate.',
      langTrEventsFail: 'The festival part did not come through — press "Translate this region" again.',
      langMissing: '{n} strings missing (regenerate the interface strings to fill them in)',
      langFill: 'Fill the {n} missing',
      langFilled: 'Filled in.',
      langNothingMissing: 'Nothing is missing from this pack.',
      needTrRegion: 'This region has not been translated into the current language yet.',
      deckLabel: 'Topic',
      deckEntry: 'Swap the content →',
      placesMissing: '{n} place names are still in English — fill them in →',
      dataTitle: 'Data',
      dataExport: 'Save a backup',
      dataImport: 'Restore from a backup',
      dataNote: 'One JSON file: what you have read, your look, language packs, regions you built. No API key. Import it on another phone or browser.',
      dataDone: 'Backup saved.',
      dataBad: 'That file is not one of ours.',
      dataLoaded: 'Restored. Reloading…',
      placesNeedKey: '{n} place names are still in English: add an API key first, or use “Copy prompt” and paste the JSON back.',
      deckTitle: 'Swap the content',
      deckDefault: 'Everyday customs',
      deckGen: 'Draft it',
      deckSave: 'Save this set',
      deckWorking: 'Drafting…',
      deckDone: '{n} drafted. Delete what rings false, then save.',
      deckNeedType: 'Pick a kind first.',
      deckSaved: 'Saved — switch to it under "Topic" at the top.',
      deckEmpty: 'Nothing came back. Try again.',
      deckOther: 'Other',
      deckCustomHint: 'Name your own kind (e.g. street food)',
      deckTypeDish: 'Dishes',
      deckTypePlace: 'Places',
      deckTypeBook: 'Literature',
      deckTypeMusic: 'Music',
      deckTypeFilm: 'Film & TV',
      deckTypeHistory: 'History',
      deckTypeFun: 'Odds and ends',
      needName: 'Give the region a name first.',
      drafting: 'Drafting {a} / {b}…',
      draftDone: '{n} drafted. Delete the ones that ring false, then save.',
      noKey: 'No API key yet. Add one under "API settings", or copy the prompt below.',
      errAuth: 'That key was rejected (401 / 403).',
      errRate: 'Rate or quota limit reached (429). Try again later.',
      errNet: 'Could not reach the provider. If you opened this page as a file://, serve it over http first.',
      errJson: 'The model did not return usable JSON. Try the "copy prompt" path below — run it in a chat window and paste the reply back.',
      errShape: 'Unexpected response shape. Try again.',
      errHttp: 'The provider returned HTTP {n}. Check the endpoint (DeepSeek is https://api.deepseek.com/v1) and the model name.',
      errEmpty: 'Nothing came back. Try another place name or run it again.',
      saveOk: 'Saved — it is in the region menu now.',
      copied: 'Prompt copied.',
      badPaste: 'Could not read that: it needs to be JSON shaped like {"items":[…]}.',
      apiSaved: 'Saved.',
      apiCleared: 'Key cleared.',
      apiTesting: 'Connecting…',
      apiOk: 'Connected.',
      apiMissing: 'Fill in the key and the endpoint first.',
      quotaFull: 'Browser storage is full. Remove a region or two and try again.'
    }
  };

  var WEEK_ZH = ['一', '二', '三', '四', '五', '六', '日'];
  var WEEK_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var MON_ZH = ['1 月', '2 月', '3 月', '4 月', '5 月', '6 月', '7 月', '8 月', '9 月', '10 月', '11 月', '12 月'];
  var MON_EN = ['January', 'February', 'March', 'April', 'May', 'June',
                'July', 'August', 'September', 'October', 'November', 'December'];

  /* ---------------- State ---------------- */

  var today = new Date();
  var TODAY_KEY = ymd(today.getFullYear(), today.getMonth() + 1, today.getDate());

  var state = {
    region: REGION_IDS[0],
    lang: 'zh',
    uiLang: '',
    y: today.getFullYear(),
    m: today.getMonth(),
    day: today.getDate()
  };

  /* ---------------- Storage (read marks only) ---------------- */

  var STORE_KEY = 'ec.read.v1';

  function loadRead() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveRead(map) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(map)); } catch (e) { /* private mode */ }
  }
  function readKey(regionId, y, m) { return regionId + ':' + y + '-' + (m + 1); }
  function readDays() {
    var list = loadRead()[readKey(state.region, state.y, state.m)];
    return Array.isArray(list) ? list : [];
  }
  function isRead(day) { return readDays().indexOf(day) !== -1; }
  function toggleRead(day) {
    var map = loadRead();
    var key = readKey(state.region, state.y, state.m);
    var list = Array.isArray(map[key]) ? map[key].slice() : [];
    var at = list.indexOf(day);
    if (at === -1) { list.push(day); } else { list.splice(at, 1); }
    map[key] = list;
    saveRead(map);
  }

  /* ---------------- Helpers ---------------- */

  function $(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function fill(tpl, vars) {
    if (!vars) return tpl;
    // replace every occurrence: the joined bilingual string carries the same
    // placeholder twice, and a plain .replace() would only fill the first one.
    return Object.keys(vars).reduce(function (s, k) {
      return s.split('{' + k + '}').join(vars[k]);
    }, tpl);
  }

  /* A language pack is a *replacement for the Chinese side*, not a fourth
     interface language: English stays exactly as it is, and wherever Chinese
     would have appeared, the pack's language appears instead. That keeps one
     rule — "two languages per card, one of them English" — and means the pack
     only ever has to translate Chinese, never English. */
  function packStr(key) {
    var p = activeLangPack();
    if (p && p.strings && typeof p.strings[key] === 'string' && p.strings[key]) return p.strings[key];
    return '';
  }

  function t(key, vars) {
    // a language pack means one language on screen. A key the pack has no string
    // for falls back to English, never to Chinese — no stray characters from the
    // language the pack replaces.
    var pk = activeLangPack();
    if (pk) return fill(packStr(key) || STR.en[key] || key, vars);
    var zh = STR.zh[key] || key;
    var en = STR.en[key] || key;
    var out;
    if (state.lang === 'zh') out = zh;
    else if (state.lang === 'en') out = en;
    else out = firstLang() === 'zh' ? zh + ' / ' + en : en + ' / ' + zh;
    return fill(out, vars);
  }

  /* Chrome text: buttons, labels, selects. Bilingual mode must NOT widen these —     a changing label width reflows the whole header on every switch, which is
     what made the controls jump around. Chrome stays single-language; only the
     card body goes bilingual. */
  /* Rule: running text stays single-language even in 双语 mode (a progress line
     read twice is just noise); everything that names something —buttons, field
     labels, the wordmark, the tagline —follows the setting. */
  var CHROME_KEYS = {
    monthRead: 1, emptyTitle: 1, emptySub: 1, noEvents: 1, approxTip: 1,
    // status sentences and errors: running text, one language, never bolded pairs
    draftNote: 1, draftTag: 1, missingEnShort: 1, needName: 1, drafting: 1, draftDone: 1, noKey: 1,
    errAuth: 1, errRate: 1, errNet: 1, errJson: 1, errShape: 1, errEmpty: 1, errHttp: 1,
    saveOk: 1, copied: 1, badPaste: 1, apiSaved: 1, apiCleared: 1,
    apiTesting: 1, apiOk: 1, apiMissing: 1, quotaFull: 1,
    // language packs: interface words, so running sentences stay single-language
    langWorking: 1, langDone: 1, langPartial: 1, langNeedName: 1,
    langBad: 1, langEmpty: 1, langSaved: 1, langRemoved: 1, needTrRegion: 1,
    langFilled: 1, langNothingMissing: 1, placesMissing: 1, placesNeedKey: 1,
    dataDone: 1, dataBad: 1, dataLoaded: 1, dataNote: 1, evWorking: 1, evDone: 1, evNone: 1,
    dataExport: 1, dataImport: 1, dataTitle: 1,
    langTrWorking: 1, langTrDone: 1, langTrEmpty: 1, langTrEventsFail: 1,
    /* field labels and the privacy note: doubling them made every label wrap and
       pushed the two inputs in a row out of alignment */
    nameZh: 1, nameOther: 1, langName: 1, count: 1, apiProvider: 1,
    apiBase: 1, apiModel: 1, apiKey: 1, apiNote: 1, promptCopy: 1, pasteHint: 1
  };

  function tu(key, vars) {
    // "pick one" text: with a language pack there is only one option; missing
    // keys fall back to English, not Chinese
    var pk = activeLangPack();
    if (pk) return fill(packStr(key) || STR.en[key] || key, vars);
    var lang = (state.lang === 'en' || (state.lang === 'both' && firstLang() === 'en')) ? 'en' : 'zh';
    return fill(STR[lang][key] || key, vars);
  }

  function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  function firstOffset(y, m) { return (new Date(y, m, 1).getDay() + 6) % 7; }

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function ymd(y, m1, d) { return y + '-' + pad(m1) + '-' + pad(d); }

  /* Region code for the small plate next to a name. Core ids are already the
     code (cn, jp …); a region you build yourself carries its own code, because
     "U_1A2B" is not something anyone wants to read. */
  /* 造地区时自动生成的那个代号。「Hong Kong」原来被截成 HO，因为只取了前两个字母；
     现在多词的取每个词的首字母（Hong Kong -> HK），单词的取前两个（Chongqing -> CH）。 */
  function autoCode(en, zh) {
    var words = String(en || '').replace(/[^A-Za-z\u0400-\u04FF\s-]/g, ' ').split(/[\s-]+/).filter(Boolean);
    if (words.length >= 2) return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase();
    if (words.length === 1 && words[0].length >= 2) return words[0].slice(0, 2).toUpperCase();
    var cjk = String(zh || '').replace(/[^A-Za-z\u0400-\u04FF]/g, '');
    return (cjk.slice(0, 2) || 'MY').toUpperCase();
  }

  function code(id) {
    var r = REGIONS[id];
    if (r && r.code) return String(r.code).toUpperCase();
    return String(id || '').toUpperCase();
  }

  /* Some entries are countries, some are regions (the Gulf, for instance).
     Anything that names the unit —like the closing line on a card —uses this. */
  function kindOf(id) {
    var r = REGIONS[id];
    return (r && r.kind) || 'country';
  }

  /* A pack sends the seven weekday labels as one string. Chinese ones are single
     characters; a German or Korean pack comes back as two-letter or full words,
     and slicing seven *characters* out of that produced "M o D i M i D" in the
     header. Split properly, and fall back to the built-in labels rather than
     mangle whatever arrives. */
  function weekLabels(str) {
    var s = String(str == null ? '' : str).trim();
    if (!s) return null;
    var parts = s.split(/[|,\/\s]+/).filter(function (x) { return x; });
    if (parts.length === 7) return parts.map(function (x) { return x.slice(0, 3); });
    if (s.length === 21) return [0, 1, 2, 3, 4, 5, 6].map(function (i) { return s.substr(i * 3, 3); });
    if (s.length === 14) return [0, 1, 2, 3, 4, 5, 6].map(function (i) { return s.substr(i * 2, 2); });
    if (s.length === 7) return s.split('');
    // last resort: seven equal chunks, but only if each one is a real label
    var n = Math.ceil(s.length / 7);
    var chunks = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return s.substr(i * n, n).trim(); });
    return chunks.every(function (c) { return c.length >= 2 && c.length <= 4; }) ? chunks : null;
  }

  function regionName() {
    return regionLabel(state.region);
  }

  /* Place names are interface, not data: a pack translates them like any other
     label, so a Korean interface reads 일본 where the English one reads Japan.
     A name the pack has not reached yet shows in English — never as a pair, and
     never in the language the pack replaces. Works for a pack in the manifest
     that is not installed yet, hence the explicit names. */
  function placeLabel(id, zhName, enName) {
    var r = REGIONS[id] || {};
    var en = enName || r.en || String(id || '');
    var zh = zhName || r.zh || en;
    if (activeLangPack()) return packStr('region.' + id) || en;
    if (state.lang === 'en') return en;
    if (state.lang === 'zh') return zh;
    return firstLang() === 'zh' ? zh + ' / ' + en : en + ' / ' + zh;
  }

  function regionLabel(id) {
    return placeLabel(id);
  }

  /* ---------------- Deterministic no-repeat shuffle ----------------
     Rotation (day % n) repeats every n days, which is exactly what made
     the calendar feel thin. A seeded shuffle guarantees the first n days
     of a month are all different, and the order changes each month.
     ------------------------------------------------------------------ */

  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var orderCache = { key: '', order: null };

  function orderFor(y, m) {
    var n = itemsOf(state.region).length;
    var key = state.region + '|' + (state.deck || '-') + '|' + y + '|' + m;
    if (orderCache.key === key && orderCache.order && orderCache.order.length === n) {
      return orderCache.order;
    }
    var rnd = mulberry32(hashStr(key));
    var arr = [];
    for (var i = 0; i < n; i++) arr.push(i);
    for (var k = n - 1; k > 0; k--) {
      var j = Math.floor(rnd() * (k + 1));
      var tmp = arr[k]; arr[k] = arr[j]; arr[j] = tmp;
    }
    orderCache.key = key;
    orderCache.order = arr;
    return arr;
  }

  function itemFor(y, m, day) {
    var items = itemsOf(state.region);
    var n = items.length;
    var order = orderFor(y, m);
    var idx = order[(day - 1) % n];
    return { item: items[idx], i: idx + 1, n: n };
  }

  /* ---------------- Events ---------------- */

  function eventOn(y, m, day) {
    var list = eventsOf(state.region);
    var exact = ymd(y, m + 1, day);
    var md = pad(m + 1) + '-' + pad(day);
    for (var i = 0; i < list.length; i++) {
      if (list[i].date === exact) return list[i];
    }
    for (var j = 0; j < list.length; j++) {
      if (list[j].md === md) return list[j];
    }
    return null;
  }

  function monthEventList() {
    var out = [];
    var total = daysInMonth(state.y, state.m);
    for (var d = 1; d <= total; d++) {
      var ev = eventOn(state.y, state.m, d);
      if (ev) out.push({ day: d, ev: ev });
    }
    return out;
  }

  function countdownLabel(day) {
    var target = new Date(state.y, state.m, day);
    var now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var diff = Math.round((target - now) / 86400000);
    if (diff === 0) return t('isToday');
    if (diff > 0) return t('daysUntil', { n: diff });
    return t('daysAgo', { n: -diff });
  }

  /* 双语模式下，凡是要「选一个」的地方都按地区的主语言选；
     /* 双语模式下，凡是要「选一个」的地方都按地区的主语言选；
        凡是要「并排两个」的地方都按地区的主语言排。
        一条规则，三处使用：地区名（并排）、日期格式与场合/标签（选一）。 */
  function pickLangText(zhText, enText) {
    return firstLang() === 'zh' ? zhText : enText;
  }

  /* Nothing on screen may show a template token: a pack generated by an older
     version can carry {mon} or {w} that nothing fills. Strip what is left. */
  function tidy(s) {
    return String(s).replace(/\s*\{[a-z]+\}\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
  }

  function dateLabel(y, m, day) {
    var d = new Date(y, m, day);
    var fmt = packStr('dateFmt');
    // a template that cannot show the day is worse than none (old packs had one)
    if (fmt && fmt.indexOf('{d}') === -1 && fmt.indexOf('{m}') === -1) fmt = '';
    if (fmt) {
      var idx = (d.getDay() + 6) % 7;
      var week = weekLabels(packStr('weekdays'));
      var w = week ? week[idx] : WEEK_ZH[idx];
      return tidy(fill(fmt, { y: y, m: m + 1, d: day, w: w }));
    }
    if (state.lang === 'en' || (state.lang === 'both' && firstLang() === 'en')) {
      var wd = WEEK_EN[(d.getDay() + 6) % 7];
      return wd + ', ' + MON_EN[m].slice(0, 3) + ' ' + day + ', ' + y;
    }
    var idx2 = (d.getDay() + 6) % 7;
    return fill('{y} 年 {m} 月 {d} 日 · 周{w}',
      { y: y, m: m + 1, d: day, w: WEEK_ZH[idx2] });
  }

  /* ---------------- Render: static labels ---------------- */

  /* The product name is part of the interface table, so a pack carries a version
     of it. Two guards here: a pack that returned the *Chinese* name did not
     translate anything (models take "leave the product name" literally, and the
     source used to be Chinese), and a missing one falls back to English. */
  function packAppName() {
    var v = packStr('appName');
    if (v && /[\u4e00-\u9fff]/.test(v)) return '';
    return v;
  }

  function renderStatic() {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-Hans';
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      nodes[i].textContent = CHROME_KEYS[key] ? tu(key) : t(key);
    }
    var wd = state.lang === 'en' ? WEEK_EN : WEEK_ZH;
    var packWeek = weekLabels(packStr('weekdays'));
    if (packWeek) wd = packWeek;
    $('weekdays').innerHTML = wd.map(function (w) { return '<span>' + w + '</span>'; }).join('');

    // the pack dialog follows the same language setting as everything else
    $('packSearch').placeholder = tu('packSearch');

    /* The wordmark follows the same rule as the card: single-language modes show
       one name; 双语 shows both, ordered by the region (Chinese leads for China,
       English leads everywhere else). A language pack renames the Chinese side. */
    /* With a language pack the wordmark must not fall back to Chinese: if the
       pack has no name for the product, English is the honest default. */
    /* No English stand-in: if the pack has no usable name for the product, the
       wordmark is simply not shown (the logo and the tagline stay). Showing the
       English name here was the thing that kept reading as "not translated". */
    var pk = activeLangPack();
    var big, small = '';
    if (pk) {
      big = packAppName();
      small = '';
    } else if (state.lang === 'zh') {
      big = APP.zh;
    } else if (state.lang === 'en') {
      big = APP.en;
    } else if (firstLang() === 'zh') {
      big = APP.zh; small = APP.en;
    } else {
      big = APP.en; small = APP.zh;
    }
    $('appName').textContent = big;
    var h1 = $('appName').parentNode;
    if (h1 && h1.style) h1.hidden = !big;
    var smallEl = $('appNameEn');
    smallEl.textContent = small;
    smallEl.hidden = !small;
    // all-caps + wide tracking suits Latin; Chinese needs tighter, plainer type
    smallEl.className = 'brand-en' + (small && small !== APP.en ? ' is-zh' : '');

    // the browser tab follows the same rule, so it never contradicts the page
    document.title = (pk ? (big || packStr('tagline') || APP.zh) : null) ||
      (state.lang === 'zh' ? APP.zh
        : state.lang === 'en' ? APP.en
        : (firstLang() === 'zh' ? APP.zh + ' · ' + APP.en : APP.en + ' · ' + APP.zh));

    // custom language buttons live next to the built-in three and must shadow
    // them whenever one is active
    renderLangCustom();
  }

  /* ---------------- Render: region select ---------------- */

  function renderSelect() {
    // options stay single-language: no clipped labels. A language pack translates
    // the place names too (see regionLabel).
    var addLabel = activeLangPack()
      ? (packStr('addRegions') || 'Add regions')
      : (state.lang === 'en' ? 'Add regions' : '添加地区包');
    $('regionSelect').innerHTML = regionList().map(function (id) {
      // no marker after a downloaded pack: the list is a list of places, not a
      // download manager — where the content came from belongs in the dialog
      return '<option value="' + id + '"' + (id === state.region ? ' selected' : '') + '>' +
        esc(code(id)) + ' ' + esc(regionLabel(id)) + '</option>';
    }).join('') + '<option value="__add__">＋ ' + esc(addLabel) + '</option>';
    syncMenu($('regionSelect'));
  }

  /* ---------------- Render: calendar ---------------- */

  function renderCalendar() {
    var y = state.y, m = state.m;
    var total = daysInMonth(y, m);
    var offset = firstOffset(y, m);
    var read = readDays();
    var isThisMonth = (y === today.getFullYear() && m === today.getMonth());
    var html = '';

    for (var b = 0; b < offset; b++) {
      html += '<div class="day is-blank" aria-hidden="true"></div>';
    }

    for (var d = 1; d <= total; d++) {
      var ev = eventOn(y, m, d);
      var cls = 'day';
      if (isThisMonth && d === today.getDate()) cls += ' is-today';
      if (d === state.day) cls += ' is-selected';
      if (read.indexOf(d) !== -1) cls += ' is-read';
      if (ev) cls += ' has-event';

      var label = dateLabel(y, m, d);
      if (ev) label += ' · ' + (state.lang === 'en' ? ev.en.n
        : (state.lang === 'both' && firstLang() === 'en' ? ev.en.n : ev.zh.n));
      if (read.indexOf(d) !== -1) label += ' · ' + t('readDone');

      html += '<button type="button" class="' + cls + '" data-day="' + d + '" ' +
              'aria-label="' + esc(label) + '"' +
              (d === state.day ? ' aria-current="true"' : '') + '>' +
              '<span class="day-num">' + d + '</span>' +
              '<span class="' + (ev ? 'day-ev' : 'dot') + '">' + (ev ? ev.emoji : '') + '</span>' +
              '</button>';
    }

    $('calGrid').innerHTML = html;
    var mt = packStr('monthTitle');
    if (mt && mt.indexOf('{m}') === -1) mt = '';   // "2026" alone is not a month label
    $('calTitle').textContent = state.lang === 'en' && !activeLangPack()
      ? MON_EN[m] + ' ' + y
      : tidy(fill(mt || '{y} 年 {m} 月', { y: y, m: m + 1 }));

    // "Back to today" is a recovery action, not a permanent button: it only
    // earns a place once you have navigated to another month.
    var away = (y !== today.getFullYear() || m !== today.getMonth());
    $('calFoot').hidden = !away;
  }

  /* ---------------- Render: this month's events ---------------- */

  function renderMonthEvents() {
    var list = monthEventList();
    var host = $('monthEvents');
    if (!list.length) {
      host.innerHTML = '<p class="month-empty">' + esc(t('noEvents')) + '</p>';
      return;
    }
    host.innerHTML = list.map(function (row) {
      var ev = row.ev;
      var tr = activeLangPack() ? translatedEvent(ev) : null;
      var showEn = state.lang === 'en' || (state.lang === 'both' && firstLang() === 'en');
      var name = tr ? tr.n : (showEn ? ev.en.n : ev.zh.n);
      var active = row.day === state.day ? ' is-active' : '';
      var mark = isApprox(ev)
        ? '<span class="ev-approx" title="' + esc(tu('approxTip')) + '" aria-label="' + esc(tu('approxLabel')) + '">~</span>'
        : '';
      return '<button type="button" class="ev-row' + active + '" data-day="' + row.day + '">' +
               '<span class="ev-day">' + row.day + '</span>' +
               '<span class="ev-emoji" aria-hidden="true">' + ev.emoji + '</span>' +
               '<span class="ev-name">' + esc(name) + mark + '</span>' +
             '</button>';
    }).join('');
  }

  /* ---------------- Render: progress ---------------- */

  function renderProgress() {
    var total = daysInMonth(state.y, state.m);
    var read = readDays().length;
    var pct = total ? Math.min(100, Math.round((read / total) * 100)) : 0;
    $('progressFill').style.width = pct + '%';
    $('progressText').textContent = tu('monthRead', { a: read, b: total });
  }

  /* ---------------- Render: detail card ---------------- */

  function blockHTML(label, text, kind, dir) {
    return '<div class="block block-' + kind + '">' +
             '<span class="block-label">' + esc(label) + '</span>' +
             '<p dir="' + (dir || 'auto') + '">' + esc(text) + '</p>' +
           '</div>';
  }

  function partHTML(o, labels, showFlag) {
    return (showFlag ? '<p class="split-flag">' + labels.flag + '</p>' : '') +
      '<h3 class="card-title" dir="auto">' + esc(o.t) + '</h3>' +
      blockHTML(labels.whatToDo, o.d, 'do') +
      blockHTML(labels.why, o.w, 'why');
  }

  /* Which language sits in the second slot. The bundled regions and the
     reviewed packs all carry English there, but a region built with your own
     key declares its own language — printing "ENGLISH" over Arabic because the
     field happens to be called `en` is exactly the kind of lie this app is
     trying not to tell. */
  function otherLangName() {
    var r = REGIONS[state.region];
    return (r && r.langName) ? r.langName : 'English';
  }

  /* A date is "calculated" when it is not a fixed annual one (lunar, Islamic,
     movable feast, season) —the flag lives on the entry that needs it. */
  function isApprox(ev) { return ev.approx === true || !ev.md; }

  /* 双语顺序：内置地区按它自己声明的（中国大陆中文在前，其余英文在前）；
     你自己造的地区看语言名——填的是「重庆话」「國語」这种汉字，就按中文地区处理。 */
  function firstLang() {
    var r = REGIONS[state.region];
    if (!r) return 'en';
    if (r.bundled) return r.firstLang || 'en';
    var lang = String(r.langName || '');
    if (/[\u4e00-\u9fff]/.test(lang) || /chinese|mandarin/i.test(lang)) return 'zh';
    return 'en';
  }

  /* 双语模式的语言顺序由地区决定：中国大陆中文在前，其他地区英文在前。 */
  function orderedPart(zhObj, enObj) {
    // labels go through tu() so an interface language pack can translate them;
    // the paragraphs themselves never change language. An empty slot is skipped
    // rather than printed as a blank block (old drafts have no English at all).
    // A content deck brings its own two labels ("what it is / why read it").
    var L = currentLabels();
    var pk = activeLangPack();
    var zhFlag = pk ? pk.name : '中文';
    var zhPart = zhObj && zhObj.t
      ? partHTML(zhObj, { flag: esc(zhFlag), whatToDo: L.zh.a, why: L.zh.b }, true)
      : '';
    /* English, labelled English. This slot used to borrow the region's own
       language name, so a Chongqing pack printed 重庆话 over English text. */
    var enPart = enObj && enObj.t
      ? partHTML(enObj, { flag: 'English', whatToDo: L.en.a, why: L.en.b }, true)
      : '';
    if (!zhPart) return enPart;
    if (!enPart) return zhPart;
    return firstLang() === 'zh'
      ? zhPart + '<hr class="lang-split">' + enPart
      : enPart + '<hr class="lang-split">' + zhPart;
  }

  function localLine(regionId, ev) {
    var table = LOCAL_LINES[regionId] || {};
    return table[ev.date] || null;
  }

  function eventBanner(ev, y, m, day) {
    var chip = isApprox(ev)
      ? '<span class="event-chip" title="' + esc(tu('approxTip')) + '">' + esc(tu('approxLabel')) + '</span>'
      : '';
    var when = '<span class="event-when">' + esc(countdownLabel(day)) + '</span>';

    // a language pack means one language: translated festival if we have it,
    // otherwise its English text (not the Chinese the pack stands in for)
    var mode = activeLangPack() ? 'en' : state.lang;
    var tr = translatedEvent(ev);
    var name, notes;
    if (tr && activeLangPack()) {
      name = '<span class="event-name" dir="auto">' + esc(tr.n) + '</span>';
      notes = '<p class="event-note" dir="auto">' + esc(tr.note) + '</p>';
    } else if (mode === 'both') {
      /* 双语模式里顺序跟着地区走：中国大陆中文在前，其余地区英文在前。
         卡片正文一直是这样，节日横幅漏掉了。 */
      var zhFirst = firstLang() === 'zh';
      var nameZh = '<span class="event-name-zh">' + esc(ev.zh.n) + '</span>';
      var nameEn = '<span class="event-name-en">' + esc(ev.en.n) + '</span>';
      var noteZh = '<p class="event-note">' + esc(ev.zh.note) + '</p>';
      var noteEn = '<p class="event-note is-en">' + esc(ev.en.note) + '</p>';
      name = zhFirst ? nameZh + nameEn : nameEn + nameZh;
      notes = zhFirst ? noteZh + noteEn : noteEn + noteZh;
    } else if (mode === 'en') {
      name = '<span class="event-name-en">' + esc(ev.en.n) + '</span>';
      notes = '<p class="event-note">' + esc(ev.en.note) + '</p>';
    } else {
      name = '<span class="event-name-zh">' + esc(ev.zh.n) + '</span>';
      notes = '<p class="event-note">' + esc(ev.zh.note) + '</p>';
    }

    /* 当地语言只在双语模式下出现：单一语言模式里再塞第三门语言只会变成噪音。 */
    var loc = mode === 'both' ? localLine(state.region, ev) : null;
    var localHTML = loc
      ? '<p class="event-local">' +
          '<span class="event-local-tag">' + esc(loc.tag) + '</span>' +
          '<span class="event-local-n">' + esc(loc.n) + '</span>' +
          (loc.roman ? '<span class="event-local-roman">' + esc(loc.roman) + '</span>' : '') +
          '<span class="event-local-say">「' + esc(loc.say) + '」</span>' +
          (loc.sayRoman ? '<span class="event-local-roman">' + esc(loc.sayRoman) + '</span>' : '') +
          '<span class="event-local-zh">' + esc(loc.zh) + '</span>' +
        '</p>'
      : '';

    return '<div class="event-banner">' +
             '<div class="event-emoji" aria-hidden="true">' + ev.emoji + '</div>' +
             '<div class="event-body">' +
               '<p class="event-name">' + name + when + chip + '</p>' +
               notes + localHTML +
             '</div>' +
           '</div>';
  }

  /* Everything below a festival banner must belong to that festival. Packs may
     carry tips inline (ev.tips); the bundled core keeps them in event-tips.js,
     keyed by date, so one date cannot silently inherit another festival's rule. */
  function tipsForEvent(regionId, ev) {
    var table = EVENT_TIPS[regionId] || {};
    return table[ev.date] || ev.tips || [];
  }

  function eventTipsHTML(regionId, ev) {
    var list = tipsForEvent(regionId, ev);
    if (!list.length) return '';
    var packOn = !!activeLangPack();
    // an untranslated festival falls back to English rather than to the Chinese
    // the pack was meant to replace; its labels still come from the pack
    var tmode = packOn ? 'en' : state.lang;
    var tr = translatedEvent(ev);
    if (packOn && tr && tr.tip) {
      return '<div class="ev-tips"><div class="ev-tip">' +
        '<h4 class="ev-tip-title" dir="auto">' + esc(tr.tip.t) + '</h4>' +
        blockHTML(tu('whatToDo'), tr.tip.d, 'do', 'auto') +
        blockHTML(tu('why'), tr.tip.w, 'why', 'auto') +
      '</div></div>';
    }
    var labels = packOn
      ? { whatToDo: tu('whatToDo'), why: tu('why') }
      : (tmode === 'en'
        ? { whatToDo: STR.en.whatToDo, why: STR.en.why }
        : { whatToDo: STR.zh.whatToDo, why: STR.zh.why });
    return '<div class="ev-tips">' + list.map(function (tip) {
      if (tmode === 'both') {
        var zhTip = '<div class="ev-tip">' +
          '<h4 class="ev-tip-title">' + esc(tip.zh.t) + '</h4>' +
          blockHTML(STR.zh.whatToDo, tip.zh.d, 'do') +
          blockHTML(STR.zh.why, tip.zh.w, 'why') +
        '</div>';
        var enTip = '<div class="ev-tip">' +
          '<h4 class="ev-tip-title">' + esc(tip.en.t) + '</h4>' +
          blockHTML(STR.en.whatToDo, tip.en.d, 'do') +
          blockHTML(STR.en.why, tip.en.w, 'why') +
        '</div>';
        return firstLang() === 'zh' ? zhTip + enTip : enTip + zhTip;
      }
      var o = tmode === 'en' ? tip.en : tip.zh;
      var L = labels;
      return '<div class="ev-tip">' +
        '<h4 class="ev-tip-title" dir="auto">' + esc(o.t) + '</h4>' +
        blockHTML(L.whatToDo, o.d, 'do') +
        blockHTML(L.why, o.w, 'why') +
      '</div>';
    }).join('') + '</div>';
  }

  /* English is the spine of every card, Chinese is the second column, and a
     region may add a third language on top — it never replaces either of the
     other two. `other` is that optional third layer. */
  /* ---------------- The third layer's own two labels ----------------
     A card with a third language should not signpost it in English ("WHAT TO DO"
     over Arabic). The draft asks the model for those two labels, but a model can
     quietly drop a new field, and a pack built before this existed has none. So
     the card checks, and quietly fetches them once when a key is configured —
     instead of asking the reader to rebuild the region and hope. */
  var LABELS_SYSTEM = [
    'You translate two interface labels into a target language.',
    '',
    'Rules:',
    '1. Return JSON only: {"a":"…","b":"…"}',
    '2. "a" is the label above a short paragraph telling the reader what to do.',
    '3. "b" is the label above a paragraph explaining why it matters.',
    '4. Two or three words each. Same register a phone app uses. No punctuation at the end.'
  ].join('\n');

  var thirdLabelTried = {};

  function thirdLabels() {
    var r = REGIONS[state.region];
    if (!r || !r.pack) return null;
    var lb = r.pack.labels;
    return (lb && lb.a && lb.b) ? lb : null;
  }

  function ensureThirdLabels() {
    var r = REGIONS[state.region];
    if (!r || !r.pack || !r.custom) return;
    if (!itemsOf(state.region).some(function (it) { return it.other && it.other.t; })) return;
    if (thirdLabels()) return;
    var lang = String(r.langName || '').trim();
    if (!lang || thirdLabelTried[lang]) return;
    if (/[\u4e00-\u9fff]/.test(lang) || /chinese|mandarin/i.test(lang)) return; // 中文层不必翻译
    if (builtinThirdLabels(lang)) return;                                        // 表里有，别浪费请求
    var cfg = loadApi();
    if (!cfg || !cfg.key) return;
    thirdLabelTried[lang] = true;
    apiCall(LABELS_SYSTEM, 'Target language: ' + lang)
      .then(function (text) {
        var json = parseModelJSON(text);
        if (!json || !json.a || !json.b) return;
        var inst = loadInstalled();
        var p = inst[r.pack.id];
        if (!p) return;
        p.labels = { a: cut(json.a, 20), b: cut(json.b, 20) };
        saveInstalled(inst);
        buildRegions();
        renderCard();
      })
      .catch(function () { /* English labels remain, nothing breaks */ });
  }

  /* 「怎么做 / 为什么」这两个小标题，在造地区用的第三语言里怎么说。
     内置一张小表：语言可以自己填，模型也可能漏给，而这两个词不该依赖网络。
     表里没有的语言才回退到英文，并（有 key 时）后台去问一次。 */
  var THIRD_LABELS = [
    [/arab|\u0627\u0644\u0639\u0631\u0628\u064a\u0629|\u0639\u0631\u0628\u064a/i, { name: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629', a: '\u0645\u0627\u0630\u0627 \u062a\u0641\u0639\u0644', b: '\u0644\u0645\u0627\u0630\u0627 \u064a\u0647\u0645' }],
    [/french|fran\u00e7ais/i, { a: 'Quoi faire', b: 'Pourquoi ça compte' }],
    [/german|deutsch/i, { a: 'Was tun', b: 'Warum es zählt' }],
    [/spanish|espa\u00f1ol/i, { a: 'Qué hacer', b: 'Por qué importa' }],
    [/portugu/i, { a: 'O que fazer', b: 'Por que importa' }],
    [/italian|italiano/i, { a: 'Cosa fare', b: 'Perché conta' }],
    [/japan|\u65e5\u672c/i, { name: '\u65e5\u672c\u8a9e', a: '\u3069\u3046\u3059\u308b', b: '\u306a\u305c\u5927\u4e8b\u304b' }],
    [/korean|\ud55c\uad6d/i, { name: '\ud55c\uad6d\uc5b4', a: '\uc774\ub807\uac8c \ud558\uc138\uc694', b: '\uc65c \uc911\uc694\ud55c\uac00' }],
    [/thai|\u0e44\u0e17\u0e22/i, { name: '\u0e44\u0e17\u0e22', a: '\u0e17\u0e33\u0e2d\u0e22\u0e48\u0e32\u0e07\u0e44\u0e23', b: '\u0e17\u0e33\u0e44\u0e21\u0e2a\u0e33\u0e04\u0e31\u0e0d' }],
    [/indones|bahasa/i, { a: 'Apa yang dilakukan', b: 'Mengapa penting' }],
    [/viet|ti\u1ebfng vi\u1ec7t/i, { a: 'Nên làm gì', b: 'Vì sao quan trọng' }],
    [/turk|t\u00fcrk/i, { a: 'Ne yapmalı', b: 'Neden önemli' }],
    [/russ|\u0440\u0443\u0441\u0441\u043a/i, { name: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439', a: '\u0427\u0442\u043e \u0434\u0435\u043b\u0430\u0442\u044c', b: '\u041f\u043e\u0447\u0435\u043c\u0443 \u044d\u0442\u043e \u0432\u0430\u0436\u043d\u043e' }],
    [/hindi|\u0939\u093f\u0928\u094d\u0926\u0940/i, { name: '\u0939\u093f\u0928\u094d\u0926\u0940', a: '\u0915\u094d\u092f\u093e \u0915\u0930\u0947\u0902', b: '\u0915\u094d\u092f\u094b\u0902 \u091c\u093c\u0930\u0942\u0930\u0940 \u0939\u0948' }],
    [/tagalog|filipino/i, { a: 'Ano ang gagawin', b: 'Bakit mahalaga' }],
    [/dutch|nederlands/i, { a: 'Wat te doen', b: 'Waarom het telt' }],
    [/polish|polski/i, { a: 'Co robić', b: 'Dlaczego to ważne' }],
    [/swahili|kiswahili/i, { a: 'Nini cha kufanya', b: 'Kwa nini ni muhimu' }]
  ];

  function builtinThirdLabels(langName) {
    var name = String(langName || '');
    for (var i = 0; i < THIRD_LABELS.length; i++) {
      if (THIRD_LABELS[i][0].test(name)) return THIRD_LABELS[i][1];
    }
    return null;
  }

  /* 造地区时填的语言若是汉语的某种变体（粤语、闽南语、上海话……），
     用来给「普通话」那一层换标签。 */
  function zhVarietyHere() {
    var r = REGIONS[state.region] || {};
    var lang = String(r.langName || '');
    /* 只要这门语言属于中文大类——名字里任何一个汉字（粤语、闽南语、上海话、福州话、
       重庆话……），或者用英文写着 cantonese / hokkien / hakka 之类——「中文」那一层
       就明确写「普通话」，因为那时两层都是中文，不写清楚会分不出来。 */
    if (/[\u4e00-\u9fff]/.test(lang)) return true;
    return /cantonese|hokkien|hoklo|hakka|teochew|shanghainese|sichuanese|minnan|wu chinese|taiwanese/i.test(lang);
  }

  function otherPartHTML(item) {
    if (!item || !item.other || !item.other.t) return '';
    var r = REGIONS[state.region] || {};
    var flag = r.langName || '';
    var builtFlag = builtinThirdLabels(flag);
    if (builtFlag && builtFlag.name && !/[\u4e00-\u9fff]/.test(flag) &&
        /^[A-Za-z \-]+$/.test(flag)) {
      flag = builtFlag.name;   // 填的是 "Arabic"，牌子上就写 العربية
    }
    /* The two labels belong to the third language too. If the draft did not bring
       them (older packs), English labels are the fallback, but never English over
       a layer that could have been labelled properly. */
    var lb = (r.pack && r.pack.labels) || {};
    /* 第三层是中文（重庆话、粤语、國語……）时，两个小标题本来就有中文的，不必去问模型；
       其它语言才需要包里带着、或者后台补一次。 */
    var zhLayer = /[\u4e00-\u9fff]/.test(String(flag || '')) || /chinese|mandarin/i.test(String(flag || ''));
    var la = currentLabels().zh;
    var built = builtinThirdLabels(flag);
    var aLabel = lb.a || (zhLayer ? la.a : (built ? built.a : STR.en.whatToDo));
    var bLabel = lb.b || (zhLayer ? la.b : (built ? built.b : STR.en.why));
    return (flag ? '<p class="split-flag" dir="auto">' + esc(flag) + '</p>' : '') +
      '<h3 class="card-title" dir="auto">' + esc(item.other.t) + '</h3>' +
      blockHTML(aLabel, item.other.d, 'other-do') +
      blockHTML(bLabel, item.other.w, 'other-why');
  }

  function renderCard() {
    var host = $('cardHost');

    if (!state.day) {
      host.innerHTML = '<div class="empty">' +
        '<div class="empty-emoji">📅</div>' +
        '<strong>' + esc(tu('emptyTitle')) + '</strong>' +
        '<span>' + esc(tu('emptySub')) + '</span></div>';
      return;
    }

    var region = REGIONS[state.region];
    var L = currentLabels();
    var ev = eventOn(state.y, state.m, state.day);
    var on = isRead(state.day);
    var where = esc(code(state.region)) + ' · ' + esc(regionName()) + ' · ' + esc(dateLabel(state.y, state.m, state.day));

    var readBtn = prefs.autoRead ? '' :
      '<div class="card-foot">' +
        '<button type="button" id="readToggle" class="read-toggle' + (on ? ' is-on' : '') + '" ' +
          'aria-pressed="' + (on ? 'true' : 'false') + '">' +
          esc(on ? tu('readDone') : tu('read')) + '</button>' +
      '</div>';

    /* A region you built with your own key is nobody's curated dataset. Say so
       on every card it produces — deleting the label would be the same as
       passing model output off as edited copy. It stays quiet: one small line
       next to the caveat, no badge, no language name (the card already names
       the language where the language is). */
    /* A region you built with your own key is nobody's curated dataset, so the
       card says so — but as one small word in the meta line, not a paragraph at
       the bottom. Turning it off entirely would mean passing model output off
       as edited copy. */
    var rm = REGIONS[state.region];
    var draftTag = (rm && rm.draft)
      ? '<span class="card-draft-tag">' + esc(tu('draftTag')) + '</span>'
      : '';
    /* An old-format region has no English at all. Do not explain that in a
       paragraph on the card — offer the one action that fixes it. */
    var regenHint = (rm && rm.missingEnglish)
      ? '<p class="card-hint">' + esc(tu('missingEnShort')) +
        ' <button type="button" class="link-btn" id="regenBtn">' + esc(tu('regen')) + '</button></p>'
      : '';

    /* A festival day is a festival card, full stop. Pairing it with an unrelated
       rule (the tips rotate by date, not by festival) implied a connection that
       does not exist —so festival days no longer show a tip at all. */
    if (ev) {
      host.innerHTML =
        '<div class="card">' +
          eventBanner(ev, state.y, state.m, state.day) +
          eventTipsHTML(state.region, ev) +
          '<p class="event-meta">' + where + '</p>' +
          readBtn +
        '</div>';
      return;
    }

    var picked = itemFor(state.y, state.m, state.day);
    var item = picked.item;
    if (item && item.other && item.other.t) ensureThirdLabels();
    var tag = pickLangText(item.tag.zh, item.tag.en);
    var scope = item.scope ? pickLangText(item.scope.zh, item.scope.en) : '';

    var body;
    if (activeLangPack()) {
      /* One language on screen. The translated text if we have it, otherwise the
         Chinese source it was meant to replace — never two columns. */
      var trx = translationFor(state.region, picked.i - 1);
      body = partHTML(trx || item.zh, { whatToDo: L.zh.a, why: L.zh.b }, false);
    } else if (state.lang === 'both') {
      /* If this entry has been translated into the language pack's language,
         that translation takes the place of the Chinese — English is untouched. */
      var tr = translationFor(state.region, picked.i - 1);
      if (tr) {
        body = partHTML(tr, {
          flag: esc((activeLangPack() && activeLangPack().name) || ''),
          whatToDo: L.zh.a, why: L.zh.b
        }, true);
        if (item.en && item.en.t) {
          body += '<hr class="lang-split">' +
            partHTML(item.en, { flag: esc(otherLangName()), whatToDo: L.en.a, why: L.en.b }, true);
        }
      } else {
        /* 三层的时候顺序固定：本地方言/当地语言 → English → 中文。
           自己造地区的意义就在这一层，把它压在最下面等于让人翻两屏才看到。 */
        var seq = [];
        var otherPart = otherPartHTML(item);
        if (otherPart) seq.push(otherPart);
        if (item.en && item.en.t) {
          seq.push(partHTML(item.en, { flag: 'English', whatToDo: L.en.a, why: L.en.b }, true));
        }
        if (item.zh && item.zh.t) {
          /* 第三层是粤语、闽南语这类汉语变体时，「中文」会有歧义——那两层都是中文。
             此时这一层明确写「普通话」。 */
          var zhFlagLabel = zhVarietyHere() ? '普通话' : '中文';
          seq.push(partHTML(item.zh, { flag: zhFlagLabel, whatToDo: L.zh.a, why: L.zh.b }, true));
        }
        body = seq.join('<hr class="lang-split">');
      }
    } else if (state.lang === 'en') {
      // an old draft may have no English at all — show what there is
      body = item.en && item.en.t
        ? partHTML(item.en, { whatToDo: L.en.a, why: L.en.b }, false)
        : partHTML(item.zh, { whatToDo: L.zh.a, why: L.zh.b }, false);
    } else {
      var trZh = activeLangPack() ? null : translationFor(state.region, picked.i - 1);
      body = partHTML(trZh || item.zh, { whatToDo: L.zh.a, why: L.zh.b }, false);
    }

    /* If the interface is translated but this region's content is not, say it
       where the reader is looking, with the one button that fixes it — instead
       of leaving Chinese text under German labels and hoping they find a dialog. */
    var missingTr = '';
    if (activeLangPack() && !translationFor(state.region, picked.i - 1)) {
      missingTr = '<p class="card-hint">' + esc(tu('needTrRegion')) +
        ' <button type="button" class="link-btn" id="trBtn">' + esc(t('langTranslate')) + '</button></p>';
    }

    host.innerHTML =
      '<div class="card">' +
        regenHint +
        missingTr +
        '<div class="card-top">' +
          '<div class="card-emoji" aria-hidden="true">' + item.emoji + '</div>' +
          '<div class="card-meta">' +
            '<p class="card-region">' + esc(code(state.region)) + ' · ' + esc(regionName()) + draftTag + '</p>' +
            '<p class="card-date">' + esc(dateLabel(state.y, state.m, state.day)) +
              (scope ? ' · ' + esc(scope) : '') + '</p>' +
          '</div>' +
          '<span class="pill" dir="auto">' + esc(tag) + '</span>' +
        '</div>' +
        body +
        '<p class="card-caveat">' + esc(t(kindOf(state.region) === 'region' ? 'caveatRegion' : 'caveatCountry')) + '</p>' +
        readBtn +
      '</div>';

    var rb = $('regenBtn');
    if (rb) {
      rb.addEventListener('click', function () { openMakeFor(state.region); });
    }
    var tb = $('trBtn');
    if (tb) {
      tb.addEventListener('click', function () {
        tb.disabled = true;
        translateRegion(state.uiLang);
      });
    }
  }

  /* ---------------- Orchestration ---------------- */

  function renderAll() {
    renderStatic();
    renderSelect();
    renderDeckSelect();
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
  }

  function selectDay(day) {
    state.day = day;
    // Default behaviour: opening a day counts as having read it.
    if (prefs.autoRead && !isRead(day)) toggleRead(day);
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
  }

  function shiftMonth(delta) {
    var d = new Date(state.y, state.m + delta, 1);
    state.y = d.getFullYear();
    state.m = d.getMonth();
    var total = daysInMonth(state.y, state.m);
    if (state.day > total) state.day = total;
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
  }

  /* ---------------- Events ---------------- */

  $('regionSelect').addEventListener('change', function (e) {
    var v = e.target.value;
    if (v === '__add__') {
      e.target.value = state.region;
      openPackModal();
      return;
    }
    state.region = v;
    // a topic belongs to one region: switching region must drop it, otherwise
    // the picker keeps showing a topic that has nothing to do with this place
    state.deck = '';
    prefs.deck = '';
    prefs.region = v;
    savePrefs();
    orderCache.key = '';
    renderStatic(); // the wordmark order depends on the region, not just the language
    // the styled dropdown shows the place name in its own button: without this
    // the header keeps naming the region you just left while the page shows the
    // new one — the native select is right, the visible button was stale
    renderSelect();
    renderDeckSelect();
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
  });

  var langBtns = document.querySelectorAll('.lang-btn');

  // A short cross-fade hides the re-layout that a language switch inevitably causes.
  function swapLanguages(fn) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !window.matchMedia) { fn(); return; }
    var host = $('cardHost');
    host.classList.add('is-fading');
    setTimeout(function () {
      fn();
      host.classList.remove('is-fading');
    }, 120);
  }

  /* Only the three built-in buttons carry data-lang. The ＋ button and the
     language-pack buttons share the .lang-btn class for styling, and binding
     this handler to them set state.lang to null — which the rest of the app
     reads as 双语. Hence "pressing ＋ jumps to 双语". */
  for (var i = 0; i < langBtns.length; i++) {
    if (!langBtns[i].getAttribute('data-lang')) continue;
    langBtns[i].addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var target = btn.getAttribute('data-lang');
      if (!target) return;
      // the three built-in modes also mean "no custom interface language"
      if (target === state.lang && !state.uiLang) return;
      state.lang = target;
      state.uiLang = '';
      prefs.uiLang = '';
      prefs.lang = state.lang;
      savePrefs();
      renderLangCustom();
      swapLanguages(function () {
        renderAll();
        if (!lookPanelEl.hidden) renderLookPanel();
      });
    });
  }

  /* Below the calendar the card can be a whole screen away, so a tap on a day
     can look like it did nothing at all. Bring the card into view — but only
     when most of it is off screen. In the two-column layout it already sits
     beside the calendar, so nothing moves there. */
  function revealCard() {
    var panel = document.querySelector('.card-panel');
    if (!panel) return;
    var box = panel.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    if (box.top < vh - 280) return;      // enough of the card is already showing
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } catch (err) {
      panel.scrollIntoView();
    }
  }

  $('calGrid').addEventListener('click', function (e) {
    var cell = e.target.closest ? e.target.closest('.day') : null;
    if (!cell || cell.classList.contains('is-blank')) return;
    selectDay(parseInt(cell.getAttribute('data-day'), 10));
    revealCard();
  });

  $('monthEvents').addEventListener('click', function (e) {
    var row = e.target.closest ? e.target.closest('.ev-row') : null;
    if (!row) return;
    selectDay(parseInt(row.getAttribute('data-day'), 10));
    revealCard();
  });

  $('cardHost').addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('#readToggle')) return;
    toggleRead(state.day);
    renderCalendar();
    renderProgress();
    renderCard();
    var btn = $('readToggle');
    if (btn) btn.focus();
  });

  $('calGrid').addEventListener('keydown', function (e) {
    var key = e.key;
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].indexOf(key) === -1) return;
    var total = daysInMonth(state.y, state.m);
    var d = state.day || 1;
    if (key === 'ArrowLeft') d -= 1;
    if (key === 'ArrowRight') d += 1;
    if (key === 'ArrowUp') d -= 7;
    if (key === 'ArrowDown') d += 7;
    if (key === 'Home') d = 1;
    if (key === 'End') d = total;
    if (d < 1) d = 1;
    if (d > total) d = total;
    e.preventDefault();
    selectDay(d);
    var next = document.querySelector('.day[data-day="' + d + '"]');
    if (next) next.focus();
  });

  $('prevMonth').addEventListener('click', function () { shiftMonth(-1); });
  $('nextMonth').addEventListener('click', function () { shiftMonth(1); });

  $('todayBtn').addEventListener('click', function () {
    state.y = today.getFullYear();
    state.m = today.getMonth();
    selectDay(today.getDate());
    renderProgress();
  });

  /* ---------------- Region packs ---------------- */

  var PACK_STR = {
    zh: {
      loading: '正在获取地区包列表…',
      offline: '拿不到地区包清单：网络不通，本地也没有备份清单。已内置的地区不受影响。',
      install: '下载',
      add: '添加',
      installed: '已下载',
      remove: '移除',
      fail: '这个包没拿到。检查网络，或者确认 packs 文件夹与页面在同一目录下。',
      quota: '浏览器存储空间不足，先移除几个地区包再试。',
      none: '没有匹配的地区，换个关键词试试。',
      downloaded: '已加入上面的地区菜单，断网也能看。',
      removed: '已移除。'
    },
    en: {
      loading: 'Loading the region pack list…',
      offline: 'Could not get the pack list: no network, and no local copy. Bundled regions are unaffected.',
      install: 'Download',
      add: 'Add',
      installed: 'Installed',
      remove: 'Remove',
      fail: 'That pack did not arrive. Check the network, or that the packs folder sits next to this page.',
      quota: 'Browser storage is full. Remove a few packs and try again.',
      none: 'No matching region. Try another keyword.',
      downloaded: 'Added to the region menu above — it works offline now.',
      removed: 'Removed.'
    }
  };

  function pk(key, vars) {
    var pack = activeLangPack();
    if (pack) return fill(packStr(key) || PACK_STR.en[key] || key, vars);
    var zh = PACK_STR.zh[key] || key;
    var en = PACK_STR.en[key] || key;
    var out = state.lang === 'en' ? en : (state.lang === 'zh' ? zh : zh + ' / ' + en);
    return fill(out, vars);
  }

  var packModalEl = $('packModal');
  var packIndex = null;
  var packLoading = false;
  var packStatusKey = '';

  function setPackStatus(text) {
    $('packStatus').textContent = text || '';
  }

  function loadPackIndex() {
    if (packIndex) { renderPackList(); return; }
    // The manifest is baked into packs-index.js, so the list renders with no
    // network at all —this is what broke when the page was opened over file://.
    if (window.PACK_INDEX && Array.isArray(window.PACK_INDEX.packs)) {
      packIndex = window.PACK_INDEX;
      renderPackList();
      return;
    }
    if (packLoading) return;
    packLoading = true;
    setPackStatus(pk('loading'));
    fetch(PACK_INDEX_URL, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (json) {
        packIndex = json && json.packs ? json : { packs: [] };
        packLoading = false;
        setPackStatus(packStatusKey ? pk(packStatusKey) : '');
        renderPackList();
      })
      .catch(function () {
        packLoading = false;
        setPackStatus(pk('offline'));
        renderPackList();
      });
  }

  /* A pack row says two things and no more: which region, and a button. Item
     counts are deliberately absent — telling the reader that a pack holds
     "9 rules" is advertising thinness. The language inventory that used to sit
     here was worse than thin: nobody choosing a region reads a list of
     co-official languages, and its wrapped lines made the dialog feel crowded. */
  function packRowHTML(p, installed) {
    var name = placeLabel(p.id, p.zh, p.en);
    var tag = p.custom ? '<span class="pack-tag">' + esc(tu('customTag')) + '</span>' : '';
    // with the packs inside the page there is nothing to download: the button says so
    var local = !!(window.CULTURE_PACKS && window.CULTURE_PACKS[p.id]);
    var btn = installed
      ? '<button type="button" class="pack-btn is-on" data-remove="' + p.id + '">' + esc(pk('remove')) + '</button>'
      : '<button type="button" class="pack-btn" data-install="' + p.id + '">' + esc(pk(local ? 'add' : 'install')) + '</button>';
    return '<div class="pack-row">' +
             '<span class="code-chip" aria-hidden="true">' + esc(code(p.id)) + '</span>' +
             '<p class="pack-name">' + esc(name) + tag +
               (installed ? '<span class="pack-badge" aria-hidden="true">✓</span>' : '') + '</p>' +
             btn +
           '</div>';
  }

  function renderPackList() {
    var host = $('packList');
    if (!packIndex) { host.innerHTML = ''; return; }
    var inst = loadInstalled();
    // regions you built yourself first: they are the ones you might want to
    // remove, and they are not in any manifest
    var own = Object.keys(inst).filter(function (id) {
      return inst[id] && inst[id].custom;
    }).map(function (id) {
      var p = inst[id];
      return { id: id, zh: p.zh, en: p.en, custom: true };
    });
    var all = own.concat((packIndex.packs || []).filter(function (p) {
      return !(REGIONS[p.id] && REGIONS[p.id].bundled);
    }));
    // A filter box over seven rows is furniture, not a feature — it only appears
    // once the list is long enough that scanning is slower than typing.
    var useSearch = all.length > 8;
    $('packSearch').hidden = !useSearch;
    var q = useSearch ? ($('packSearch').value || '').trim().toLowerCase() : '';
    var rows = all.filter(function (p) {
      if (!q) return true;
      var hay = [p.zh, p.en, p.id].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    if (!rows.length) {
      host.innerHTML = '<p class="month-empty">' + esc(pk('none')) + '</p>';
      return;
    }
    host.innerHTML = rows.map(function (p) {
      return packRowHTML(p, !!inst[p.id]);
    }).join('');
    renderPackMissing();
  }

  /* Place names are interface text too, so a pack made before they were part of
     the interface shows them in English. The fix belongs here, next to the names
     it fixes — not three dialogs away. */
  function renderPackMissing() {
    var el = $('packMissing');
    if (!el) return;
    var pack = activeLangPack();
    var miss = pack ? Object.keys(chromeSource()).filter(function (k) {
      return k.indexOf('region.') === 0 && !(pack.strings && pack.strings[k]);
    }).length : 0;
    if (!pack || !miss) { el.hidden = true; el.innerHTML = ''; return; }
    var cfg = loadApi();
    el.hidden = false;
    el.innerHTML = cfg && cfg.key
      ? '<button type="button" class="link-btn" id="packFillNames">' +
          esc(tu('placesMissing', { n: miss })) + '</button>'
      : '<span class="pack-note">' + esc(tu('placesNeedKey', { n: miss })) + '</span>';
    var btn = $('packFillNames');
    if (btn) btn.addEventListener('click', function () {
      btn.disabled = true;
      fillMissingLang(pack.name, function () { renderPackList(); });
    });
  }

  /* Returns a promise so the row can report its own outcome.
     Three ways to get the same file, in order of how little they need:
        0. window.CULTURE_PACKS — the single-file build carries every pack
           inside the page, so a file you send over chat has all seven regions
           with no folder, no server and no network;
        1. fetch — the normal path on a host, and the only way to get fresh
           content;
        2. <script> — because a page opened as file:// cannot fetch a sibling
           file, but it can load one as a script. Without this, "download" does
           nothing at all when someone just double-clicks index.html. */
  function loadPackData(id) {
    var embedded = window.CULTURE_PACKS && window.CULTURE_PACKS[id];
    if (embedded) return Promise.resolve(embedded);
    var canFetch = typeof location === 'undefined' || location.protocol !== 'file:';
    var viaScript = function () {
      return new Promise(function (resolve, reject) {
        var store = window.CULTURE_PACKS || {};
        if (store[id]) { resolve(store[id]); return; }
        if (!document.createElement || !document.head) { reject(new Error('no-dom')); return; }
        var s = document.createElement('script');
        var done = false;
        s.onload = function () {
          done = true;
          var packs = window.CULTURE_PACKS || {};
          if (packs[id]) resolve(packs[id]); else reject(new Error('missing'));
        };
        s.onerror = function () { done = true; reject(new Error('missing')); };
        s.setAttribute('src', 'packs/' + id + '.js');
        document.head.appendChild(s);
        setTimeout(function () { if (!done) reject(new Error('timeout')); }, 6000);
      });
    };
    if (!canFetch) return viaScript();
    return fetch('packs/' + id + '.json', { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .catch(function (err) {
        // offline, or a 404 on a host that only kept the .js copy
        return viaScript().catch(function () { throw err; });
      });
  }

  function installPack(id) {
    setPackStatus('');
    return loadPackData(id)
      .then(function (pack) {
        if (!pack || !pack.items || !pack.items.length) throw new Error('bad pack');
        var inst = loadInstalled();
        inst[id] = pack;
        if (!saveInstalled(inst)) {
          setPackStatus(pk('quota'));
          throw new Error('quota');
        }
        buildRegions();
        renderSelect();
        renderPackList();
        packStatusKey = '';
        setPackStatus(pk('downloaded'));
      })
      .catch(function (e) {
        if (e && e.message === 'quota') throw e;
        setPackStatus(pk('fail'));
        throw e;
      });
  }

  function removePack(id) {
    var inst = loadInstalled();
    delete inst[id];
    saveInstalled(inst);
    buildRegions();
    if (!REGIONS[state.region]) {
      state.region = REGION_IDS[0];
      orderCache.key = '';
    }
    renderStatic(); // removing a region can change firstLang (wordmark order / tab title)
    renderSelect();
    renderPackList();
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
    setPackStatus(pk('removed'));
  }

  function openPackModal() {
    lastFocus = document.activeElement;
    packModalEl.hidden = false;
    renderPackList();
    loadPackIndex();
    var s = $('packSearch');
    if (s) s.focus();
  }
  function closePackModal() {
    packModalEl.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $('packSearch').addEventListener('input', renderPackList);

  $('packList').addEventListener('click', function (e) {
    var tgt = e.target.closest ? e.target.closest('button') : null;
    if (!tgt) return;
    // installPack reports its own errors in the status line; the catch only
    // stops an unhandled rejection from reaching the console
    if (tgt.getAttribute('data-install')) {
      installPack(tgt.getAttribute('data-install')).catch(function () {});
    }
    if (tgt.getAttribute('data-remove')) removePack(tgt.getAttribute('data-remove'));
  });

  packModalEl.addEventListener('click', function (e) {
    var tgt = e.target;
    if (!tgt || !tgt.getAttribute) return;
    if (tgt.getAttribute('data-open-make')) { closePackModal(); openMake(); return; }
    if (tgt.getAttribute('data-close')) closePackModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !packModalEl.hidden) closePackModal();
  });

  /* ---------------- Build a region with your own key ----------------
     Everything above runs with zero network requests and no key at all. This
     block is the one deliberate exception, and it is built so the exception
     stays visible:

       · the key lives in this browser's localStorage and nowhere else;
       · the request goes from this page straight to the provider, no server
         in between (there is no server);
       · what a model writes is a *draft*: it is saved only after the reader
         has looked through the list, and every card it produces carries an
         "AI draft · unedited" line;
       · nothing here can touch the curated regions, and a draft never gets
         festival dates — a wrong date is the fastest way to lose a reader's
         trust in the rest of the calendar.

     Why seven entries per call: 21 entries in two languages is roughly 3k
     tokens of output — one request like that gets truncated or times out, and
     the subjects already covered are fed back to stop the model circling.
     ---------------------------------------------------------------- */

  var API_KEY = 'ec.api.v1';
  var API_PRESETS = {
    deepseek:   { base: 'https://api.deepseek.com/v1',  model: 'deepseek-chat',      shape: 'openai' },
    openai:     { base: 'https://api.openai.com/v1',    model: 'gpt-4o-mini',        shape: 'openai' },
    openrouter: { base: 'https://openrouter.ai/api/v1', model: 'openai/gpt-4o-mini', shape: 'openai' },
    anthropic:  { base: 'https://api.anthropic.com/v1', model: 'claude-sonnet-4-5',  shape: 'anthropic' },
    custom:     { base: '', model: '', shape: 'openai' }
  };

  var draftItems = [];
  var draftCfg = null;
  var draftView = 'en';   // English leads, like the card

  function loadApi() {
    var def = {
      provider: 'deepseek',
      base: API_PRESETS.deepseek.base,
      model: API_PRESETS.deepseek.model,
      key: ''
    };
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(API_KEY)); } catch (e) { raw = null; }
    if (raw && typeof raw === 'object') {
      ['provider', 'base', 'model', 'key'].forEach(function (k) {
        if (typeof raw[k] === 'string') def[k] = raw[k];
      });
    }
    return def;
  }

  function saveApi(cfg) {
    try { localStorage.setItem(API_KEY, JSON.stringify(cfg)); return true; }
    catch (e) { return false; }
  }

  function apiShape(provider) {
    return (API_PRESETS[provider] || API_PRESETS.custom).shape;
  }

  /* One request, two wire shapes: everything OpenAI-compatible (OpenAI,
     DeepSeek, OpenRouter, Moonshot, Zhipu, most local servers) speaks
     /chat/completions; Anthropic needs its own body plus one header before it
     will answer a browser at all. */
  function apiCall(system, user) {
    var api = loadApi();
    if (!api.key) return Promise.reject({ code: 'noKey' });
    // Accept both the base and the full URL people copy from a provider's docs:
    // ".../v1" and ".../v1/chat/completions" end up making the same request.
    var base = String(api.base || '').replace(/\/+$/, '')
      .replace(/\/(chat\/completions|messages)$/, '');
    if (!base) return Promise.reject({ code: 'noBase' });
    var shape = apiShape(api.provider);
    var headers = { 'content-type': 'application/json' };
    var body;
    if (shape === 'anthropic') {
      headers['x-api-key'] = api.key;
      headers['anthropic-version'] = '2023-06-01';
      headers['anthropic-dangerous-direct-browser-access'] = 'true';
      body = {
        model: api.model, max_tokens: 4000, system: system,
        messages: [{ role: 'user', content: user }]
      };
    } else {
      headers.authorization = 'Bearer ' + api.key;
      body = {
        model: api.model, temperature: 0.7,
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
      };
    }
    return fetch(base + (shape === 'anthropic' ? '/messages' : '/chat/completions'), {
      method: 'POST', headers: headers, body: JSON.stringify(body)
    }).then(function (res) {
      if (res.status === 401 || res.status === 403) throw { code: 'auth' };
      if (res.status === 429) throw { code: 'rate' };
      // a 404 is almost always a wrong endpoint, and saying "cannot reach the
      // provider" for it sends people looking at their wifi instead of the URL
      if (!res.ok) throw { code: 'http', status: res.status };
      return res.json();
    }).then(function (json) {
      var text = shape === 'anthropic'
        ? json && json.content && json.content[0] && json.content[0].text
        : json && json.choices && json.choices[0] && json.choices[0].message &&
          json.choices[0].message.content;
      if (!text) throw { code: 'shape' };
      return String(text);
    }).catch(function (e) {
      throw (e && e.code) ? e : { code: 'net' };
    });
  }

  function parseModelJSON(text) {
    var s = String(text);
    var fence = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fence) s = fence[1];
    var a = s.indexOf('{');
    var b = s.lastIndexOf('}');
    if (a === -1 || b === -1 || b <= a) return null;
    try { return JSON.parse(s.slice(a, b + 1)); } catch (e) { return null; }
  }

  /* The same editorial rules the 217 curated entries were written under, in the
     only form a model respects: numbered and stated as output requirements. */
  var draftEvents = [];
  var draftLabels = null;
  var draftBusy = false;

  var MAKE_SYSTEM = [
    'You write short, concrete notes about everyday social conventions in one specific place, for a reader who has just arrived there.',
    '',
    'Rules, all of them binding:',
    '1. Describe SITUATIONS, never nationalities. Never "the X are…" or "X people always…". Write "in this setting, people usually…".',
    '2. Every entry carries "scope": the concrete setting it applies to ("entering a shop", "a work dinner", "a taxi ride").',
    '3. No statistics, no history lessons, no rankings, no claims about what an entire country believes.',
    '4. If a practice varies by generation, region, religion or class, say so in one short clause.',
    '5. Practical, not moralising. Describe what happens and why. Never scold the reader, never use imperatives.',
    '6. Keep every field short: t is a title (<= 24 characters), d is what to do (<= 55), w is why (<= 70).',
    '7. Nothing a local would find exoticising or silly. When unsure, choose the unremarkable.',
    '8. Never invent festival dates, laws, or historical facts.',
    '9. English and Chinese are always present and must say the same thing. The third field ("other") is a bonus layer in the language the user asked for: fill it only if that language is neither English nor Chinese; otherwise omit it.',
    '',
    '10. The zh field is always Standard Written Chinese (普通话). Never put the local language there, even when the local language is itself a Chinese variety (粤语 / 闽南语 / 上海话) - that belongs in "other", and the two must not be the same text.',
    '11. Also return the two section labels ("what to do" and "why it matters") in the third language, under "labels", so the third layer is not signposted in English.',
    '',
    'Return JSON only, no prose, exactly this shape:',
    '{"labels":{"a":"<what to do, in the third language>","b":"<why it matters, in the third language>"},"items":[{"emoji":"<one emoji>","tag":{"zh":"<2-4 chars>","en":"<1-2 words>"},"scope":{"zh":"…","en":"…"},"zh":{"t":"…","d":"…","w":"…"},"en":{"t":"…","d":"…","w":"…"},"other":{"t":"…","d":"…","w":"…"}}]}'
  ].join('\n');

  /* Festivals for a place you built yourself. Fixed civil dates only: a lunar or
     Islamic date would be wrong in every other year, and a wrong date is worse
     than a missing one. */
  var EVENTS_SYSTEM = [
    'You list the festivals of one specific place, for a reader who has just arrived there.',
    '',
    'Rules, all of them binding:',
    '1. Only dates that fall on the SAME day every year (national days, fixed-date public holidays, well-known local festivals). Never lunar or Islamic dates.',
    '2. Between 6 and 8 entries. Choose the ones a newcomer would actually notice: days when shops shut, transport changes, or the street fills up.',
    '3. Never invent a festival or a date. If unsure, leave it out.',
    '4. Each entry: "md" as MM-DD, an emoji, a name in Chinese and English (short), and a note of at most 60 characters saying what happens and what to watch out for.',
    '5. Each entry also needs ONE practice that belongs to that festival only (title, what to do, why), in Chinese and English.',
    '6. Describe the occasion, not the people. No "the locals are…". No history lessons, no statistics.',
    '',
    'Return JSON only, no prose, exactly this shape:',
    '{"events":[{"md":"MM-DD","emoji":"<one emoji>","zh":{"n":"…","note":"…"},"en":{"n":"…","note":"…"},"tips":[{"zh":{"t":"…","d":"…","w":"…"},"en":{"t":"…","d":"…","w":"…"}}]}]}'
  ].join('\n');

  function eventsPrompt(place) {
    return 'Place: ' + place +
      '\nList the fixed-date festivals of this place. 6 to 8 entries, most noticeable first.';
  }

  function makePrompt(place, langName, n, avoid) {
    var lines = [
      'Place: ' + place,
      'Third language ("other" field): ' + langName,
      'Write ' + n + ' entries about everyday situations there — greetings, queues, eating together, visiting someone, paying, phones, gifts, neighbours, work, taxis and buses, small talk, apologies, invitations, personal space, noise, rubbish, punctuality, tea or coffee, shoes indoors, photos. Pick what actually matters there; do not pad with generic advice.',
      'Every entry must differ in subject and setting.'
    ];
    if (avoid && avoid.length) lines.push('Already covered — do not repeat these: ' + avoid.join(' | '));
    return lines.join('\n');
  }

  function cut(s, n) {
    s = String(s === null || s === undefined ? '' : s).replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n) : s;
  }

  /* Anything the model returns goes through this: missing fields get a sane
     value, extra fields are dropped, and a runaway paragraph is clipped so it
     cannot wreck the card layout. */
  function normalizeItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var out = {
      emoji: cut(raw.emoji, 4) || '•',
      tag: { zh: cut(raw.tag && raw.tag.zh, 8), en: cut(raw.tag && raw.tag.en, 20) },
      scope: { zh: cut(raw.scope && raw.scope.zh, 16), en: cut(raw.scope && raw.scope.en, 34) },
      zh: {
        t: cut(raw.zh && raw.zh.t, 40),
        d: cut(raw.zh && raw.zh.d, 90),
        w: cut(raw.zh && raw.zh.w, 110)
      },
      en: {
        t: cut(raw.en && raw.en.t, 70),
        d: cut(raw.en && raw.en.d, 160),
        w: cut(raw.en && raw.en.w, 190)
      }
    };
    // optional third layer — only kept when it actually says something
    var o = raw.other || raw.xx;
    if (o && typeof o === 'object') {
      var third = { t: cut(o.t, 70), d: cut(o.d, 160), w: cut(o.w, 190) };
      if (third.t) out.other = third;
    }
    if (!out.zh.t && !out.en.t) return null;
    if (!out.zh.t) out.zh.t = out.en.t;
    if (!out.en.t) out.en.t = out.zh.t;
    if (!out.tag.zh) out.tag.zh = out.tag.en || '日常';
    if (!out.tag.en) out.tag.en = out.tag.zh;
    if (!out.scope.en) out.scope.en = out.scope.zh;
    if (!out.scope.zh) out.scope.zh = out.scope.en;
    return out;
  }

  function makeErr(e) {
    if (e && e.code === 'http') return tu('errHttp', { n: e.status });
    var map = { noKey: 'noKey', noBase: 'apiMissing', auth: 'errAuth', rate: 'errRate',
                json: 'errJson', shape: 'errShape', net: 'errNet' };
    return tu(map[(e && e.code) || 'net'] || 'errNet');
  }

  function readMakeForm() {
    var zh = ($('mkNameZh').value || '').trim();
    var other = ($('mkNameOther').value || '').trim();
    var lang = ($('mkLang').value || '').trim();
    return {
      zh: zh,
      other: other || zh,
      lang: lang || other || 'English',
      count: parseInt($('mkCount').value, 10) || 21
    };
  }

  function setMakeStatus(text) { $('mkStatus').textContent = text || ''; }

  function setMakeBusy(on) {
    ['mkGen', 'mkRegen', 'mkSave'].forEach(function (id) {
      var b = $(id);
      if (b) b.disabled = !!on;
    });
  }

  function generateDraft() {
    var cfg = readMakeForm();
    if (!cfg.zh) {
      setMakeStatus(tu('needName'));
      $('mkNameZh').focus();
      return;
    }
    draftCfg = cfg;
    draftItems = [];
    draftView = 'en';
    $('mkDraft').hidden = true;
    $('mkSaveRow').hidden = true;
    setMakeBusy(true);

    var place = cfg.zh + (cfg.other !== cfg.zh ? ' (' + cfg.other + ')' : '');
    var rounds = 0;

    function batch() {
      if (draftItems.length >= cfg.count) return Promise.resolve();
      if (rounds++ > 8) return Promise.resolve(); // the model stopped adding anything new
      var n = Math.min(7, cfg.count - draftItems.length);
      setMakeStatus(tu('drafting', { a: draftItems.length, b: cfg.count }));
      var avoid = draftItems.map(function (it) { return it.en.t; }).slice(-28);
      return apiCall(MAKE_SYSTEM, makePrompt(place, cfg.lang, n, avoid)).then(function (text) {
        var json = parseModelJSON(text);
        if (!json || !json.items || !json.items.length) throw { code: 'json' };
        var before = draftItems.length;
        json.items.forEach(function (raw) {
          var it = normalizeItem(raw);
          if (!it) return;
          var dup = draftItems.some(function (x) { return x.en.t === it.en.t || x.zh.t === it.zh.t; });
          if (!dup) draftItems.push(it);
        });
        if (draftItems.length === before) throw { code: 'json' };
        return batch();
      });
    }

    batch().then(function () {
      setMakeBusy(false);
      if (!draftItems.length) { setMakeStatus(tu('errEmpty')); return; }
      if (draftItems.length > cfg.count) draftItems.length = cfg.count;
      renderDraft();
      setMakeStatus(tu('draftDone', { n: draftItems.length }));
    }).catch(function (e) {
      setMakeBusy(false);
      setMakeStatus(makeErr(e));
      if (draftItems.length) renderDraft(); // keep whatever did arrive
    });
  }

  function renderDraft() {
    var host = $('mkDraft');
    var langName = (draftCfg && draftCfg.lang) || '';
    var hasThird = draftItems.some(function (it) { return !!it.other; });
    if (draftView === 'other' && !hasThird) draftView = 'en';
    var views = [{ id: 'zh', label: '中文' }, { id: 'en', label: 'English' }];
    if (hasThird) views.push({ id: 'other', label: langName || '—' });
    var bar = '<div class="draft-bar">' +
      '<span>' + esc(tu('draftNote')) + '</span>' +
      views.map(function (v) {
        return '<button type="button" data-view="' + v.id + '"' +
          (draftView === v.id ? ' class="is-on"' : '') + ' dir="auto">' + esc(v.label) + '</button>';
      }).join('') +
      '</div>';
    host.innerHTML = bar + draftItems.map(function (it, i) {
      var lang = draftView === 'other' ? it.other : (draftView === 'zh' ? it.zh : it.en);
      if (!lang) lang = it.en;
      var tag = draftView === 'zh' ? it.tag.zh : it.tag.en;
      var scope = draftView === 'zh' ? it.scope.zh : it.scope.en;
      return '<div class="draft-item">' +
        '<div class="draft-head">' +
          '<span aria-hidden="true">' + esc(it.emoji) + '</span>' +
          '<span class="draft-tag">' + esc(tag) + '</span>' +
          (scope ? '<span>' + esc(scope) + '</span>' : '') +
          '<button type="button" class="draft-x" data-drop="' + i + '" ' +
            'aria-label="' + esc(tu('drop')) + '">×</button>' +
        '</div>' +
        '<p class="draft-t" dir="auto">' + esc(lang.t) + '</p>' +
        '<p class="draft-how" dir="auto">' + esc(lang.d) + '</p>' +
        '<p class="draft-why" dir="auto">' + esc(lang.w) + '</p>' +
      '</div>';
    }).join('');
    host.hidden = false;
    $('mkSaveRow').hidden = false;
  }

  /* ---------------- Festivals for a place you built ---------------- */

  function normalizeEvent(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var md = String(raw.md || '').trim();
    if (!/^\d{2}-\d{2}$/.test(md)) return null;
    var zh = raw.zh || {}, en = raw.en || {};
    var n = cut(zh.n, 24), ne = cut(en.n, 40);
    if (!n && !ne) return null;
    var tipRaw = (raw.tips && raw.tips[0]) || {};
    var tz = tipRaw.zh || {}, te = tipRaw.en || {};
    return {
      date: '2026-' + md,
      md: md,
      emoji: cut(raw.emoji, 4) || '\u2022',
      zh: { n: n || ne, note: cut(zh.note, 120) },
      en: { n: ne || n, note: cut(en.note, 200) },
      tips: [{
        zh: { t: cut(tz.t, 40), d: cut(tz.d, 90), w: cut(tz.w, 110) },
        en: { t: cut(te.t, 70), d: cut(te.d, 160), w: cut(te.w, 190) }
      }]
    };
  }

  function normalizeEvents(json) {
    var list = json && (json.events || json.items);
    if (!Array.isArray(list)) return [];
    var seen = {};
    return list.map(normalizeEvent).filter(function (e) {
      if (!e || seen[e.md]) return false;
      seen[e.md] = 1;
      return true;
    });
  }

  function renderEventDraft() {
    var host = $('mkEventsList');
    if (!host) return;
    if (!draftEvents.length) { host.hidden = true; host.innerHTML = ''; return; }
    host.hidden = false;
    host.innerHTML = draftEvents.map(function (e, i) {
      return '<div class="draft-item">' +
        '<div class="draft-head">' +
          '<span aria-hidden="true">' + esc(e.emoji) + '</span>' +
          '<span class="draft-tag">' + esc(e.md) + '</span>' +
          '<button type="button" class="draft-x" data-drop-event="' + i + '" aria-label="' + esc(tu('drop')) + '">\u00d7</button>' +
        '</div>' +
        '<p class="draft-t" dir="auto">' + esc(e.zh.n + ' / ' + e.en.n) + '</p>' +
        '<p class="draft-how" dir="auto">' + esc(e.en.note) + '</p>' +
      '</div>';
    }).join('');
  }

  function draftEventsForPlace() {
    if (draftBusy) return;
    var cfg = readMakeForm();
    if (!cfg.zh) { setMakeStatus(tu('needName')); return; }
    var place = cfg.zh + (cfg.other && cfg.other !== cfg.zh ? ' (' + cfg.other + ')' : '');
    // the copy-and-paste route needs this prompt too, so keep the box in step
    if ($('mkPrompt')) $('mkPrompt').value = EVENTS_SYSTEM + '\n\n---\n\n' + eventsPrompt(place);
    var cfgApi = loadApi();
    if (!cfgApi || !cfgApi.key) {
      if ($('mkFallback')) $('mkFallback').open = true;
      setMakeStatus(tu('noKey'));
      return;
    }
    draftBusy = true;
    setMakeBusy(true);
    setMakeStatus(tu('evWorking'));
    apiCall(EVENTS_SYSTEM, eventsPrompt(place))
      .then(function (text) {
        var list = normalizeEvents(parseModelJSON(text));
        if (!list.length) throw { code: 'empty' };
        draftEvents = list;
        renderEventDraft();
        setMakeStatus(tu('evDone', { n: draftEvents.length }));
        draftBusy = false;
        setMakeBusy(false);
      })
      .catch(function (e) {
        draftBusy = false;
        setMakeBusy(false);
        setMakeStatus(/empty/.test(String(e && e.code)) ? tu('evNone') : makeErr(e));
      });
  }

  /* Saving is the only moment a draft stops being a draft — and it keeps the
     draft flag, so the card can keep saying where the text came from. */
  function saveCustomPack() {
    if (!draftItems.length || !draftCfg) return;
    var cfg = draftCfg;
    var id = 'u' + hashStr(cfg.zh + cfg.other + cfg.lang).toString(36);
    var inst = loadInstalled();
    while (inst[id]) id += '0';
    // regenerating a place replaces the old copy instead of leaving two of them
    Object.keys(inst).forEach(function (k) {
      var old = inst[k];
      if (old && old.custom && old.zh === cfg.zh) delete inst[k];
    });
    var initials = autoCode(cfg.other, cfg.zh);
    inst[id] = {
      id: id,
      flag: '',
      code: initials || 'MY',
      zh: cfg.zh,
      en: cfg.other,
      langName: cfg.lang,
      custom: true,
      draft: true,
      firstLang: 'en',
      items: draftItems.slice(0, cfg.count),
      labels: draftLabels,
      events: draftEvents.slice(0, 12)
    };
    if (!saveInstalled(inst)) { setMakeStatus(tu('quotaFull')); return; }
    buildRegions();
    state.region = id;
    prefs.region = id;
    savePrefs();
    orderCache.key = '';
    renderStatic();
    renderSelect();
    renderPackList();
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
    draftItems = [];
    draftEvents = [];
    draftLabels = null;
    draftCfg = null;
    renderEventDraft();
    closeMake();
    // land where the new region can be seen — and removed again
    openPackModal();
    setPackStatus(tu('saveOk'));
  }

  /* ---------------- The copy-and-paste path ----------------
     Same prompt, same output shape, no key and no network: paste it into any
     chat window, paste the JSON back. This is what makes the feature usable
     when the page is opened as a file:// and fetch is blocked. */

  function promptText() {
    var cfg = readMakeForm();
    var place = cfg.zh + (cfg.other !== cfg.zh ? ' (' + cfg.other + ')' : '');
    return MAKE_SYSTEM + '\n\n---\n\n' + makePrompt(place || '<place>', cfg.lang, cfg.count, []);
  }

  function legacyCopy(text, boxId) {
    var box = $(boxId || 'mkPrompt');
    if (!box) return false;
    box.value = text;
    box.focus();
    box.select();
    try { return document.execCommand('copy'); } catch (e) { return false; }
  }

  /* Clipboard API where it exists, the old selection trick where it does not
     (it is blocked on file:// in several browsers). */
  function copyTextTo(text, boxId, done) {
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () {
        done(legacyCopy(text, boxId));
      });
      return;
    }
    done(legacyCopy(text, boxId));
  }

  function copyPromptText() {
    copyTextTo(promptText(), 'mkPrompt', function (ok) {
      setMakeStatus(tu(ok ? 'copied' : 'badPaste'));
    });
  }

  /* ---------------- Make / API dialogs ---------------- */

  var makeModalEl = $('makeModal');
  var apiModalEl = $('apiModal');
  var langModalEl = $('langModal');
  var deckModalEl = $('deckModal');

  function openMake() {
    makeModalEl.hidden = false;
    if (draftItems.length) {
      renderDraft();
    } else {
      $('mkDraft').hidden = true;
      $('mkSaveRow').hidden = true;
    }
    $('mkNameZh').focus();
  }
  function closeMake() { makeModalEl.hidden = true; }

  /* Same dialog, prefilled from an existing region — the path back from an
     old-format pack that has no English. */
  function openMakeFor(id) {
    var r = REGIONS[id];
    if (!r || !r.pack) return;
    var p = r.pack;
    $('mkNameZh').value = p.zh || '';
    $('mkNameOther').value = p.en || '';
    $('mkLang').value = p.langName || '';
    $('mkCount').value = '21';
    draftItems = [];
    draftCfg = null;
    openMake();
  }

  function openApi() {
    var api = loadApi();
    $('apiProvider').value = API_PRESETS[api.provider] ? api.provider : 'custom';
    $('apiBase').value = api.base || '';
    $('apiModel').value = api.model || '';
    $('apiKey').value = api.key || '';
    $('apiStatus').textContent = '';
    apiModalEl.hidden = false;
    $('apiKey').focus();
  }
  function closeApi() { apiModalEl.hidden = true; }

  function readApiForm() {
    return {
      provider: $('apiProvider').value,
      base: ($('apiBase').value || '').trim(),
      model: ($('apiModel').value || '').trim(),
      key: ($('apiKey').value || '').trim()
    };
  }

  $('mkGen').addEventListener('click', generateDraft);
  $('mkRegen').addEventListener('click', generateDraft);
  if ($('mkEvents')) {
    $('mkEvents').addEventListener('click', draftEventsForPlace);
    $('mkEventsList').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-drop-event]') : null;
      if (!b) return;
      draftEvents.splice(parseInt(b.getAttribute('data-drop-event'), 10), 1);
      renderEventDraft();
      setMakeStatus(draftEvents.length ? tu('evDone', { n: draftEvents.length }) : '');
    });
  }

  $('mkSave').addEventListener('click', saveCustomPack);
  $('mkApi').addEventListener('click', openApi);
  $('mkCopy').addEventListener('click', copyPromptText);
  $('mkFallback').addEventListener('toggle', function () {
    if ($('mkFallback').open) $('mkPrompt').value = promptText();
  });

  /* The paste box takes either shape: a list of entries, or a list of festivals.
     One box, because asking someone to keep two textareas straight is worse. */
  $('mkReadPaste').addEventListener('click', function () {
    var json = parseModelJSON($('mkPaste').value);
    if (json && !json.items && json.events && json.events.length) {
      var evList = normalizeEvents(json);
      if (!evList.length) { setMakeStatus(tu('badPaste')); return; }
      draftEvents = evList;
      renderEventDraft();
      setMakeStatus(tu('evDone', { n: draftEvents.length }));
      return;
    }
    if (!json || !json.items || !json.items.length) { setMakeStatus(tu('badPaste')); return; }
    var cfg = readMakeForm();
    if (!cfg.zh) { setMakeStatus(tu('needName')); return; }
    draftCfg = cfg;
    draftView = 'en';
    draftItems = [];
    if (json.labels && typeof json.labels === 'object') {
      draftLabels = { a: cut(json.labels.a, 20), b: cut(json.labels.b, 20) };
    }
    json.items.forEach(function (raw) {
      var it = normalizeItem(raw);
      if (it) draftItems.push(it);
    });
    if (!draftItems.length) { setMakeStatus(tu('errEmpty')); return; }
    if (draftItems.length > cfg.count) draftItems.length = cfg.count;
    renderDraft();
    setMakeStatus(tu('draftDone', { n: draftItems.length }));
  });

  $('mkDraft').addEventListener('click', function (e) {
    var tgt = e.target;
    if (!tgt || !tgt.getAttribute) return;
    var drop = tgt.getAttribute('data-drop');
    if (drop !== null) {
      draftItems.splice(parseInt(drop, 10), 1);
      if (draftItems.length) {
        renderDraft();
        setMakeStatus(tu('draftDone', { n: draftItems.length }));
      } else {
        $('mkDraft').hidden = true;
        $('mkSaveRow').hidden = true;
        setMakeStatus(tu('errEmpty'));
      }
      return;
    }
    var view = tgt.getAttribute('data-view');
    if (view) { draftView = view; renderDraft(); }
  });

  $('apiProvider').addEventListener('change', function () {
    var preset = API_PRESETS[$('apiProvider').value];
    if (preset && preset.base) {
      $('apiBase').value = preset.base;
      $('apiModel').value = preset.model;
    }
  });

  $('apiSave').addEventListener('click', function () {
    var ok = saveApi(readApiForm());
    $('apiStatus').textContent = tu(ok ? 'apiSaved' : 'quotaFull');
  });

  $('apiClear').addEventListener('click', function () {
    var cfg = readApiForm();
    cfg.key = '';
    saveApi(cfg);
    $('apiKey').value = '';
    $('apiStatus').textContent = tu('apiCleared');
  });

  $('apiTest').addEventListener('click', function () {
    var cfg = readApiForm();
    if (!cfg.key || !cfg.base) { $('apiStatus').textContent = tu('apiMissing'); return; }
    saveApi(cfg);
    $('apiStatus').textContent = tu('apiTesting');
    apiCall('Reply with JSON only: {"ok":true}', 'ping')
      .then(function () { $('apiStatus').textContent = tu('apiOk'); })
      .catch(function (e) { $('apiStatus').textContent = makeErr(e); });
  });

  // one click handler for every dialog that shares this pattern: any [data-close]
  // closes its own box. (The deck dialog was missing from this list, so its ×
  // did nothing.)
  [makeModalEl, apiModalEl, langModalEl, deckModalEl].forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (!e.target || !e.target.getAttribute) return;
      if (!e.target.getAttribute('data-close')) return;
      if (el === makeModalEl) closeMake();
      else if (el === langModalEl) closeLang();
      else if (el === deckModalEl) closeDeck();
      else closeApi();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!apiModalEl.hidden) { closeApi(); return; }
    if (!langModalEl.hidden) { closeLang(); return; }
    if (!deckModalEl.hidden) { closeDeck(); return; }
    if (!makeModalEl.hidden) closeMake();
  });

  /* ---------------- Content decks: the same place, another subject ----------------
     A region decides *where*. A deck decides *what about it*: dishes, places,
     books, songs, history, odds and ends. Same card, different labels — "what
     to do / why it matters" makes no sense above a novel, so each deck carries
     its own pair of labels.
     Decks are per-region and stored separately from packs and language packs.
     ---------------------------------------------------------------------------- */

  var DECK_KEY = 'ec.decks.v1';

  var DECK_TYPES = [
    { id: 'dish',    a: { zh: '这是什么', en: 'What it is' }, b: { zh: '怎么吃', en: 'How it is eaten' } },
    { id: 'place',   a: { zh: '这是什么地方', en: 'What it is' }, b: { zh: '为什么值得去', en: 'Why go' } },
    { id: 'book',    a: { zh: '这是哪本书', en: 'What it is' }, b: { zh: '为什么值得读', en: 'Why read it' } },
    { id: 'music',   a: { zh: '这是哪首', en: 'What it is' }, b: { zh: '为什么值得听', en: 'Why listen' } },
    { id: 'film',    a: { zh: '这是什么作品', en: 'What it is' }, b: { zh: '为什么值得看', en: 'Why watch' } },
    { id: 'history', a: { zh: '发生了什么', en: 'What happened' }, b: { zh: '为什么重要', en: 'Why it matters' } },
    { id: 'fun',     a: { zh: '是什么', en: 'What it is' }, b: { zh: '为什么有意思', en: 'Why it is interesting' } }
  ];

  function loadDecks() {
    try { return JSON.parse(localStorage.getItem(DECK_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveDecks(map) {
    try { localStorage.setItem(DECK_KEY, JSON.stringify(map)); return true; }
    catch (e) { return false; }
  }
  function deckKey(region, type) { return region + '|' + type; }

  function activeDeck() {
    if (!state.deck) return null;
    var d = loadDecks()[state.deck];
    // a topic only ever applies to the region it was made for
    if (!d || d.region !== state.region) return null;
    return d;
  }

  // the pair of block labels the current card should use
  function currentLabels() {
    // with a language pack everything on the card is in that language, so the
    // deck's own zh/en labels (which only exist in those two) step aside for
    // the pack's generic pair — otherwise German text sits under 是什么
    if (activeLangPack()) {
      return {
        zh: { a: tu('whatToDo'), b: tu('why') },
        en: { a: tu('whatToDo'), b: tu('why') }
      };
    }
    var d = activeDeck();
    if (d && d.labels && d.labels.zh && d.labels.en) {
      return { zh: { a: d.labels.zh.a, b: d.labels.zh.b }, en: { a: d.labels.en.a, b: d.labels.en.b } };
    }
    return {
      zh: { a: STR.zh.whatToDo, b: STR.zh.why },
      en: { a: STR.en.whatToDo, b: STR.en.why }
    };
  }

  function deckTypeName(id) {
    var key = 'deckType' + id.charAt(0).toUpperCase() + id.slice(1);
    // a chip is a label, so it follows the same rule as every other label:
    // doubled in 双语, single in a single-language mode
    return STR.zh[key] ? t(key) : id;
  }

  function deckPromptText(typeZh, typeEn, place, n, labels) {
    return DECK_SYSTEM + '\n\n---\n\n' +
      'Kind of content: ' + typeEn + ' (' + typeZh + ')\n' +
      'Place: ' + place + '\n' +
      'How many: ' + n + '\n' +
      'The two block labels to use: ' + JSON.stringify({ a: labels.a.en, b: labels.b.en }) + '\n' +
      '("a" is the label above the description line, "b" above the reason line.)';
  }

  var DECK_SYSTEM = [
    'You write short, concrete notes about one kind of thing in one specific place, for a curious reader who is tired of guidebook generalities.',
    '',
    'Rules:',
    '1. Only well-established things. Do not invent titles, dates, ingredients or plots. If you are not sure a fact is right, choose a more famous example instead of guessing.',
    '2. No statistics, no rankings, no "the best in the world". No marketing adjectives.',
    '3. Each entry: a name in the title, one line saying what it actually is, one line saying why a newcomer should care. Nothing else.',
    '4. Stay under 24 characters for the title, 55 for the description, 70 for the reason (Chinese); keep the English the same length in meaning.',
    '5. Never write about national character or what "the locals are like".',
    '6. If the place is contested or the item is regional, say so in one short clause.',
    '',
    'Return JSON only, no prose:',
    '{"labels":{"zh":{"a":"…","b":"…"},"en":{"a":"…","b":"…"}},"items":[{"emoji":"<one emoji>","tag":{"zh":"…","en":"…"},"scope":{"zh":"…","en":"…"},"zh":{"t":"…","d":"…","w":"…"},"en":{"t":"…","d":"…","w":"…"}}]}',
    'labels: the two block labels in both languages, tailored to this kind of content, 2-4 characters each (Chinese) and 1-3 words (English).'
  ].join('\n');

  var deckType = '';
  var deckCustom = '';
  var pendingDeck = null;

  function setDeckStatus(text) { $('dkStatus').textContent = text || ''; }

  function renderDeckChips() {
    var host = $('dkTypes');
    if (!host) return;
    var chips = DECK_TYPES.map(function (t) {
      var on = deckType === t.id;
      return '<button type="button" class="chip' + (on ? ' is-on' : '') + '" data-deck-type="' + t.id + '" ' +
        'aria-pressed="' + (on ? 'true' : 'false') + '">' + esc(deckTypeName(t.id)) + '</button>';
    }).join('');
    chips += '<button type="button" class="chip' + (deckType === 'custom' ? ' is-on' : '') +
      '" data-deck-type="custom" aria-pressed="' + (deckType === 'custom' ? 'true' : 'false') + '">' +
      esc(tu('deckOther')) + '</button>';
    host.innerHTML = chips;
  }

  /* Every saved topic is listed here, including ones made for other regions and
     left behind by an earlier version — otherwise a stray topic keeps appearing
     in a picker with no way to get rid of it. */
  function renderDeckInstalled() {
    var host = $('dkInstalled');
    if (!host) return;
    var decks = loadDecks();
    var keys = Object.keys(decks);
    if (!keys.length) { host.hidden = true; host.innerHTML = ''; return; }
    host.hidden = false;
    host.innerHTML = keys.map(function (k) {
      var d = decks[k];
      var name = state.lang === 'zh' ? d.label.zh : d.label.en;
      var where = d.region === state.region ? '' :
        ' · ' + ((REGIONS[d.region] && (state.lang === 'zh' ? REGIONS[d.region].zh : REGIONS[d.region].en)) || d.region);
      return '<div class="lg-row">' +
               '<span>' + esc(name + where) + '</span>' +
               '<button type="button" class="btn is-quiet" data-drop-deck="' + esc(k) + '">' +
                 esc(t('langRemove')) + '</button>' +
             '</div>';
    }).join('');
  }

  function openDeck() {
    var r = REGIONS[state.region];
    $('deckWhere').textContent = regionName() + (r && r.bundled ? '' : ' · ' + (r && r.code ? r.code : ''));
    if (!deckType) deckType = state.deck ? state.deck.split('|')[1] : 'dish';
    deckCustom = '';
    pendingDeck = null;
    $('dkDraft').hidden = true;
    $('dkSaveRow').hidden = true;
    setDeckStatus('');
    renderDeckChips();
    renderDeckInstalled();
    deckModalEl.hidden = false;
  }
  function closeDeck() { deckModalEl.hidden = true; }

  function chosenType() {
    if (deckType === 'custom') {
      var v = ($('dkCustomType').value || '').trim();
      if (!v) return null;
      return { id: 'x' + hashStr(v).toString(36), zh: v, en: v, a: { zh: '是什么', en: 'What it is' }, b: { zh: '为什么值得知道', en: 'Why it matters' } };
    }
    var t = DECK_TYPES.filter(function (x) { return x.id === deckType; })[0];
    if (!t) return null;
    return { id: t.id, zh: deckTypeName(t.id), en: STR.en['deckType' + t.id.charAt(0).toUpperCase() + t.id.slice(1)], a: t.a, b: t.b };
  }

  function deckItemsFrom(json) {
    if (!json || !Array.isArray(json.items)) return [];
    var out = [];
    json.items.forEach(function (raw) {
      var it = normalizeItem(raw);
      if (it) out.push(it);
    });
    return out;
  }

  function deckLabelsFrom(json, type) {
    if (json && json.labels && json.labels.zh && json.labels.en && json.labels.zh.a && json.labels.en.a) {
      return { zh: { a: cut(json.labels.zh.a, 10), b: cut(json.labels.zh.b, 14) },
               en: { a: cut(json.labels.en.a, 24), b: cut(json.labels.en.b, 32) } };
    }
    return { zh: { a: type.a.zh, b: type.b.zh }, en: { a: type.a.en, b: type.b.en } };
  }

  function generateDeck() {
    var type = chosenType();
    if (!type) { setDeckStatus(tu('deckNeedType')); return; }
    var n = parseInt($('dkCount').value, 10) || 21;
    setDeckStatus(tu('deckWorking'));
    $('dkGen').disabled = true;
    var place = regionName();
    apiCall(DECK_SYSTEM, 'Kind of content: ' + type.en + ' (' + type.zh + ')\nPlace: ' + place +
      '\nHow many: ' + n + '\nThe two block labels to use: ' + JSON.stringify({ a: type.a.en, b: type.b.en }))
      .then(function (text) {
        var json = parseModelJSON(text);
        if (!json || !json.items) throw { code: 'json' };
        var items = deckItemsFrom(json);
        if (!items.length) throw { code: 'json' };
        pendingDeck = {
          region: state.region,
          type: type.id,
          label: { zh: type.zh, en: type.en },
          labels: deckLabelsFrom(json, type),
          items: items.slice(0, n)
        };
        renderDeckDraft();
        setDeckStatus(tu('deckDone', { n: pendingDeck.items.length }));
        $('dkSaveRow').hidden = false;
      })
      .catch(function (e) { setDeckStatus(makeErr(e)); })
      .then(function () { $('dkGen').disabled = false; });
  }

  function renderDeckDraft() {
    var host = $('dkDraft');
    if (!pendingDeck) { host.hidden = true; return; }
    host.innerHTML = pendingDeck.items.map(function (it, i) {
      var o = state.lang === 'zh' ? it.zh : it.en;
      return '<div class="draft-item">' +
        '<div class="draft-head">' +
          '<span aria-hidden="true">' + esc(it.emoji) + '</span>' +
          '<span class="draft-tag">' + esc(state.lang === 'zh' ? it.tag.zh : it.tag.en) + '</span>' +
          '<button type="button" class="draft-x" data-drop-deck-item="' + i + '" aria-label="' + esc(tu('drop')) + '">×</button>' +
        '</div>' +
        '<p class="draft-t" dir="auto">' + esc(o.t) + '</p>' +
        '<p class="draft-how" dir="auto">' + esc(o.d) + '</p>' +
        '<p class="draft-why" dir="auto">' + esc(o.w) + '</p>' +
      '</div>';
    }).join('');
    host.hidden = false;
  }

  function saveDeck() {
    if (!pendingDeck || !pendingDeck.items.length) return;
    var key = deckKey(pendingDeck.region, pendingDeck.type);
    var all = loadDecks();
    all[key] = pendingDeck;
    if (!saveDecks(all)) { setDeckStatus(tu('quotaFull')); return; }
    state.deck = key;
    prefs.deck = key;
    savePrefs();
    orderCache.key = '';
    pendingDeck = null;
    $('dkSaveRow').hidden = true;
    renderDeckSelect();
    renderDeckInstalled();
    renderAll();
    closeDeck();
  }

  function renderDeckSelect() {
    var sel = $('deckSelect');
    var wrap = $('deckWrap');
    if (!sel || !wrap) return;
    var decks = loadDecks();
    var mine = Object.keys(decks).filter(function (k) { return decks[k].region === state.region; });
    wrap.hidden = mine.length === 0;
    if (!mine.length) {
      state.deck = '';
      sel.innerHTML = '';   // never leave a stale option behind a hidden picker
      return;
    }
    if (state.deck && decks[state.deck] === undefined) state.deck = '';
    sel.innerHTML = '<option value="">' + esc(tu('deckDefault')) + '</option>' + mine.map(function (k) {
      var d = decks[k];
      var name = state.lang === 'zh' ? d.label.zh : d.label.en;
      return '<option value="' + esc(k) + '"' + (k === state.deck ? ' selected' : '') + '>' + esc(name) + '</option>';
    }).join('');
    syncMenu(sel);
  }


  /* ---------------- Interface language packs ----------------
     A separate thing from a region pack. A region decides *what* is said (the
     217 entries); a language pack decides which words the *interface* uses —
     "what to do", "this month", "marked as read". Content stays Chinese +
     English either way: the point of this feature is a reader who wants the
     controls in their own language, not a third translation of every card.
     ------------------------------------------------------------ */

  var LANG_KEY = 'ec.langs.v1';

  function loadLangs() {
    try { return JSON.parse(localStorage.getItem(LANG_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveLangs(map) {
    try { localStorage.setItem(LANG_KEY, JSON.stringify(map)); return true; }
    catch (e) { return false; }
  }

  function activeLangPack() {
    if (!state.uiLang) return null;
    var all = loadLangs();
    return all[state.uiLang] || null;
  }

  /* Content translation lives in the language pack, keyed by region and by the
     entry's position in that region. Translated on demand, one region at a time:
     translating everything up front is hundreds of calls and a few megabytes of
     localStorage, and most readers only ever look at one place. */
  function translationFor(regionId, index) {
    var p = activeLangPack();
    if (!p || !p.content) return null;
    var byRegion = p.content[regionId];
    if (!byRegion) return null;
    return byRegion[index] || null;
  }

  /* Festivals are part of the content, so they get translated too — one call per
     region, since a region has only a handful of them. */
  var EVENT_SYSTEM = [
    'You translate short festival notes from Chinese into another language.',
    '',
    'Rules:',
    '1. Return JSON only: {"events":[{"date":"2026-01-01","n":"…","note":"…","tip":{"t":"…","d":"…","w":"…"}}]} — same dates as the input.',
    '2. n is the festival name as it is normally written in the target language; note is one sentence on what happens; tip is one practical thing to do that day.',
    '3. Translate meaning, not words. Add no advice of your own and no facts that are not in the source.',
    '4. Keep proper nouns as they are normally written in the target language.'
  ].join('\n');

  function translatedEvent(ev) {
    var p = activeLangPack();
    if (!p || !p.events) return null;
    var byRegion = p.events[state.region];
    return byRegion ? (byRegion[ev.date] || null) : null;
  }

  function translateEvents(name, regionId) {
    var rid = regionId || state.region;
    var list = eventsOf(rid);
    if (!list.length) return Promise.resolve(0);
    var payload = list.map(function (ev) {
      var tip = (tipsForEvent(rid, ev) || [])[0] || null;
      return {
        date: ev.date, n: ev.zh.n, note: ev.zh.note,
        tip: tip ? { t: tip.zh.t, d: tip.zh.d, w: tip.zh.w } : null
      };
    });
    return apiCall(EVENT_SYSTEM, 'Target language: ' + name + '\n\n' + JSON.stringify({ events: payload }))
      .then(function (text) {
        var json = parseModelJSON(text);
        if (!json || !Array.isArray(json.events)) return 0;
        var all = loadLangs();
        var pack = all[name];
        if (!pack) return 0;
        pack.events = pack.events || {};
        var byRegion = pack.events[rid] || {};
        var n = 0;
        json.events.forEach(function (o) {
          if (!o || typeof o.date !== 'string' || !o.n) return;
          var tip = o.tip && o.tip.t
            ? { t: cut(o.tip.t, 70), d: cut(o.tip.d, 160), w: cut(o.tip.w, 190) }
            : null;
          byRegion[o.date] = { n: cut(o.n, 90), note: cut(o.note, 200), tip: tip };
          n += 1;
        });
        pack.events[rid] = byRegion;
        saveLangs(all);
        return n;
      });
  }

  function saveTranslations(name, regionId, map) {
    var all = loadLangs();
    var pack = all[name];
    if (!pack) return false;
    pack.content = pack.content || {};
    var region = pack.content[regionId] || {};
    Object.keys(map).forEach(function (k) { region[k] = map[k]; });
    pack.content[regionId] = region;
    return saveLangs(all);
  }

  /* Translate the entries of the region on screen into the pack's language,
     six at a time, and store them inside the pack. Only the Chinese is sent —
     it is the source the wording was written in. */
  var CONTENT_SYSTEM = [
    'You translate short cultural notes from Chinese into another language.',
    '',
    'Rules:',
    '1. Return JSON only: {"items":[{"i":0,"t":"…","d":"…","w":"…"}]} — same "i" values as the input.',
    '2. Translate meaning and register, not words. Keep the plain, unhurried tone; add no advice and no explanation.',
    '3. t is a short title, d is one sentence on what happens, w is one sentence on why. Keep each as short as the Chinese.',
    '4. Keep proper nouns and place names as they are normally written in the target language.',
    '5. Never add a fact that is not in the source.',
    '6. Everyday register, the way a phone app talks: no administrative or literary wording, no honorific padding. If the language separates formal and informal address, use what consumer apps use; when in doubt, phrase it impersonally.'
  ].join('\n');

  function translateRegion(name, done, regionId) {
    var rid = regionId || state.region;
    var items = itemsOf(rid);
    if (!items.length) { if (done) done(); return; }
    var todo = items.map(function (it, i) { return i; });
    var doneCount = 0;
    var btn = $('lgTranslate');
    if (btn) btn.disabled = true;

    function finish() {
      if (btn) btn.disabled = false;
      if (rid === state.region) {
        renderLangInstalled();
        renderAll();
      }
      if (done) done();
    }

    function step() {
      if (!todo.length) {
        // entries are done; festivals are a separate, much smaller call
        translateEvents(name, rid).then(function (nEv) {
          var evTotal = eventsOf(rid).length;
          setLangStatus(tu('langTrDone', { n: doneCount }) +
            (evTotal && !nEv ? ' ' + tu('langTrEventsFail') : ''));
          finish();
        }, function () {
          setLangStatus(tu('langTrDone', { n: doneCount }) + ' ' + tu('langTrEventsFail'));
          finish();
        });
        return;
      }
      var slice = todo.splice(0, 6);
      setLangStatus(tu('langTrWorking', { a: doneCount, b: items.length }));
      var payload = slice.map(function (i) {
        return { i: i, t: items[i].zh.t, d: items[i].zh.d, w: items[i].zh.w };
      });
      apiCall(CONTENT_SYSTEM, 'Target language: ' + name + '\n\n' + JSON.stringify({ items: payload }))
        .then(function (text) {
          var json = parseModelJSON(text);
          if (!json || !Array.isArray(json.items)) throw { code: 'json' };
          var map = {};
          json.items.forEach(function (o) {
            if (typeof o.i !== 'number') return;
            var tt = cut(o.t, 70), dd = cut(o.d, 160), ww = cut(o.w, 190);
            if (tt) { map[o.i] = { t: tt, d: dd, w: ww }; doneCount += 1; }
          });
          if (!Object.keys(map).length) throw { code: 'json' };
          saveTranslations(name, rid, map);
          return step();
        })
        .catch(function (e) {
          if (btn) btn.disabled = false;
          setLangStatus(makeErr(e));
        });
    }
    step();
  }

  // every English interface string, minus the empty ones; plus the product name,
  // which lives in APP rather than STR but is part of what a reader sees
  function chromeSource() {
    // English on purpose: the Chinese name in the source made models "translate"
    // it by copying it back
    var out = { appName: APP.en };
    Object.keys(STR.en).forEach(function (k) {
      if (k === 'index') return;
      if (typeof STR.en[k] === 'string' && STR.en[k]) out[k] = STR.en[k];
    });
    /* Place names belong to the interface: "Thailand" in a region list is a
       label, not content. They travel with the rest of the pack as region.<id>,
       so a Korean interface does not fall back to Chinese/English pairs. A
       region you built yourself keeps the name you gave it. */
    regionList().forEach(function (id) {
      var r = REGIONS[id];
      if (r && r.en) out['region.' + id] = r.en;   // including regions you built
    });
    // the About dialog is interface text as well
    ABOUT_BLOCKS.forEach(function (b) {
      out[b.key] = b.en;
      out[b.h] = ABOUT_HEADS[b.h][1];
    });
    // packs that are listed but not installed yet get names too, so the download
    // list is not half translated
    var index = (window.PACK_INDEX && window.PACK_INDEX.packs) || [];
    index.forEach(function (p) {
      if (p && p.id && p.en && !out['region.' + p.id]) out['region.' + p.id] = p.en;
    });
    return out;
  }

  /* A translation that dropped a {placeholder} would render "in {n} days" as
     "in days" — so such a value is rejected and the English shows through. */
  function sameTokens(src, out) {
    var a = (String(src).match(/\{[a-z]\}/g) || []).sort().join(',');
    var b = (String(out).match(/\{[a-z]\}/g) || []).sort().join(',');
    return a === b;
  }

  var LANG_SYSTEM = [
    'You translate a small user interface. The input is a JSON object of English interface strings under "strings"; the keys are fixed identifiers and must be copied unchanged.',
    '',
    'Rules:',
    '1. Return JSON only — no prose, no comments — in exactly this shape: {"strings":{"key":"translated"}}.',
    '2. Translate meaning, not words. These are buttons, field labels and one-line sentences; keep the calm, plain, unhurried voice of the original.',
    '3. Keep every {placeholder} exactly as written ({n}, {a}, {b}): same tokens, same spelling, same braces.',
    '4. Button and tab labels must stay short — they have to fit on one line.',
    '5. The product name ("One Custom a Day") is a calendar of local customs: render it as a natural name in the target language.',
    '6. Never add notes, alternatives or parentheses. One string in, one string out.',
    '7. If a term has no natural equivalent, keep the English word rather than inventing one.',
    '8. Keys starting with "region." are place names shown in menus: use the name that language actually uses for that country or region (e.g. Japan -> 日本 / 일본 / Japon), not a transliteration of the English.',
    '9. The key "weekdays" must be exactly seven short day names, Monday first, separated by "|" (e.g. "Mo|Di|Mi|Do|Fr|Sa|So").',
    '10. Write it the way a phone app in that language talks: short, plain, everyday. No administrative, literary or ceremonial wording, no honorific padding, no long subordinate clauses.',
    '11. If the language separates formal and informal address, use what consumer apps use for buttons and reminders. If that is unclear, phrase it impersonally rather than formally - a stiff sentence is worse than a neutral one.'
  ].join('\n');

  /* Generic "write it plainly" is not enough: what counts as stiff differs by
     language. Indonesian gets the worst of it - models reach for official
     phrasing (diharapkan, hendaknya, mohon perkenan) that reads like a form
     letter. These notes are appended to the request when the language matches. */
  var REGISTER_NOTES = {
    id: 'Indonesian: use the register of a normal phone app, not a government notice. Avoid "diharapkan", "hendaknya", "mohon perkenan" and other officialese; keep sentences short and verb-first.',
    de: 'German: a normal app, not a form letter. Avoid nominalisations and Behördendeutsch; short main clauses; the du-form is normal in consumer apps.',
    fr: 'French: the tu/vous choice should match consumer apps, not administration; avoid "il convient de", "vous voudrez bien" and long subordinate clauses.',
    es: 'Spanish: neutral and direct, not bureaucratic; avoid "se ruega", "deberá" and long periphrases.',
    ja: 'Japanese: 話し言葉寄りの簡潔な表現。官公庁や取扱説明書のような硬い言い回し（〜していただく、〜するものとする）は避ける。',
    ko: 'Korean: 앱에서 쓰는 담백한 말투. 공문서체(∼하여야 합니다, ∼하시기 바랍니다)는 피한다.',
    th: 'Thai: ภาษาแอปทั่วไป ไม่ใช่ภาษาราชการ หลีกเลี่ยง "โปรด" และประโยคยาว'
  };

  function registerNote(name) {
    var key = String(name || '').toLowerCase();
    if (/indones|bahasa/.test(key)) return REGISTER_NOTES.id;
    if (/deutsch|german/.test(key)) return REGISTER_NOTES.de;
    if (/français|francais|french/.test(key)) return REGISTER_NOTES.fr;
    if (/español|espanol|spanish/.test(key)) return REGISTER_NOTES.es;
    if (/日本語|japanese/.test(key)) return REGISTER_NOTES.ja;
    if (/한국어|korean/.test(key)) return REGISTER_NOTES.ko;
    if (/ไทย|thai/.test(key)) return REGISTER_NOTES.th;
    return '';
  }

  /* Every request that returns interface text goes through this, so the note
     cannot be forgotten at one call site. */
  function langSystemFor(name) {
    var note = registerNote(name);
    return note ? LANG_SYSTEM + '\n\nRegister for this language:\n' + note : LANG_SYSTEM;
  }

  function langPromptText(name) {
    return langSystemFor(name) + '\n\n---\n\nTarget language: ' + (name || '<language>') + '\n\n' +
      JSON.stringify({ strings: chromeSource() }, null, 1);
  }

  function setLangStatus(text) { $('lgStatus').textContent = text || ''; }
  var pendingLang = null;

  function renderLangInstalled() {
    var host = $('lgInstalled');
    if (!host) return;
    var all = loadLangs();
    var names = Object.keys(all);
    if (!names.length) { host.hidden = true; host.innerHTML = ''; return; }
    host.hidden = false;
    host.innerHTML = names.map(function (n) {
      return '<div class="lg-row">' +
               '<span dir="auto">' + esc(n) + '</span>' +
               '<button type="button" class="btn is-quiet" data-translate-lang="' + esc(n) + '">' +
                 esc(t('langTranslate')) + '</button>' +
               '<button type="button" class="btn is-quiet" data-drop-lang="' + esc(n) + '">' +
                 esc(t('langRemove')) + '</button>' +
             '</div>';
    }).join('');
  }

  /* Which strings a pack is still missing. A pack whose appName came back as the
     Chinese name counts as missing that key, so "fill the gaps" fixes the one
     thing the wordmark needs without regenerating the whole table. */
  function missingStrings(pack) {
    var source = chromeSource();
    var have = (pack && pack.strings) || {};
    return Object.keys(source).filter(function (k) {
      var v = have[k];
      if (!v) return true;
      if (k === 'appName' && /[\u4e00-\u9fff]/.test(v)) return true;
      return false;
    });
  }

  /* The product name is forced: if the model left it in English (or answered in
     Chinese), it is asked again, once, with nothing else in the request. It is
     the one string a reader sees on every screen, so "close enough" is not
     close enough. */
  var APPNAME_SYSTEM = [
    'You name a product in another language.',
    'The product is "One Custom a Day": a calendar that shows one local custom per day, with festivals on their real dates.',
    '',
    'Rules:',
    '1. Return JSON only: {"strings":{"appName":"<name in the target language>"}}',
    '2. Invent a natural, idiomatic name in the target language that a local publisher would use — not a word-by-word rendering.',
    '3. Never answer in Chinese. Two to five words.'
  ].join('\n');

  function appNameForced(name, done) {
    var pack = loadLangs()[name];
    var cur = pack && pack.strings && pack.strings.appName;
    var bad = !cur || /[\u4e00-\u9fff]/.test(cur) || /^one custom a day$/i.test(String(cur).trim());
    if (!bad) { done(); return; }
    setLangStatus(tu('langNameWorking'));
    apiCall(APPNAME_SYSTEM, 'Target language: ' + name)
      .then(function (text) {
        var json = parseModelJSON(text);
        var table = json && (json.strings || json);
        var v = table && table.appName;
        if (typeof v === 'string' && v.trim() && !/[\u4e00-\u9fff]/.test(v)) {
          var all = loadLangs();
          all[name].strings.appName = v.trim();
          saveLangs(all);
          if (state.uiLang === name) applyUiLang(name);
        }
      })
      .catch(function () { /* keep what we have rather than nothing */ })
      .then(function () { done(); });
  }

  /* Send only the missing keys. Cheap: usually one request, sometimes zero.
     With opts.silent the same work happens without touching the language dialog:
     a pack installed before a key existed (place names, say) catches up on its
     own the next time the app starts, instead of waiting for someone to notice
     a half-translated menu. */
  function fillMissingLang(name, done) {
    return fillMissingCore(name, { silent: false, done: done });
  }

  function fillMissingCore(name, opts) {
    var silent = !!(opts && opts.silent);
    var done = opts && opts.done;
    var all = loadLangs();
    var pack = all[name];
    if (!pack) { if (done) done(); return; }
    var keys = missingStrings(pack);
    if (!keys.length) { if (done) done(); return; }
    var source = chromeSource();
    var btn = silent ? null : $('lgFill');
    if (btn) btn.disabled = true;
    if (!silent) setLangStatus(tu('langWorking', { n: keys.length }));

    function step() {
      if (!keys.length) {
        all = loadLangs();
        var p2 = all[name];
        var still = p2 ? missingStrings(p2).length : 0;
        if (btn) btn.disabled = false;
        if (!silent) {
          updateLangNote();
          setLangStatus(still ? tu('langPartial', { n: still }) : tu('langFilled'));
        }
        if (state.uiLang === name) applyUiLang(name);
        if (done) done();
        return;
      }
      var slice = keys.splice(0, 12);
      var payload = {};
      slice.forEach(function (k) { payload[k] = source[k]; });
      apiCall(langSystemFor(name), 'Target language: ' + name + '\n\n' +
        JSON.stringify({ strings: payload }, null, 1))
        .then(function (text) {
          var json = parseModelJSON(text);
          if (!json) throw { code: 'json' };
          var table = json.strings || json.translations || json;
          var cur = loadLangs();
          var target = cur[name];
          if (!target) throw { code: 'json' };
          target.strings = target.strings || {};
          Object.keys(payload).forEach(function (k) {
            if (typeof table[k] === 'string' && table[k].trim()) target.strings[k] = table[k].trim();
          });
          saveLangs(cur);
          return step();
        })
        .catch(function (e) {
          if (btn) btn.disabled = false;
          if (!silent) setLangStatus(makeErr(e));
          else if (done) done();
        });
    }
    step();
  }

  /* A pack that is missing strings is not an error the reader should have to
     chase. If a key is configured, the gaps are filled in the background, once
     per pack per session; if there is no key there is nothing to do, and the
     "fill the missing ones" button stays available in the language dialog. */
  var autoFilled = {};
  function autoFillStrings() {
    var pack = activeLangPack();
    if (!pack || !pack.name || autoFilled[pack.name]) return;
    var cfg = loadApi();
    if (!cfg || !cfg.key) return;
    var missing = missingStrings(pack);
    if (!missing.length) return;
    autoFilled[pack.name] = true;
    if (window.console && console.log) console.log('[一日一讲究] filling', missing.length, 'missing strings for', pack.name);
    fillMissingCore(pack.name, { silent: true });
  }

  /* "2 strings missing" belongs next to the button that produces them, not in the
     list of installed packs. Recomputed as the reader types the name, because
     generating again for that name is what fills the gaps. */
  function updateLangNote() {
    var el = $('lgNote');
    var fill = $('lgFill');
    if (!el) return;
    var name = ($('lgName').value || '').trim();
    var pack = name ? loadLangs()[name] : null;
    var missing = pack ? missingStrings(pack).length : 0;
    if (fill) {
      fill.hidden = missing === 0;
      fill.textContent = missing ? tu('langFill', { n: missing }) : '';
    }
    el.hidden = missing === 0 || !pack;
    el.textContent = missing ? tu('langMissing', { n: missing }) : '';
  }

  function acceptLang(name, strings) {
    var src = chromeSource();
    var out = {};
    var missing = 0;
    Object.keys(src).forEach(function (k) {
      var v = strings[k];
      if (typeof v !== 'string' || !v.trim() || !sameTokens(src[k], v)) { missing++; return; }
      out[k] = v.trim();
    });
    if (!Object.keys(out).length) { setLangStatus(tu('langEmpty')); return; }
    pendingLang = { name: name, strings: out };
    /* No confirm step: "install a language" should be one action that ends with
       the whole app in that language. Saving continues into the missing-strings
       pass and then into every region's entries and festivals. */
    saveLang();
  }

  /* The interface table is ~55 strings, which is enough output for a model to
     get truncated mid-JSON — the failure people then see is "the model did not
     return usable JSON". So it goes out in small batches and gets merged. */
  function generateLang() {
    var name = ($('lgName').value || '').trim();
    if (!name) { setLangStatus(tu('langNeedName')); $('lgName').focus(); return; }
    var src = chromeSource();
    var keys = Object.keys(src);
    var merged = {};
    var i = 0;
    var size = 12;
    setLangStatus(tu('langWorking', { n: keys.length }));
    $('lgGen').disabled = true;

    function step() {
      if (i >= keys.length) return Promise.resolve();
      var slice = keys.slice(i, i + size);
      i += size;
      var payload = {};
      slice.forEach(function (k) { payload[k] = src[k]; });
      return apiCall(langSystemFor(name), 'Target language: ' + name + '\n\n' +
        JSON.stringify({ strings: payload }, null, 1))
        .then(function (text) {
          var json = parseModelJSON(text);
          if (!json) throw { code: 'json' };
          // models wrap the table differently: {"strings":{…}}, {"translations":{…}},
          // or the bare key/value map. Accept all three.
          var table = json.strings || json.translations || json;
          var got = 0;
          Object.keys(payload).forEach(function (k) {
            if (typeof table[k] === 'string' && table[k].trim()) { merged[k] = table[k].trim(); got += 1; }
          });
          if (!got) throw { code: 'json' };
          return step();
        });
    }

    step()
      .then(function () { acceptLang(name, merged); })
      .catch(function (e) {
        // a batch failed: keep what did arrive rather than throwing it away
        if (Object.keys(merged).length) {
          acceptLang(name, merged);
          setLangStatus(tu('langPartial', { n: Object.keys(merged).length }));
        } else {
          setLangStatus(makeErr(e));
        }
      })
      .then(function () { $('lgGen').disabled = false; });
  }

  function saveLang() {
    if (!pendingLang) return;
    var all = loadLangs();
    all[pendingLang.name] = { name: pendingLang.name, strings: pendingLang.strings, at: Date.now() };
    if (!saveLangs(all)) { setLangStatus(tu('quotaFull')); return; }
    var name = pendingLang.name;
    pendingLang = null;
    renderLangInstalled();
    applyUiLang(name);
    /* Installing a language does the *system* strings only: the table, plus a
       forced name for the product. Translating a region's content costs dozens
       of requests and is therefore a separate, deliberate action — the button on
       each region card. */
    appNameForced(name, function () {
      fillMissingLang(name, function () { closeLang(); });
    });
  }

  function applyUiLang(name) {
    var all = loadLangs();
    state.uiLang = (name && all[name]) ? name : '';
    // the pack replaces the Chinese side; the mode the reader chose stays as it is
    prefs.uiLang = state.uiLang;
    savePrefs();
    renderLangCustom();
    swapLanguages(function () { renderAll(); });
    autoFillStrings();   // a pack can gain keys over time (place names did)
  }

  function renderLangCustom() {
    var host = $('langCustom');
    if (!host) return;
    var names = Object.keys(loadLangs());
    host.innerHTML = names.map(function (n) {
      var on = state.uiLang === n;
      return '<button type="button" class="lang-btn' + (on ? ' is-active' : '') + '" ' +
        'data-ui="' + esc(n) + '" aria-pressed="' + (on ? 'true' : 'false') + '" dir="auto">' +
        esc(n) + '</button>';
    }).join('');
    var btns = document.querySelectorAll('.lang-btn');
    for (var i = 0; i < btns.length; i++) {
      var lg = btns[i].getAttribute('data-lang');
      if (!lg) continue;
      btns[i].classList.toggle('is-active', !state.uiLang && lg === state.lang);
    }
  }

  function openLang() {
    renderLangInstalled();
    setLangStatus('');
    langModalEl.hidden = false;
    updateLangNote();
    $('lgName').focus();
  }
  function closeLang() { langModalEl.hidden = true; }

  $('langAdd').addEventListener('click', openLang);
  $('lgName').addEventListener('input', updateLangNote);
  $('lgFill').addEventListener('click', function () {
    var name = ($('lgName').value || '').trim();
    if (name) fillMissingLang(name);
  });
  $('lgGen').addEventListener('click', generateLang);
  $('lgApi').addEventListener('click', openApi);
  $('lgCopy').addEventListener('click', function () {
    copyTextTo(langPromptText(($('lgName').value || '').trim()), 'lgPrompt', function (ok) {
      setLangStatus(tu(ok ? 'copied' : 'badPaste'));
    });
  });
  $('lgFallback').addEventListener('toggle', function () {
    if ($('lgFallback').open) $('lgPrompt').value = langPromptText(($('lgName').value || '').trim());
  });
  $('lgRead').addEventListener('click', function () {
    var name = ($('lgName').value || '').trim();
    if (!name) { setLangStatus(tu('langNeedName')); return; }
    var json = parseModelJSON($('lgPaste').value);
    if (!json || !json.strings) { setLangStatus(tu('langBad')); return; }
    acceptLang(name, json.strings);
  });
  $('langCustom').addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-ui]') : null;
    if (btn) applyUiLang(btn.getAttribute('data-ui'));
  });
  $('lgInstalled').addEventListener('click', function (e) {
    var tr = e.target.closest ? e.target.closest('[data-translate-lang]') : null;
    if (tr) { translateRegion(tr.getAttribute('data-translate-lang')); return; }
    var btn = e.target.closest ? e.target.closest('[data-drop-lang]') : null;
    if (!btn) return;
    var name = btn.getAttribute('data-drop-lang');
    var all = loadLangs();
    delete all[name];
    saveLangs(all);
    if (state.uiLang === name) applyUiLang('');
    renderLangInstalled();
    setLangStatus(tu('langRemoved'));
  });


  /* ---------------- Styled dropdowns ----------------
     A native <select> hands its popup to the browser, which ignores padding on
     <option> in Chrome/Windows — that is why the list sat flush against its
     border. Each select therefore keeps its job as the state holder (every bit
     of code and every test still drives it by value) and gets a real button and
     listbox in front of it. */
  function menuify(sel) {
    if (!sel || sel.getAttribute('data-menu') === '1') return;
    // the DOM stub used by the smoke test has no createElement; there the native
    // select stays in charge, which is the same value flow these tests cover
    if (typeof document.createElement !== 'function') return;
    sel.setAttribute('data-menu', '1');
    var wrap = document.createElement('span');
    wrap.className = 'menu-wrap';
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'menu-btn';
    btn.setAttribute('aria-haspopup', 'listbox');
    btn.setAttribute('aria-expanded', 'false');
    wrap.appendChild(btn);

    var list = document.createElement('div');
    list.className = 'menu-list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    wrap.appendChild(list);

    sel.setAttribute('tabindex', '-1');
    sel.setAttribute('aria-hidden', 'true');

    function close() {
      list.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }
    function open(withFocus) {
      syncMenu(sel);
      list.hidden = false;
      btn.setAttribute('aria-expanded', 'true');
      if (!withFocus) return;
      var cur = list.querySelector('[aria-selected="true"]') || list.querySelector('[data-value]');
      if (cur && cur.focus) cur.focus();
    }

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      // opening with the mouse must not park a focus ring on the first item
      if (list.hidden) open(false); else close();
    });
    list.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('[data-value]') : null;
      if (!item) return;
      sel.value = item.getAttribute('data-value');
      sel.dispatchEvent(new Event('change'));   // the existing handlers take over
      close();
      btn.focus();
    });
    list.addEventListener('keydown', function (e) {
      var items = Array.prototype.slice.call(list.querySelectorAll('[data-value]'));
      var at = items.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (items[at + 1] || items[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (items[at - 1] || items[items.length - 1]).focus(); }
      else if (e.key === 'Escape') { close(); btn.focus(); }
    });
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(true); }
    });
    document.addEventListener('click', function (e) {
      if (list.hidden) return;
      if (wrap.contains(e.target)) return;
      close();
    });
    selectMenus.push({ sel: sel, list: list, btn: btn, close: close });
  }

  var selectMenus = [];

  function syncMenu(sel) {
    for (var i = 0; i < selectMenus.length; i++) {
      var m = selectMenus[i];
      if (m.sel !== sel) continue;
      var opts = Array.prototype.slice.call(sel.options || []);
      var current = opts.filter(function (o) { return o.value === sel.value; })[0] || opts[0];
      m.btn.innerHTML = '<span class="menu-value">' + esc(current ? current.textContent : '') +
        '</span><span class="menu-caret" aria-hidden="true"></span>';
      m.list.innerHTML = opts.map(function (o) {
        var on = o.value === sel.value;
        return '<button type="button" class="menu-item" role="option" data-value="' + esc(o.value) + '" ' +
          'aria-selected="' + (on ? 'true' : 'false') + '">' + esc(o.textContent) + '</button>';
      }).join('');
      return;
    }
  }



  // deckModalEl is declared with the other dialogs, above

  /* ---------------- Content deck wiring ---------------- */

  function deckPromptForFallback() {
    var type = chosenType();
    var n = parseInt($('dkCount').value, 10) || 21;
    return deckPromptText(type ? type.zh : '', type ? type.en : '', regionName(), n,
      type ? { a: type.a, b: type.b } : { a: { en: '' }, b: { en: '' } });
  }

  $('packDeck').addEventListener('click', function () { closePackModal(); openDeck(); });
  $('dkGen').addEventListener('click', generateDeck);
  $('dkApi').addEventListener('click', openApi);
  $('dkSave').addEventListener('click', saveDeck);
  $('dkCopy').addEventListener('click', function () {
    copyTextTo(deckPromptForFallback(), 'dkPrompt', function (ok) {
      setDeckStatus(tu(ok ? 'copied' : 'badPaste'));
    });
  });
  $('dkFallback').addEventListener('toggle', function () {
    if ($('dkFallback').open) $('dkPrompt').value = deckPromptForFallback();
  });
  $('dkRead').addEventListener('click', function () {
    var type = chosenType();
    if (!type) { setDeckStatus(tu('deckNeedType')); return; }
    var json = parseModelJSON($('dkPaste').value);
    if (!json || !json.items) { setDeckStatus(tu('langBad')); return; }
    var items = deckItemsFrom(json);
    if (!items.length) { setDeckStatus(tu('deckEmpty')); return; }
    var n = parseInt($('dkCount').value, 10) || 21;
    pendingDeck = {
      region: state.region, type: type.id,
      label: { zh: type.zh, en: type.en },
      labels: deckLabelsFrom(json, type),
      items: items.slice(0, n)
    };
    renderDeckDraft();
    $('dkSaveRow').hidden = false;
    setDeckStatus(tu('deckDone', { n: pendingDeck.items.length }));
  });
  $('dkTypes').addEventListener('click', function (e) {
    var chip = e.target.closest ? e.target.closest('[data-deck-type]') : null;
    if (!chip) return;
    deckType = chip.getAttribute('data-deck-type');
    $('dkCustomWrap').hidden = deckType !== 'custom';
    renderDeckChips();
  });
  $('dkDraft').addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-drop-deck-item]') : null;
    if (!btn || !pendingDeck) return;
    pendingDeck.items.splice(parseInt(btn.getAttribute('data-drop-deck-item'), 10), 1);
    if (!pendingDeck.items.length) { pendingDeck = null; $('dkDraft').hidden = true; $('dkSaveRow').hidden = true; return; }
    renderDeckDraft();
    setDeckStatus(tu('deckDone', { n: pendingDeck.items.length }));
  });
  $('dkInstalled').addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-drop-deck]') : null;
    if (!btn) return;
    var key = btn.getAttribute('data-drop-deck');
    var all = loadDecks();
    delete all[key];
    saveDecks(all);
    if (state.deck === key) { state.deck = ''; orderCache.key = ''; }
    renderDeckInstalled();
    renderDeckSelect();
    renderAll();
  });
  $('deckSelect').addEventListener('change', function (e) {
    state.deck = e.target.value;
    prefs.deck = state.deck;
    savePrefs();
    orderCache.key = '';
    renderCalendar();
    renderMonthEvents();
    renderProgress();
    renderCard();
  });


  /* ---------------- Appearance: themes and icon marks ----------------
     Colours are a taste question, so the app ships several palettes and a
     few drawn marks instead of one fixed look. Nothing here touches content.
     ------------------------------------------------------------------- */

  /* Palettes are Chinese traditional colours; the swatch preview uses the
     page colour and the accent colour of each theme. */
  var THEMES = [
    { id: 'paper', zh: '麻纸', en: 'Paper', paper: '#eae5da', accent: '#843900' },
    { id: 'indigo', zh: '靛蓝', en: 'Indigo', paper: '#e6eaf0', accent: '#0a4f72' },
    { id: 'tea', zh: '茶绿', en: 'Tea', paper: '#eaeae2', accent: '#5f7a4e' },
    { id: 'sakura', zh: '樱', en: 'Sakura', paper: '#ece7e7', accent: '#9d2933' },
    { id: 'night', zh: '夜航', en: 'Night', paper: '#14151a', accent: '#c9a227' }
  ];

  // Icon marks live in marks.js so the preview sheet renders the same shapes.
  var MARKS = window.MARKS_ORDER;
  var MARK_NAMES = window.MARKS_NAMES;
  var MARK_SVG = window.MARKS_SVG;

  /* Preferences: appearance, language and the region you were last reading.
     Stored under a new key; the old ec.look.v1 is read once for migration. */
  var PREF_KEY = 'ec.prefs.v1';
  var LEGACY_PREF_KEY = 'ec.look.v1';
  var prefs = { theme: 'paper', mark: 'sun', autoRead: true, lang: 'both', region: 'cn', uiLang: '' };

  function readPrefs(raw) {
    if (!raw) return;
    if (THEMES.some(function (x) { return x.id === raw.theme; })) prefs.theme = raw.theme;
    if (MARKS.indexOf(raw.mark) !== -1) prefs.mark = raw.mark;
    if (typeof raw.autoRead === 'boolean') prefs.autoRead = raw.autoRead;
    if (raw.lang === 'zh' || raw.lang === 'en' || raw.lang === 'both') prefs.lang = raw.lang;
    if (typeof raw.region === 'string') prefs.region = raw.region;
    if (typeof raw.uiLang === 'string') prefs.uiLang = raw.uiLang;
  }

  function loadPrefs() {
    try {
      var raw = JSON.parse(localStorage.getItem(PREF_KEY) || 'null');
      if (!raw) raw = JSON.parse(localStorage.getItem(LEGACY_PREF_KEY) || 'null');
      readPrefs(raw);
    } catch (e) { /* ignore */ }
  }
  function savePrefs() {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
  }

  /* The tab icon is the mark you chose, drawn in the theme's accent on a
     transparent background — no plate, so it sits on the browser's own tab
     surface instead of stamping a coloured square into it.
     Stroke is slightly heavier than in the header (2 vs 1.8): at 16px the
     hairline version disappears. The moon needs a mask here, because its
     "cut" circle is normally filled with the page colour. */
  function faviconFor(themeId, markId) {
    var th = THEMES.filter(function (x) { return x.id === themeId; })[0] || THEMES[0];
    var body;
    if (markId === 'moon') {
      body = '<mask id="m"><rect width="24" height="24" fill="#fff"/>' +
             '<circle cx="15.7" cy="9.3" r="7.3" fill="#000"/></mask>' +
             '<circle cx="11.4" cy="12" r="8.1" fill="' + th.accent + '" mask="url(#m)"/>';
    } else {
      body = '<g fill="none" stroke="' + th.accent + '" stroke-width="2" ' +
             'stroke-linecap="round" stroke-linejoin="round">' + MARK_SVG[markId] + '</g>';
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">' + body + '</svg>';
    var link = document.querySelector('link[rel="icon"]');
    if (link) link.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(svg));
  }

  function applyLook() {
    document.documentElement.setAttribute('data-theme', prefs.theme);
    $('logo').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + MARK_SVG[prefs.mark] + '</svg>';
    faviconFor(prefs.theme, prefs.mark);
    // the phone's status bar takes its colour from here, so it follows the theme
    var th = THEMES.filter(function (x) { return x.id === prefs.theme; })[0] || THEMES[0];
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta && th) meta.setAttribute('content', th.paper);
  }

  function renderLookPanel() {
    // Names always carry both languages: the panel has a fixed width, so there is
    // nothing to reflow —withholding the English here only lost information.
    $('themeSwatches').innerHTML = THEMES.map(function (x) {
      var on = x.id === prefs.theme;
      return '<button type="button" class="swatch' + (on ? ' is-on' : '') + '" ' +
        'data-theme-pick="' + x.id + '" aria-pressed="' + (on ? 'true' : 'false') + '" ' +
        'title="' + esc(x.zh + ' / ' + x.en) + '">' +
        '<span class="swatch-dot" style="background:' + x.paper + ';border-color:' + x.accent + '">' +
          '<i style="background:' + x.accent + '"></i></span>' +
        '<span class="swatch-name">' + esc(x.zh) + '<em>' + esc(x.en) + '</em></span></button>';
    }).join('');

    $('markSwatches').innerHTML = MARKS.map(function (m) {
      var on = m === prefs.mark;
      var nm = MARK_NAMES[m];
      return '<button type="button" class="mark-btn' + (on ? ' is-on' : '') + '" ' +
        'data-mark-pick="' + m + '" aria-pressed="' + (on ? 'true' : 'false') + '" ' +
        'title="' + esc(nm.zh + ' / ' + nm.en) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true">' + MARK_SVG[m] + '</svg>' +
        '<span class="mark-name">' + esc(nm.zh) + '<em>' + esc(nm.en) + '</em></span></button>';
    }).join('');

    var modes = [
      { id: 'auto', zh: STR.zh.autoRead, en: STR.en.autoRead },
      { id: 'manual', zh: STR.zh.manualRead, en: STR.en.manualRead }
    ];
    $('readModes').innerHTML = modes.map(function (md) {
      var on = (md.id === 'auto') === prefs.autoRead;
      return '<button type="button" class="read-mode-btn' + (on ? ' is-on' : '') + '" ' +
        'data-read-pick="' + md.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        esc(md.zh) + '<em>' + esc(md.en) + '</em></button>';
    }).join('');
  }

  var lookPanelEl = $('lookPanel');

  function openLook() {
    lookPanelEl.hidden = false;
    $('lookBtn').setAttribute('aria-expanded', 'true');
    renderLookPanel();
  }
  function closeLook() {
    lookPanelEl.hidden = true;
    $('lookBtn').setAttribute('aria-expanded', 'false');
  }

  $('lookBtn').addEventListener('click', function (e) {
    e.stopPropagation();
    if (lookPanelEl.hidden) openLook(); else closeLook();
  });

  lookPanelEl.addEventListener('click', function (e) {
    var tBtn = e.target.closest ? e.target.closest('[data-theme-pick]') : null;
    var mBtn = e.target.closest ? e.target.closest('[data-mark-pick]') : null;
    var rBtn = e.target.closest ? e.target.closest('[data-read-pick]') : null;
    if (tBtn) prefs.theme = tBtn.getAttribute('data-theme-pick');
    if (mBtn) prefs.mark = mBtn.getAttribute('data-mark-pick');
    if (rBtn) {
      prefs.autoRead = rBtn.getAttribute('data-read-pick') === 'auto';
      if (prefs.autoRead && !isRead(state.day)) toggleRead(state.day);
    }
    if (tBtn || mBtn || rBtn) {
      savePrefs();
      applyLook();
      renderLookPanel();
      renderCalendar();
      renderProgress();
      renderCard();
    }
  });

  document.addEventListener('click', function (e) {
    if (lookPanelEl.hidden) return;
    var hit = e.target;
    if (hit && hit.closest && (hit.closest('#lookPanel') || hit.closest('#lookBtn'))) return;
    /* Picking a theme redraws the swatches, which detaches the button that was
       clicked — closest() then finds nothing and the sheet used to slam shut
       under the finger. A click that came from inside the panel counts as
       inside, even if its target is gone by the time we see it. */
    if (hit && hit.isConnected === false) return;
    closeLook();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !lookPanelEl.hidden) closeLook();
  });



  /* ---------------- Data: one file, no server ----------------
     The app has no account and nowhere to store anything, so "sync" can only
     mean handing the data from one browser to another. A JSON file does that
     without a server, without a login and without trusting anyone with it. */
  var DATA_KEYS = ['ec.read.v1', 'ec.look.v1', 'ec.langs.v1', 'ec.packs.v1', 'ec.decks.v1'];

  function exportData() {
    var pack = { app: 'one-custom-a-day', build: BUILD, exportedAt: new Date().toISOString(), data: {} };
    DATA_KEYS.forEach(function (k) {
      var v = null;
      try { v = localStorage.getItem(k); } catch (e) { v = null; }
      if (v) pack.data[k] = v;
    });
    var blob = new Blob([JSON.stringify(pack, null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'one-custom-a-day-' + ymd(today.getFullYear(), today.getMonth() + 1, today.getDate()) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    setDataNote(tu('dataDone'));
  }

  function importData(text) {
    var pack;
    try { pack = JSON.parse(text); } catch (e) { pack = null; }
    if (!pack || pack.app !== 'one-custom-a-day' || !pack.data || typeof pack.data !== 'object') {
      setDataNote(tu('dataBad'));
      return false;
    }
    var took = 0;
    DATA_KEYS.forEach(function (k) {
      var v = pack.data[k];
      if (typeof v !== 'string' || !v) return;
      try { localStorage.setItem(k, v); took += 1; } catch (e) { /* quota */ }
    });
    if (!took) { setDataNote(tu('dataBad')); return false; }
    setDataNote(tu('dataLoaded'));
    setTimeout(function () { location.reload(); }, 700);
    return true;
  }

  function setDataNote(text) {
    var el = $('dataNote');
    if (el) el.textContent = text || tu('dataNote');
  }

  if ($('dataExport')) {
    $('dataExport').addEventListener('click', exportData);
    $('dataImport').addEventListener('click', function () { $('dataFile').click(); });
    $('dataFile').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      if (!f) return;
      var r = new FileReader();
      r.onload = function () { importData(String(r.result || '')); };
      r.onerror = function () { setDataNote(tu('dataBad')); };
      r.readAsText(f);
    });
  }

  /* ---------------- About ----------------
     The prose lives here, not in index.html, so a language pack can translate it
     like every other piece of interface text. Chinese first, English second, on
     two lines; with a pack there is only one language on screen, and a missing
     string falls back to English rather than to the language being replaced. */
  var ABOUT_BLOCKS = [
    { key: 'aboutWhat', h: 'aboutWhatH',
      zh: '\u4e00\u5929\u4e00\u6761\u8bb2\u7a76\uff1a\u8282\u65e5\u90a3\u5929\u8bb2\u8fd9\u4e2a\u8282\u65e5\u7684\u8bb2\u7a76\uff0c\u5e73\u5e38\u65e5\u5b50\u8bb2\u4e00\u6761\u65e5\u5e38\u7684\u3002',
      en: "One custom a day \u2014 the festival's own on a festival day, an everyday convention otherwise." },
    { key: 'aboutWho', h: 'aboutWhoH',
      zh: '\u8981\u8ddf\u522b\u7684\u5730\u65b9\u6253\u4ea4\u9053\u7684\u4eba\uff1a\u51fa\u56fd\u4ea4\u6362\u6216\u5b9e\u4e60\u3001\u521a\u6765\u4e2d\u56fd\u3001\u8de8\u56fd\u5c0f\u7ec4\u5408\u4f5c\uff0c\u4e5f\u5305\u62ec\u53ea\u662f\u60f3\u77e5\u9053\u300c\u90a3\u8fb9\u5230\u5e95\u600e\u4e48\u8fc7\u65e5\u5b50\u300d\u7684\u4eba\u2014\u2014\u65c5\u884c\u8005\u3001\u51c6\u5907\u642c\u53bb\u67d0\u4e2a\u57ce\u5e02\u7684\u4eba\u3001\u5355\u7eaf\u7231\u770b\u70ed\u95f9\u7684\u4eba\u3002',
      en: "Anyone who deals with a place other than their own: exchange students, newcomers to China, cross-border teams \u2014 and equally travellers, people about to move somewhere, or anyone simply curious how another place runs its day." },
    { key: 'aboutRule', h: 'aboutRuleH',
      zh: '\u53ea\u5199\u300c\u4ec0\u4e48\u573a\u5408\u300d\uff0c\u4e0d\u5199\u300c\u54ea\u56fd\u4eba\u300d\uff1a\u56fd\u5bb6\u7528\u300c\u56fd\u4e0e\u56fd\u300d\uff0c\u5730\u533a\uff08\u5982\u4e2d\u4e1c\uff08\u6d77\u6e7e\uff09\uff09\u7528\u300c\u5730\u533a\u4e0e\u5730\u533a\u300d\u3002',
      en: 'Settings, not nationalities \u2014 countries compare with countries, regions with regions.' },
    { key: 'aboutData', h: 'aboutDataH',
      zh: '\u53ea\u6536\u5f53\u5730\u4f1a\u8fc7\u7684\u65e5\u5b50\uff0c\u4e0d\u662f\u5168\u4e16\u754c\u7684\u8282\u65e5\u8868\uff1b\u5185\u5bb9\u4eba\u5de5\u7b56\u5c55\uff1b\u519c\u5386\u4e0e\u4f0a\u65af\u5170\u5386\u65e5\u671f\u6309\u5386\u6cd5\u63a8\u7b97\uff0c\u6807\u300c\u63a8\u7b97\u300d\u3002\u5df2\u8bfb\u3001\u5730\u533a\u5305\u3001\u4ee5\u53ca\u4f60\u81ea\u5df1\u586b\u7684 API key \u90fd\u53ea\u5b58\u5728\u8fd9\u53f0\u6d4f\u89c8\u5668\u91cc\uff0c\u6ca1\u6709\u8d26\u53f7\uff0c\u6ca1\u6709\u670d\u52a1\u5668\u3002',
      en: 'Only days this place actually observes \u2014 not a list of the world\u2019s festivals. Hand-curated. Lunar and Islamic dates are calculated and marked \u201cest.\u201d. Read marks, packs and any API key you enter stay in this browser \u2014 no account, no server.' },
    { key: 'aboutRegions', h: 'aboutRegionsH',
      zh: '\u6838\u5fc3\u5730\u533a\u5df2\u5185\u7f6e\uff1b\u5176\u4f59\u5728\u9876\u90e8\u300c\u5730\u533a\u300d\u83dc\u5355\u91cc\u4e0b\u8f7d\uff0c\u88c5\u5b8c\u79bb\u7ebf\u53ef\u7528\u3002\u627e\u4e0d\u5230\u7684\u5730\u65b9\u53ef\u4ee5\u81ea\u5df1\u9020\u3002',
      en: 'Core regions are built in; the rest download from the region menu and work offline. A place that is missing can be built.' },
    { key: 'aboutTools', h: 'aboutToolsH',
      zh: '\u4e0e DeepSeek \u534f\u4f5c\u5b8c\u6210\uff1b\u6761\u76ee\u53d6\u820d\u4e0e\u63aa\u8f9e\u7531\u4eba\u51b3\u5b9a\u3002\u4f60\u81ea\u5df1\u9020\u7684\u5730\u533a\u7528\u4f60\u81ea\u5df1\u7684 API key \u8d77\u8349\uff0c\u5b58\u4e0b\u6765\u540e\u6bcf\u5f20\u5361\u7247\u90fd\u6807\u7740\u300cAI \u8349\u7a3f\u300d\u3002',
      en: 'Built with DeepSeek; curation and wording are human. A region you build is drafted with your own API key, and its cards are marked \u201cAI draft\u201d afterwards.' }
  ];

  var ABOUT_HEADS = {
    aboutWhatH: ['\u8fd9\u662f\u4ec0\u4e48', 'What this is'],
    aboutWhoH: ['\u4e3a\u8c01', 'For whom'],
    aboutRuleH: ['\u4e00\u6761\u539f\u5219', 'One principle'],
    aboutDataH: ['\u6570\u636e', 'The data'],
    aboutRegionsH: ['\u5730\u533a', 'Regions'],
    aboutToolsH: ['\u5de5\u5177', 'Tools']
  };

  /* Three cases, one rule each:
       - a language pack: one language, the pack's (English as the fallback);
       - 语音 EN / 中文: that language only;
       - 双语: both, Chinese first, English underneath in a smaller size so the
         pair reads as original-plus-translation rather than two paragraphs.
     Single-language is not forced in 双语 mode: a reader who chose 双语 asked
     for both. */
  function renderAbout() {
    var host = $('aboutBody');
    if (!host) return;
    var pack = activeLangPack();
    var title = $('aboutTitle');
    if (title) {
      title.textContent = pack ? (packStr('aboutTitle') || 'About')
        : (state.lang === 'zh' ? '\u5173\u4e8e'
          : state.lang === 'en' ? 'About' : '\u5173\u4e8e / About');
    }
    host.innerHTML = ABOUT_BLOCKS.map(function (b) {
      var head = ABOUT_HEADS[b.h];
      var heading, body;
      if (pack) {
        heading = esc(packStr(b.h) || head[1]);
        body = esc(packStr(b.key) || b.en);
      } else if (state.lang === 'both') {
        /* 双语时先出现的那个跟着地区走：中国大陆（以及自己造的中文地区）中文在前，
           其余地区英文在前。后面的那一门压在灰一档的字重里。 */
        var zhFirst = firstLang() === 'zh';
        heading = esc(zhFirst ? head[0] + ' / ' + head[1] : head[1] + ' / ' + head[0]);
        body = zhFirst
          ? esc(b.zh) + '<span class="about-en">' + esc(b.en) + '</span>'
          : esc(b.en) + '<span class="about-en">' + esc(b.zh) + '</span>';
      } else {
        var zh = state.lang === 'zh';
        heading = esc(zh ? head[0] : head[1]);
        body = esc(zh ? b.zh : b.en);
      }
      return '<h3>' + heading + '</h3><p>' + body + '</p>';
    }).join('');
  }

  /* ---------------- About modal ---------------- */

  var modal = $('aboutModal');
  var lastFocus = null;

  function openModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    var x = modal.querySelector('.modal-x');
    if (x) x.focus();
  }
  function closeModal() {
    modal.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  $('aboutBtn').addEventListener('click', function () { renderAbout(); openModal(); });
  modal.addEventListener('click', function (e) {
    if (e.target.getAttribute && e.target.getAttribute('data-close')) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ---------------- Boot ---------------- */

  state.day = today.getDate();
  buildRegions();
  loadPrefs();

  // resume where the reader left off: same region, same language
  state.lang = prefs.lang;
  state.uiLang = prefs.uiLang || '';
  if (state.uiLang && !loadLangs()[state.uiLang]) state.uiLang = '';
  if (REGIONS[prefs.region]) state.region = prefs.region;
  else prefs.region = state.region;
  state.deck = prefs.deck || '';

  // keep the language switch in sync with the restored (or default) language
  renderLangCustom();

  applyLook();
  menuify($('regionSelect'));
  menuify($('deckSelect'));
  if (prefs.autoRead && !isRead(state.day)) toggleRead(state.day);
  renderAll();
  if ($('aboutBuild')) $('aboutBuild').textContent = 'build ' + BUILD;
  renderAbout();
  if (window.console && console.log) console.log('[一日一讲究] build', BUILD);

  /* Not on the first paint, and not while the reader is still deciding what to
     look at: the interface catches up quietly a moment later. */
  setTimeout(autoFillStrings, 1800);

  /* ---------------- Home screen install (PWA) ----------------
     A service worker only exists on http(s): over file:// there is nothing to
     register, and the app works without it anyway. This buys exactly one
     thing — the installed icon opens the first screen with no network — so a
     failure here is silently ignored rather than warned about.
     ------------------------------------------------------------ */
  if (typeof navigator !== 'undefined' && navigator.serviceWorker &&
      typeof location !== 'undefined' && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('service-worker.js').catch(function () { /* fine */ });
    });
  }
})();
