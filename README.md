# 一日一讲究 / One Custom a Day

2026 AI Vibe Coding 大赛
主办单位｜香港中文大学（深圳）人文社科学院跨文化交流学科部

2026 AI Vibe Coding Competition
Presented by the Division of Intercultural Communication
School of Humanities and Social Science
The Chinese University of Hong Kong, Shenzhen

---

## 0. 一句话 / In one line

**中文：** 一本会看日子的跨文化日历——某天那里有什么节日，以及那天你大概要注意什么。

**English:** A cross-cultural calendar that reads the date: what is being celebrated there today, and what the conventions are.

一天，一条讲究：节日那天讲这个节日的讲究，平常日子讲一条日常的讲究。名字就是这件事本身，不带立场也不装深刻。
One day, one custom: on a festival day the custom belongs to that festival; on an ordinary day it is an everyday convention.

> 在线体验 / Live demo: <https://lanry702.github.io/one-custom-a-day-site/>
>
> 手机上用这个链接打开后可以直接「添加到主屏幕」；安卓也可以在这条链接的基础上打成 APK（见第 9 节）。
> Open that link on a phone and add it to the home screen; on Android it can also be packaged into an APK (see §9).
>
> 仓库 / Repos: 源码 [one-custom-a-day](https://github.com/lanry702/one-custom-a-day)（private，比赛后公开）· 发布用 [one-custom-a-day-site](https://github.com/lanry702/one-custom-a-day-site)（public，只装构建产物）

---

## 1. 为谁解决什么问题 / Target users and the problem

**中文**

- **目标用户：** ①要跟别的地方打交道的人：出国交换或实习的中大同学、刚来中国的留学生、跨国学生团队 / 社团的新成员；②**任何想拓展视野的人**——旅行者、准备搬去某个城市的人、打算去那里工作或做田野的人、以及只是好奇「那边一天怎么过」的人。不收窄到「要出国的人」，因为这个页面对看热闹的人同样成立。
- **实际问题：** 我们真的会冒犯别人，而且往往不是因为不懂「大道理」，而是因为不知道那些没人写下来的小动作：筷子怎么放、礼物能不能送伞、什么时候不能祝生日快乐、周日能不能钻墙。
  现成的跨文化指南有三个毛病：**太长**（300 页的书，出国前一晚读不完）、**太散**（搜索结果是一堆论坛帖，不知道信谁）、**太抽象**（只讲「重视集体」，不讲「所以你到底该怎么做」）。
- **为什么是日历：** 文化和节日是绑在一起的。你不需要一个文化百科，你需要知道「下周四那里过宋干节，出门会被泼水，护照要放防水袋」。日历天然提供**具体日期**和**节奏**——每天看一眼，比一次读五十条更能留住；旅行者也正好按日期决定那天去哪。

**English**

- **Target users:** ① anyone who has to deal with a place other than their own — students heading abroad, international students newly arrived in China, new members of cross-border teams; ② **anyone widening their view** — travellers, people about to move to a city, people going there to work or do fieldwork, and simply the curious. It is deliberately not limited to "people who are leaving", because the page reads just as well from the outside.
- **The problem:** We do offend people, usually not by missing the big picture but by missing the small unwritten moves.
  Existing guides are **too long**, **too scattered**, and **too abstract** — they explain "collectivism" without telling you what to do at dinner.
- **Why a calendar:** Culture and festivals are bound together. You do not need an encyclopedia; you need to know that Songkran is next Thursday and the water will reach your passport. A calendar gives **real dates** and **a rhythm** — and it is how a traveller decides what to do that day.

---

## 2. 怎么用 / How to use

**中文**

1. 打开页面，默认停在今天：左侧日历、右侧当天的卡片。
2. **顶部下拉菜单切换国家 / 地区**：7 个核心地区已内置，断网也能用。
3. **想要更多地区**：菜单最后一项「＋ 添加地区包」→ 点「下载」。每个包下载一次即存进你的浏览器，之后离线也能看，可随时移除。
4. **没有你要的地方？自己造一个**：地区弹窗最下面「自己造一个地区 →」，填地区名（中文 / 当地名）、语言（可以是任何一种，包括你自己的语言）和条数，用**你自己的 API key** 生成草稿；没有 key 就点「复制提示词」，粘进任意聊天窗口，再把返回的 JSON 粘回来。草稿要你自己过一遍、删掉不像的，保存后卡片上会一直标着「AI 草稿 · 未校订」。详见第 7 节。
5. **点日历上的任意一天**，两种卡片之一：
   - **节日当天**：这个节日本身——名称、还剩几天、会发什么事，**加上一条只属于这个节日的做法**（如中秋「月饼整盒送」、宋干节「护好手机与证件」）。节日卡上不会出现与该节日无关的规矩。
   - **平日**：一条日常规矩——**怎么做** + **为什么**。
   两种卡片都会显示地区与日期；节日日期若是推算的，会标上「推算」。
6. **日历下方「本月节日」**：本月所有节日一览，点一下直接跳过去。
7. 点「标记已读」打勾，进度条显示本月读了多少天（只存在你自己的浏览器）。「风格」里可切换为**自动已读**（默认）。
8. 右上角「中文 / EN / 双语」切换语言。**双语模式的语言顺序由地区决定**：中国大陆是中文在前，其他地区是英文在前；日本、韩国、德国、巴西、中东的节日卡还会多出一行**当地语言**（节日当地叫法 + 当天真会说的一句话 + 罗马字 + 中文对照）。页头的字标也跟随这个规则：单一语言模式只显示一种名字，双语模式按地区决定哪个在前。
9. **风格 / Style**：右上角「风格」里可以换 5 套主题（麻纸、靛蓝、茶绿、樱、夜航）和 6 个图标（日出、日子、轨迹、邮戳、月、叶）。纯 CSS 变量，选择存在你自己的浏览器里。
10. **手机上**：页头压成两行（上排选地区、下排选语言与「关于」），点任意一天会自动把卡片送到眼前；「风格」和各个弹窗在手机上从底部升起，选完不关，顺手就能接着选。iPhone / 安卓都可以「添加到主屏幕」，装完全屏、离线可用（部署在 HTTPS 上时）。

**English**

1. The page opens on today: calendar on the left, the day's card on the right.
2. **Pick a region** in the dropdown — seven core regions are bundled and work offline.
3. **Want more regions?** Choose "＋ 添加地区包 / Add region packs" at the end of the menu and hit download. Each pack is stored in your browser after one download, works offline afterwards, and can be removed at any time.
4. **Missing your place? Build it.** At the bottom of that dialog, "Make your own region →" takes a name, a language (any language, including yours) and a number of entries, and drafts a region with **your own API key**. No key? Copy the prompt into any chat window and paste the JSON back. You review the draft and delete what rings false; saved cards keep saying "AI draft · unedited". See §7.
5. **Click any day**: the real festival on that date (with a countdown) sits above the day's rule — **what to do** + **why**.
6. **"This month" list** under the calendar jumps straight to any festival.
7. **"Mark as read"** ticks the day; the bar tracks the month (your browser only).
8. **中文 / EN / 双语** in the top right. Arrow keys walk the calendar, `Home` / `End` jump, `Esc` closes dialogs.
9. **On a phone**: the header folds into two rows, tapping a day brings the card up into view, and "Style" plus every dialog rise from the bottom edge as sheets. Add it to the home screen (iPhone or Android) and it runs full screen and offline, once it is served over HTTPS.

---

## 3. 架构：核心内置 + 地区包按需下载 / Architecture: bundled core + on-demand packs

**中文**

比赛要求「提交可直接访问的链接」，但全球一百多个国家不可能都塞进首屏。所以我们分成两层：

| 层 | 内容 | 网络 | 体积 |
|---|---|---|---|
| **核心（内置）** | 7 个地区 · 217 条规矩 · 59 个节日 | 零请求即可运行 | 约 120 KB 全部文件 |
| **地区包（按需）** | 7 个包，每个 31 条规矩 + 8–9 个节日，节日全部配了专属做法 | 下载一次，之后离线 | 每个约 40–60 KB |
| **自己造的（自带 key）** | 你填的地区名 + 语言，AI 起草、你删选后保存 | 生成时要联网；存好后离线 | 存在 `localStorage` |

- 地区包就是**静态 JSON**（`packs/fr.json` 等），清单在 `packs/index.json`，并实时烘焙进 `packs-index.js` 随页面加载——所以**列表永远可见**，与网络无关；只有在真正下载某个包时才需要 http(s)。下载后写进 `localStorage`（键名 `ec.packs.v1`），页面立刻多出这个地区。
- 地区包列表里**不显示条目数量**：读者需要的是「有哪些地区可以加」，不是「这个包有几条内容」。每行只有一座地区代码牌、地区名和一个按钮——语言清单这类「参考资料」一律不放，因为没有人是在读语言志的时候决定要下载哪个地区的。
- **核心内容与 curated 地区包都不需要任何 key**（见第 7 节）。加一个新地区 = 放一个 JSON 文件 + 在清单里加一行，不需要改代码。你自己造的地区走另一条路，在同一个弹窗里另成一列。
- 断网、包列表拿不到时，弹窗会明确说明原因，已内置的 7 个地区完全不受影响。
- 双击 `index.html` 打开（`file://`）也能下载地区包：浏览器不允许 `fetch` 同目录文件，所以每个包同时有一份 `<script>` 可加载的 `packs/<id>.js` 副本，取不到 JSON 时自动改走它。校验脚本会检查两份是否同步。
- 已知限制：`file://` 下装不了「主屏 App」（service worker 需要 http(s)），「自己造地区」也要能连上服务商。部署到任意静态托管（或本地 `python -m http.server`）后这些都可正常使用。

**English**

The competition requires a directly openable link, but a hundred countries cannot all sit in the first screen. So there are two layers:

| Layer | Content | Network | Size |
|---|---|---|---|
| **Core (bundled)** | 7 regions · 217 rules · 59 festivals | runs with zero requests | ~120 KB of files |
| **Packs (on demand)** | 7 packs, 31 rules + 8 festivals each, every festival with its own practice | one download, then offline | ~40–60 KB each |
| **Yours (bring a key)** | your place, your language; AI drafts, you cut | needs network to draft; offline once saved | in `localStorage` |

- A pack is **static JSON** (`packs/fr.json`), listed in `packs/index.json` and baked into `packs-index.js` which loads with the page — so **the list is always visible**, network or not. Only the download of a pack needs http(s). It is written to `localStorage` (`ec.packs.v1`) and the region appears immediately.
- **No backend, no database, and no key needed** for the core or the curated packs (see §7). Adding a region = one JSON file plus one manifest line; no code change. A region you build yourself goes through its own path and sits in its own column of the same dialog.
- When offline, the dialog says so plainly and the seven bundled regions are unaffected.
- Packs also install when the page is opened as a `file://`: a browser blocks `fetch` of a sibling file, so every pack ships a `<script>`-loadable `packs/<id>.js` twin, used automatically when the JSON cannot be read. The validator fails if the two copies drift apart.
- Known limit: over `file://` the page cannot be installed to the home screen (service workers need http(s)), and "build your own region" still needs to reach a provider. Any static host (or `python -m http.server`) removes both limits.

---

## 4. 反刻板印象是设计的一部分 / Fighting stereotypes is part of the design

**中文**

这是本项目最容易被做坏的地方，所以我们把它写进了结构里，而不是写进免责声明里：

1. **描述场合，不描述国籍。** 每条卡片都标出适用范围——家宴、商务会议、斋月白天、正式茶事。标题是「在寿司店」「在 pub 点单」，不是「日本人如何如何」。
2. **每条都必须给机制性解释**：谐音、法律、宗教、历史。给不出机制的条目一律不收——因为说不出原因的「禁忌」，本质上就是刻板印象。
3. **卡片底部固定一句**：「同一个国家里，差异往往比国与国之间更大。」——只陈述事实，不替读者做判断，也不用祈使句。
4. **回避把政治争议当文化知识。** 涉及族群、宗教、地区政治的条目，只写「不要主动提起」，不写「他们怎么想」。
5. **明确写出安全边界**：泰国条目里皇室话题是「有法律后果」，不是「不礼貌」——把风险说准，比说得委婉有用。

**English**

This is the easiest thing to get wrong here, so it lives in the structure rather than a disclaimer:

1. **We describe situations, not nationalities.** Every card names its setting — family dinner, business meeting, Ramadan daylight, formal tea. The heading is "at a sushi counter", not "how Japanese people are".
2. **Every entry must carry a mechanism**: a homophone, a law, a religious rule, a piece of history. Entries we cannot explain are cut — a taboo without a reason is just a stereotype.
3. **A fixed line at the bottom of every card**: "Variation inside a country is often larger than variation between countries." — a fact, not an instruction.
4. **Political disputes are not presented as cultural knowledge.** Where ethnicity, religion or regional politics are involved, the card says "do not raise it", not "here is what they think".
5. **Risks are stated accurately.** The monarchy card for Thailand says "legal consequences", not "impolite" — precision beats euphemism.

---

## 5. 技术实现与 AI 工具 / How it was built

**中文**

- **纯静态：** `index.html` + `styles.css` + `data.js` + `events.js` + `app.js` + `packs/*.json`。没有框架、没有构建步骤、没有 CDN。
- **AI 工具：** DeepSeek —— 开发全程在 **DeepSeek Harness**（agent 环境）里完成；最初的构想与需求是在自己写的 **chat 插件**里聊出来的，同一家模型。两者都不进产物：打开网页时不加载任何模型。
- **人工参与：**
  - 决定「内置核心 + 按需下载地区包」这个架构，而不是把全部内容塞进首屏；
  - 砍掉过「AI 实时生成文化禁忌」，后来又按用户要求**加回来，但只作为自带 key 的草稿模式**（标注 + 人工删选 + 不生成节日日期）——两次判断都写在第 7 节与协作日志里；
  - 逐条审校 217 条核心条目与 **217 条地区包条目**（7 个包 × 31 条）的措辞，把所有「某国人就是这样」改写成「在这些场合，当地人通常这样做」；
  - 设计「场合 / 怎么做 / 为什么 / 免责」的四段式卡片结构；
  - 名字改了三轮：丢掉「文化扫雷」（把当地人变成地雷）→ 丢掉「他乡日历」（「他乡」把读者放到外人位置上）→ 最终定在「一日一讲究」，因为它同时说清了节奏（一日一条）和内容（讲究）；
  - 用户测试与反馈整理。

**English**

- **Pure static:** no framework, no build step, no CDN.
- **AI tool:** DeepSeek — the build ran inside **DeepSeek Harness** (an agent environment); the first idea and the requirements were talked through in a **chat plugin I wrote myself**, same model. Neither ships with the product: opening the page loads no model.
- **Human work:** the two-layer architecture decision; first cutting runtime AI generation, then reinstating it only as an opt-in bring-your-own-key draft mode (§7); reviewing every entry's wording; designing the four-part card (setting / what to do / why / caveat); renaming the product; user testing.

---

## 6. 真实用户反馈与相应改进 / Real user feedback and improvements

> 方式：把链接（`https://lanry702.github.io/`）发给对方，不解释任何东西，让他自己点 5–10 分钟；我在旁边只记录**他在哪里停、说了什么**。
> 6 位测试者均为本人同学或家人，**均已征得本人同意匿名引用**；下列记录为匿名转述，身份已做模糊处理，不含真名。
> How: the link was sent with no explanation, they used it for 5–10 minutes on their own, and only hesitations and remarks were recorded. Six testers, all friends or family, **each of whom agreed to be quoted anonymously**; what follows are anonymised paraphrases with identifying details blurred, and no real names appear.

### 1. 一位历史系的同学 / A history student

- **反馈 / Feedback：** 「挺有意思的。」他随后在「自己造一个地区」里输入了**重庆**，生成的内容相当地方化，不是套话。
- **我的判断 / My read：** 造地区原本是为国家、语区设计的，没想到它能接住**城市**这种颗粒度。这说明「地区」这个词的边界应该放宽，而不是写死成国家列表。
- **改进 / Improvement：** 保留这一用法，并把输入框标签从「地区名」的暗示扩展到「地区名（中文）」+ 当地名，不限制输入国家。另写进 README §2 当作一种正常用法。

### 2. 一位物理系的同学 / A physics student

- **反馈 / Feedback：** 「切换语言和地区的时候有点卡。」同时他发现了**德国地区没有圣诞节**；其他人没有报告卡顿。
- **我的判断 / My read：** 两件事分开看。卡顿只有他一人遇到，我按同一设备宽度复测了切换路径（语言切换有 120ms 交叉淡出，地区切换会重建 30 个日期格），在我这里耗时都在 16ms 级，怀疑是他那台机器的浏览器扩展或省电模式，**记录为待复现，不假装已修**。圣诞节是**真的数据空缺**——不是少了一条讲究，是当天根本没进数据。
- **改进 / Improvement：** 补了德国、西班牙、巴西、日本的 12-25，以及地区包里的西班牙与肯尼亚；每条都配了只属于该节日的一条做法和当地语言那一层（构建 d19）。

### 3. 一位经济系的同学 / An economics student

- **反馈 / Feedback：** 「欸怎么英国没有感恩节？」
- **我的判断 / My read：** 这不是 bug——感恩节是北美的事，英国本来没有。但**读者的预期**是真实的：一个日历很容易被当成「全世界的节日表」。问题在界面上没有说清「只收当地会过的日子」。
- **改进 / Improvement：** 在「关于 → 数据」里补了一句边界说明；不往英国塞感恩节。

### 4. 一位印尼同学 / An Indonesian student

- **反馈 / Feedback：** 「语言太 formal 了」；另外觉得有些表述像是在说「中国的 custom 如何如何」。
- **我的判断 / My read：** 两条都成立。第一条是我的提示词问题：只写了「保持平静语气」，模型在印尼语里直接写成公文腔（`diharapkan`、`hendaknya`）。第二条是这套内容最容易失手的地方——一旦写成「中国（人）怎样」，读者就被推到了「外人」的位置上。
- **改进 / Improvement：** ①语言包与内容翻译的提示词加了**语域规则**，并按语言点名要躲开的公文腔（印尼语/德语/法语/西班牙语/日语/韩语/泰语）；②把 26 条命令式标题（「别用食指指人」）改成陈述句（「指人用整只手」），让卡片描述场合而不是给出训诫。已装好的旧语言包不会自动更新，需重新生成一次——这一点在 §7 里写明了。

### 5. 同一场一起看的另一位同学 / Another student in the same session

- **反馈 / Feedback：** 两人一起看时说：「有意思，但**中国的这些点，显得跟自己很没礼貌似的**。」具体争到的一条是「坐车要把后排留给老人家」。
- **我的判断 / My read：** 这是最严重的一类反馈：内容没错，**写法让读者觉得自己在被纠正**。原因在「为什么」那一栏——原文写「比让副驾更得体」，等于告诉读者「你以前的做法不得体」。
- **改进 / Improvement：** 重写该条：「右后座靠路边、下车最安全，是乘车礼仪里的『上座』；副驾通常是同行者或帮忙付车费的人坐的。」英文那条原本只有一个残句 `Easiest to get in and out of.`，也补成完整两句。这类「为什么像在说教」的条目，从此按「场合为什么存在」写，不按「你该怎么做」写。

### 6. 家里一位非技术用户的长辈 / An older relative, not a technical user

- **反馈 / Feedback：** 觉得双语很好、也有意思；但教他怎么填 API key、怎么「造一个地区」之后，**就没有下文了**。
- **我的判断 / My read：** 不是他不想用，是**这一步的门槛已经超过「试一试」的耐心**。自带 key 是给愿意折腾的人的，不该是使用这个产品的前提。
- **改进 / Improvement：** 内置地区不需要任何 key（7 个核心地区 + 7 个可下载包），DIY 只是可选加法；「造地区」里同时给了**不填 key** 的路径（复制提示词 → 粘回 JSON），并在 §7 把「DIY 需要一把 key」写成明确的已知限制，不粉饰。

**这一轮下来改了什么 / What changed because of this round：** 5 个国家补上圣诞节（d19）、内容与翻译的语域规则（d21 / d23）、26 条标题去命令化（d21）、乘车那条重写（d21）、造地区可以只造节日（d20）；两件**没有**改的也写在这里：切换卡顿未复现（§7）、不往英国加感恩节。

---

## 7. 已知限制与下一步 / Known limits and next steps

**中文**

- 核心 7 个地区各 **31 条**日常规矩，**7 个地区包也是各 31 条**（共 217 + 217 条），因此**任何一个地区、任何一个月都不会重复**（抽取用种子化洗牌，前 31 天互不相同）。早期版本里地区包只有 9 条、一个月内会循环，那是因为内容还没写完，不是设计。
- **核心 59 个节日、包内 58 个节日，全部配了专属做法**（117 个节日的做法都写完了；校验脚本会检查，缺一条就报错）。
- 节日与做法是**按日期显式对应**的（`event-tips.js`），不是按主题猜测匹配；校验会拒绝任何对不上节日的孤立日期键。
- **切换语言/地区在一次测试里被说「有点卡」，我复现不出来**：同一路径在本机（390px 视口，headless Chrome）测得单次重建 16ms 级；语言切换另有 120ms 的交叉淡出，是有意的过渡而不是卡顿。只有一位测试者报告，怀疑与他的浏览器扩展或省电模式有关。**没有改，写在这里而不是假装修好了。**
- **「自己造一个地区」需要一把 API key**（或手动走「复制提示词 → 粘回 JSON」）。这是有意的：内置的 14 个地区不需要任何网络与账号，DIY 只是加法。但一位非技术测试者（家父）在这一步停下了——这一步的门槛确实高于「试一试」。
- **语言包的语域改动只对新生成的包生效**：已安装的包是按旧提示词生成的，要换成新语域需要同名重新生成一次（同名会覆盖）。界面里没有「重写已装语言包」，因为那等于在没有明确动作的情况下花掉用户的额度。
- **默认只放 7 个地区，是一次有意的取舍**：默认集合按「谁会打开这个页面」来定（中大学生最可能查的是中国大陆、日本、韩国、德国、英国、巴西、中东），而不是按国家大小或已有内容多少。已经写好的 31 条印度内容完整保留在 `packs/in.json` 里，点一下就能装——**内容没删，只是移出了首屏**。
- 卡片上不显示「第 N 条」，因为那是把内容库存量写在用户面前——读者需要的是这条规矩，不是我们的条目数。
- 目前已收录 7 个地区包（法国、西班牙、泰国、印度、冰岛、格鲁吉亚、肯尼亚）。冷门国家与「小语种」地区会继续按包补充，架构已就位。
- 节日日期分两种精度，并且在界面上分开显示：**固定公历日期**（如 10 月 1 日国庆、12 月 25 日圣诞）带 `md` 字段，任何年份都能正确匹配；**推算日期**（农历、伊斯兰历、浮动节期、季节）只写 2026 的具体日期，并在卡片和「本月节日」列表里标一个小小的「推算 / est.」标记。也就是说：不确定性只出现在那一条上，不是全站免责。数据层还有一条校验：`md` 必须与 `date` 的月日一致，防止把浮动节日误设成每年重复。
- 无后端、无账号，已读状态与已下载的地区包存在 `localStorage`，换设备或清缓存会丢。
- **运行时 AI 是「自带 key」的可选模式，不是默认路径。** 地区弹窗底下「自己造一个地区」里，可以填任意地区名和语言（包括一种新语言），用你自己的 key 起草一个地区包。key 只写进本机 `localStorage`，请求从页面直连服务商，中间没有任何服务器（也没有服务器）。三条硬约束：
  1. **模型写的东西只能是草稿**：先在弹窗里逐条看、删掉不像的，才能保存；保存之后每张卡片上都带着「AI 草稿 · 未校订」，删不掉。curated 的 7 个地区与人工校订过的包从不与草稿混排。
  2. **草稿不生成节日日期**。日期错一天，整本日历就没法信了；节日只人工维护。
  3. 提示词里写死了和 217 条同一套规则：只写场合不写国籍、每条必须给适用场景、不许编统计与历史、不许教训人、拿不准就选最不起眼的说法。
- 没有 key 也能走完整个流程：同一套提示词可以复制出来，粘进任意聊天窗口，再把返回的 JSON 粘回来。这条路不需要网络、不需要 key，`file://` 双击打开时也照样能用。
- 这个功能的已知缺口：草稿只能**整条删**，还不能逐条改字。
- **界面语言包（另一件事，不是地区）**：语言开关右侧的「＋」可以安装一种界面语言，用同一个 key。两件事分得很清：
  - **安装只翻系统词条**（按钮、标签、月份/日期格式、产品名），几分钟、几次请求；产品名会单独强制翻一次，没有中文、也不保留英文名。
  - **内容按地区手动翻**：卡片上出现「这个地区的内容还没翻译」时，按一次按钮翻这个地区的条目与节日。全站几十次请求不该由一个按钮悄悄触发。
- 为什么不做「一键全网抓内容」：文化禁忌恰恰是模型最容易**流畅地编造**的知识，而观众一旦被一条假规矩坑过，剩下的 217 条也不信了。所以宁可慢一步：人定稿。

**English**

- Seven rules per bundled region, nine per pack. A full month without repeats needs ≥31 per region — that is the clear next step.
- Seven packs so far (France, Spain, Thailand, India, Iceland, Georgia, Kenya). Smaller countries and minority-language regions keep arriving as packs; the architecture is ready — and if one is missing, the reader can build it themselves.
- Fixed-date festivals work in any year; lunar and Islamic dates are calculated and marked "approx.".
- No backend, no accounts: read marks and downloaded packs live in `localStorage`.
- **Runtime AI is an opt-in "bring your own key" mode, never the default path.** Under "Make your own region" you can name any place and any language (including a new one) and have a region drafted with your own key. The key is written to this browser's `localStorage` only, and the request goes from the page straight to the provider — there is no server in between, because there is no server. Three hard rules:
  1. **What a model writes is only ever a draft**: you go through it, delete what rings false, and only then save. Saved cards keep the line "AI draft · unedited" — it cannot be turned off. Drafts never mix with the seven curated regions or the reviewed packs.
  2. **A draft carries no festival dates.** One wrong date and the whole calendar stops being worth trusting; festivals stay hand-maintained.
  3. The prompt hard-codes the same rules the 217 entries were written under: situations not nationalities, a setting for every entry, no invented statistics or history, no scolding, and the unremarkable answer when unsure.
- No key at all is a supported path: copy the prompt, paste it into any chat window, paste the JSON back. No network, no key, and it still works when the page is opened as a `file://`.
- Known gaps in this feature: a draft can only be deleted entry by entry — no inline editing yet.
- **Interface language packs are a separate thing** (not a region): the "＋" next to the language switch installs one, with the same key. The split is deliberate:
  - **Installing translates the system strings only** — buttons, labels, date formats, the product name. A few requests, a few minutes. The product name is forced with its own request: never Chinese, never left in English.
  - **Content is translated per region, by hand**: when a card says "this region has not been translated yet", one press translates that region's entries and festivals. Dozens of requests should not be fired by a single button behind the reader's back.
- Why not "just scrape the web": cultural taboos are exactly what a model invents fluently, and one false rule costs the reader the other 217. Slower on purpose: a human signs off.

**Roadmap：** ①地区包扩到 20 个以上（覆盖更多小国与小语种）；②把地区包做成可分享的链接（含你自己造的）；③草稿逐条编辑，而不是只能删；④语言包的界面词条允许逐条改字。

---

## 8. 隐私与合规 / Privacy and compliance

**中文**

- 不收集任何个人信息，无账号、无 cookie、无统计脚本。
- 写入浏览器的只有三样：`ec.read.v1`（本月已读哪几天）、`ec.packs.v1`（你下载的地区包，含你自己造的）、`ec.api.v1`（**只有在你填了 key 时才有**）。
- 默认情况下，唯一的网络请求是下载地区包（`packs/*.json`），不携带任何用户数据。
- 如果你填了自己的 API key：它明文存在本机 `localStorage` 里，点「清除 key」即刻删除；此时多出来的网络请求只发往**你自己选定的服务商**，不经过任何第三方，也不经过我们（没有服务器）。公用电脑请勿填写。
- 全部测试数据为虚构示例；用户反馈在征得同意后记录，不公开真实身份。
- 无第三方素材：图标为系统 Emoji，配色与版式自行设计，未使用任何品牌标识。
- 统一署名出现在：作品首页页脚、「关于 / About」弹窗、本 README 开头。

**English**

- No personal data, no accounts, no cookies, no analytics.
- Three things are stored locally: `ec.read.v1` (which days you read), `ec.packs.v1` (downloaded packs, including ones you built), and `ec.api.v1` (**only if you entered a key**).
- By default the only network request is fetching a pack; it carries no user data.
- If you enter your own API key, it is stored in plain text in this browser's `localStorage` and removed the moment you press "Clear key". The extra request goes to **the provider you chose** and nowhere else — not to us, because there is no us (no server). Not on a shared machine.
- All test data is fictional; feedback is recorded with consent and without identities.
- No third-party assets: system emoji, original colours and layout, no brand marks.
- The official attribution appears in the site footer, the About dialog, and at the top of this README.

---

## 9. 本地运行与部署 / Run locally and deploy

**中文**

- **只想看核心部分：** 双击 `index.html` 即可（`data.js` 与 `events.js` 用 `<script>` 引入，`file://` 下也能跑）。
- **要测地区包下载：** 需要一个本地服务器，例如在本目录运行 `python -m http.server 8000`，然后打开 `http://localhost:8000`。
- **要发给别人体验：** `node tools/make-dist.mjs` 会生成 `dist/`：`dist/site/` 是可托管的一整份站点，`dist/一日一讲究.html` 是**单文件版**（样式与脚本全部内联，双击就开，适合直接发微信），`dist/HOW-TO-SHARE.md` 是给对方的说明。单文件版做不到的两件事，页面会明说：下载地区包（`file://` 会被拦）与装到主屏。
- **调试时用带版本号的那份：** 同一个命令还会在项目根目录写出 `一日一讲究-<build>.html`（构建产物，已 gitignore）。浏览器对 `file://` 的缓存很顽固，普通刷新可能还在跑旧代码；换一个没被访问过的文件名，就不可能出现这种错配。查当前版本：打开「关于」，最下方显示 `build <编号>`。
- **要一个「应用」而不是网页（Windows）：** 先 `node tools/make-dist.mjs`，再 `powershell -ExecutionPolicy Bypass -File tools\make-windows-app.ps1`，会在 `dist/app/` 生成 `一日一讲究.lnk`：快捷方式用 Chrome / Edge 的 app 模式打开单文件版，于是有了自己的图标、独立窗口、没有地址栏，不联网、不安装、不需要任何账号。拖到桌面或固定到开始菜单即可。
- **部署（任选其一，都是为了拿到那个可直接访问的链接）：**
  - **Cloudflare Pages（推荐：代码可以一直 private）：** 连本仓库，构建命令留空，输出目录 `/`。免费版就支持从 private 仓库构建，因此「源码不公开 + 有 https 链接」这条最省事。
  - **GitHub Pages：** 免费账号只能从 **public** 仓库发布；private 仓库的 Pages 属于 Pro / Team 付费功能。要公开时 Settings → Danger Zone → Make public，再 Settings → Pages → main / (root)。
  - **两个仓库（本项目的实际做法）：** 源码仓库 `one-custom-a-day` 保持 private；把 `dist/site/` 单独推到一个 public 仓库 `one-custom-a-day-site`，在那个仓库开 Pages（Settings → Pages → main / (root)），得到 <https://lanry702.github.io/one-custom-a-day-site/>。公开的只是这份静态输出，源码不外露。重新发布：`node tools/make-dist.mjs` → 进 `dist/site` → `git add -A && git commit -m build && git push`。
  - **安卓外壳去地址栏需要第三个仓库：** Digital Asset Links 只在**域名根**校验（`https://<host>/.well-known/assetlinks.json`），子目录里的不算。所以另建了用户站点仓库 `lanry702.github.io`（只放 `.well-known/assetlinks.json` 与一个跳转页）。装好的 App 重新校验一次后，顶部那条网址就消失了。
  - **Netlify Drop：** 打开 app.netlify.com/drop，把 `dist/site/`（或 `dist/一日一讲究-site.zip`）拖进去，不用注册。**但没登录的站点会自动过期**，自己试没问题，当比赛提交链接必须先用免费账号「Claim site」认领——免费额度足够，不需要 Pro。
- **自查：**
  - `node tools/validate-data.mjs` — 数据字段、地区包 JSON、清单一致性、DOM id、署名是否在位。
  - `node tools/smoke-test.mjs` — 用最小 DOM 桩跑一遍：渲染、无重复抽取、节日命中、断网提示、下载/卸载地区包、**没有 key 时不发请求、有 key 时分批起草、删条目、保存后带草稿标记、粘贴路径、两种厂商标头**。
  - `node tools/shot.mjs index.html tmp/m390.png 390 844` — 手机尺寸截图。注意 Chrome 的 headless 窗口有最小宽度（约 500px）：`--window-size=390` 得到的其实是 511px 再裁切，看起来像「右侧被切」的 bug。这个脚本走 DevTools 协议覆盖设备尺寸，390 就真的是 390；加 `--full` 出整页，加 `--eval=…` 或 `--evalFile=脚本.js` 可以先点开弹窗再截。

**English**

- **Core only:** double-click `index.html`.
- **To test pack downloads:** serve the folder, e.g. `python -m http.server 8000`, then open `http://localhost:8000`.
- **Deploy:** Cloudflare Pages (works from a private repo on the free plan — the easiest way to keep the source private and still get an https link) / GitHub Pages (public repos only on a free account; private-repo Pages needs Pro) / a second public repo holding nothing but `dist/site/` / Netlify Drop (a drop with no account expires — claim it before submitting the link).
- **Want an app, not a web page (Windows):** `powershell -ExecutionPolicy Bypass -File tools\make-windows-app.ps1` writes `dist/app/一日一讲究.lnk`. It opens the single-file build in Chrome's (or Edge's) app mode: own icon, own window, no address bar, no network, no install, no account.
- **Self-check:** `node tools/validate-data.mjs` (data, pack JSON, manifest, DOM ids, attribution) and `node tools/smoke-test.mjs` (render, no-repeat rotation, event hit, offline message, pack install/remove, and the build-a-region flow: no request without a key, batched drafting, deleting an entry, the draft flag surviving the save, the paste path, both provider wire shapes). `node tools/shot.mjs index.html tmp/m390.png 390 844` takes phone-size screenshots over the DevTools protocol — headless Chrome refuses to go below ~500px wide, so `--window-size` alone renders a cropped desktop page and every phone bug then looks like a clipping bug.

---

## 10. 文件说明 / Files

| 文件 / File | 作用 / Purpose |
|---|---|
| `index.html` | 页面结构、页脚与 About 中的统一署名 / structure and required attribution |
| `styles.css` | 手写样式，深色模式与移动端 / hand-written CSS, dark mode, mobile |
| `data.js` | 7 个核心地区 · 217 条双语规矩 / 7 bundled regions · 217 bilingual rules |
| `events.js` | 59 个带日期的节日 / 59 dated festivals |
| `event-tips.js` | 每个节日一条专属做法（按日期索引）/ one festival-specific practice per date |
| `local-lines.js` | 40 条当地语言：语言名、节日当地叫法、当天真会说的一句话（含罗马字与中文对照）|
| `app.js` | 日历、洗牌抽取、节日命中、地区包、自带 key 的草稿生成、已读进度、语言切换 |
| `marks.js` | 6 个图标的手绘 SVG（与应用、预览页共用同一份）/ the six drawn marks, shared with the preview sheet |
| `packs/index.json` | 地区包清单（唯一真源）/ pack manifest (single source of truth) |
| `packs-index.js` | 由上一行生成、随页面加载的清单副本，保证列表离线可见 / generated copy so the list renders offline |
| `packs/*.json` | 7 个可下载地区包，各 31 条 + 8–9 个节日（含做法）/ seven downloadable packs, 31 rules and 8–9 festivals each |
| `packs/*.js` | 同一份数据的 `<script>` 副本，供 `file://` 下下载用（生成物）/ the same data as a script, so packs also install from `file://` |
| `manifest.webmanifest` | 装到主屏用的清单（名称、图标、独立窗口）/ home-screen manifest |
| `service-worker.js` | 只缓存核心文件，让装好的图标断网也能打开首页 / caches the core so the installed icon opens offline |
| `icon-*.png` | 主屏图标，由 `tools/make-icons.py` 从页头那个「日出」标记生成 / icons generated from the same sunrise mark |
| `tools/make-dist.mjs` | 打分享包：`dist/site/`（可托管）、`dist/一日一讲究.html`（单文件），并在根目录写出带 build 号的副本 |
| `docs/ai-collaboration-log.md` | AI 协作日志（≥3 轮迭代）/ the AI collaboration log |
| `tools/validate-data.mjs` | 数据自查 / data validation (dev only) |
| `tools/smoke-test.mjs` | 行为冒烟测试 / behavioural smoke test (dev only) |
| `tools/shot.mjs` | 真机尺寸截图：用 DevTools 协议覆盖设备宽度（390 就是 390，不再是浏览器窗口的最小宽度）/ real phone-size screenshots over the DevTools protocol (dev only) |
| `tools/icons-preview.html` | 图标与主题的检查页 / icon and theme review sheet (dev only) |
