window.ARCH = {
 "meta": {
  "project": "rushiera-public",
  "title": "Rushiera",
  "sub": "18 个项目 · 5 层 · 按工程域划分",
  "ver": "v1",
  "updated": "2027-01-03",
  "roleLabels": true,
  "fit": "width"
 },
 "grid": {
  "cols": 5,
  "cw": 262,
  "gap": 26,
  "pad": 26,
  "cwMax": 340
 },
 "public": true,
 "legend": false,
 "contract": {
  "views": [
   "map",
   "timeline"
  ]
 },
 "views": [
  {
   "id": "map",
   "name": "项目星图",
   "desc": "按工程层划分，颜色是主理角色",
   "pages": [
    {
     "id": "layers",
     "name": "层 × 项目",
     "type": "diagram",
     "bands": [
      {
       "label": "运行地基 · 宿主与知识网络"
      },
      {
       "label": "Agent 与逆向"
      },
      {
       "label": "游戏与运行时改造"
      },
      {
       "label": "工具与数据"
      }
     ],
     "nodes": [
      {
       "id": "p-Akasha",
       "label": "Akasha",
       "sub": "知识数据库 + CCBP 维护工作台",
       "kind": "core",
       "status": "done",
       "col": 0,
       "row": 0,
       "tags": [
        "Majordomo",
        "Akasha"
       ],
       "note": "v1.94 · 待办 2",
       "evidence": "Project/Akasha/project.md"
      },
      {
       "id": "p-FileSync",
       "label": "FileSync",
       "sub": "跨设备文件同步（手机 → PC 单向自动投递）",
       "kind": "core",
       "status": "done",
       "col": 1,
       "row": 0,
       "tags": [
        "Majordomo"
       ],
       "note": "v0.3 · 待办 9",
       "evidence": "Project/FileSync/project.md"
      },
      {
       "id": "p-Mau",
       "label": "Mau",
       "sub": "唯一正用仓库——Go CAT5 主仓（Mau-Go + CatHome5 共仓；202…",
       "kind": "core",
       "status": "done",
       "col": 2,
       "row": 0,
       "tags": [
        "Coder",
        "Mau",
        "Go",
        "Git"
       ],
       "note": "0.36.9（`version.txt` 单点；运行区 0.36.9 已部署（2026-12-27 15:35 · incr · 工具包进运行模式（模式级 toolPack + 配置页「工具包」列 + 会话页小窗 工具包）+ 注入报告重排两区（运行模式内 / 运行模式外 · 全部视图与只看回复视图同结构）· 16:04 incr 修挂载回执带 level（注入报告档位按宿主实际档位落）· 18:24 incr GoCat 十件（go-info/list/read/find-ref/patch/check + go-test race + go.cc 门禁）· 00:15 incr A466 / A473-A474 · 00:33 incr A421 删 ww-events（WwCat 三件）），见 `CHANGELOG.md` 首行） · 待办 35",
       "evidence": "Project/Mau/project.md"
      },
      {
       "id": "p-并发协议",
       "label": "并发协议",
       "sub": "跨项目并发调度 + 项目档案索引平台（工具层）",
       "kind": "core",
       "status": "done",
       "col": 3,
       "row": 0,
       "tags": [
        "Majordomo",
        "CSharp",
        "CatHome"
       ],
       "note": "v0.380 · 待办 50",
       "evidence": "Project/并发协议/project.md"
      },
      {
       "id": "p-ACS",
       "label": "ACS",
       "sub": "应用控制面标准 + 实现包 + 实测语料（Node / C# 双栈）",
       "kind": "sup",
       "status": "done",
       "col": 0,
       "row": 1,
       "tags": [
        "Coder",
        "ACS",
        "Node",
        "CSharp"
       ],
       "note": "v0.93.0 · 待办 9",
       "evidence": "Project/ACS/project.md"
      },
      {
       "id": "p-CGSE_CORE",
       "label": "CGSE_CORE",
       "sub": "外部开源项目协作开发（Java 17 + Gradle 8.8 · MPL-2.0）",
       "kind": "sup",
       "status": "done",
       "col": 1,
       "row": 1,
       "tags": [
        "Coder",
        "CGSE_CORE"
       ],
       "note": "v0.43 · 待办 5",
       "evidence": "Project/CGSE_CORE/project.md"
      },
      {
       "id": "p-ECC",
       "label": "ECC",
       "sub": "可移植的 Agent 工作流层（reusable workflow layer）+ 二…",
       "kind": "sup",
       "status": "done",
       "col": 2,
       "row": 1,
       "tags": [
        "Majordomo",
        "ECC；工具面 = `…",
        "file-*",
        "powershell`…"
       ],
       "note": "v0.35 · 待办 0",
       "evidence": "Project/ECC/project.md"
      },
      {
       "id": "p-REA",
       "label": "REA",
       "sub": "逆向工程 MCP server + CLI（TypeScript / Node 24）",
       "kind": "sup",
       "status": "done",
       "col": 3,
       "row": 1,
       "tags": [
        "Coder",
        "Node",
        "Git"
       ],
       "note": "v0.78（2026-12-04 工作区体量治理：删重复引擎副本 / 安装包 zip / 一次性 WPR 轨迹 / IL2CPP 取样，回收 3.04 GB）· 上游基线 `c8d5413d0` · 待办 16",
       "evidence": "Project/REA/project.md"
      },
      {
       "id": "p-ClashVerge",
       "label": "ClashVerge",
       "sub": "本机 Clash Verge Rev 的接管与二次开发——把安装产物与用户数据全部收进…",
       "kind": "tgt",
       "status": "done",
       "col": 0,
       "row": 2,
       "tags": [],
       "note": "v2.14（v2.14：megaup 通道复跑——`Noita.v2026.11.04.rar` 1,427,383,794 B（1.33 GB）24 段直连 8.9 MB/s · 3m11s 下完 · SHA256 `14765589…7A08` · 零规则改动。动线 = `browser-headful open` → 人工过 CF → CDP 读 `a[href*=megadl.boats]` 完整 href（token ~500 字符；截到 80 字符 → HTTP 500 / `error code: 1101` 假错）→ `CatTemp/megaup-dl-one.mjs <url> <name> <size>`；落 `tools/Downloads/`）。v2.13（v2.13：旁路放行 greasyfork.org——新增显式站族 `bypass-greasyfork`（`DOMAIN-SUFFIX,greasyfork.org` → 三毛机场）；直连 000 / 21.29 s 被墙，经节点 200 / 0.99 s / 25,132 B 完整。取证：裸 curl 直连 000/21.29 s（TLS 前挂起）· 经 7897 落 Match→DIRECT 快失败 000/0.31 s · 事件面 chrome.exe 26 条全落 Match→DIRECT（down 全 0）· apply-rule 临时接管后（Chrome UA）200/1.00 s/25,132 B（title「Rushiera」）· 默认 curl UA → CF managed challenge 403/5,017 B「Just a moment...」（UA 层 WAF，换 Chrome UA 即 200）。接管面 = greasyfork.org 整后缀（主站 + api.greasyfork.org + update.greasyfork.org）；不接管 fonts.googleapis.com / googletagmanager.com / media.ethicalads.io / challenges.cloudflare.com。生效链：`out-route.mjs --bypass`（规则 57 条含模板 1）→ `switch-mode bypass` 热重载 523 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 59 PASS / FAIL 0 / 不可判 11 / 未覆盖 0（bypass-greasyfork#0 PASS）· `diag-bypass` 盘面 68 == 运行面 68。39 条不变）。v2.12（v2.12：旁路放行 chatgpt.com——新增显式站族 `bypass-chatgpt`（`DOMAIN-SUFFIX,chatgpt.com` + `DOMAIN-SUFFIX,chat.openai.com` → 三毛机场）；直连 000 / 21.07 s 被墙，经节点 200 / 2.37 s / 924,708 B 完整。取证：裸 curl 直连 000/21.07 s（TLS 前挂起）· 经 7897 落 Match→DIRECT 快失败 000/0.10 s · 事件面 chatgpt.com 646 次 zero_down=643 / ab.chatgpt.com 357 次 / chat.openai.com 450 次全落 DIRECT · ChatGPT.exe 直连 1323 条零下行 97% · apply-rule 临时接管后 200/3.74 s/925,344 B（title ChatGPT）· chat.openai.com 308/1.14 s。接管面 = chatgpt.com 整后缀（含 ab.chatgpt.com）+ chat.openai.com 整后缀；不接管 openai.com 主域（直连 13/13 100% down 10 MB）/ cdn.openai.com（直连 5/0 20.7 MB）/ auth.openai.com（直连 403 链路通）/ persistent.oaistatic.com（直连 404 正常语义）/ challenges.cloudflare.com。生效链：`out-route.mjs --bypass`（规则 56 条含模板 1）→ `switch-mode bypass` 热重载 668 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 62 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（bypass-chatgpt#0/#1 PASS）· `diag-bypass` 盘面 67 == 运行面 67。39 条不变）。v2.11（v2.11：旁路放行 priceai.cc——新增显式站族 `bypass-priceai`（`DOMAIN-SUFFIX,priceai.cc` → 三毛机场）；直连 000 / 21.27 s 被墙，经节点 200 / 2.34 s / 222,265 B 完整。取证：裸 curl 直连 000/21.27 s（TLS 前挂起）· 经 7897 落 Match→DIRECT 快失败 000/0.08 s · 事件面 chrome.exe 20+ 条全落 DIRECT · apply-rule 临时接管后 200/2.34 s/222,265 B（title「Gmail 批发价格对比… | PriceAI」· 925 条报价 · 593 有货）。接管面 = priceai.cc 整后缀（Next.js 静态资源同域 /_next/…；www 覆盖）；不接管 priceai.dev（页脚自述直连可用）/ umami.dimthink.com / googletagmanager.com / 外链商家。生效链：`out-route.mjs --bypass`（规则 54 条含模板 1）→ `switch-mode bypass` 热重载 776 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 60 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（bypass-priceai#0 PASS）· `diag-bypass` 盘面 65 == 运行面 65。39 条不变）。v2.10（v2.10：旁路放行 vk.ru/koikatsu_art——新增显式站族 `bypass-vk`（`DOMAIN-SUFFIX,vk.ru` + `vk.com` + `userapi.com` → 三毛机场）；直连不是不通而是被 VK WAF challenge 拦下（302 → /challenge.html · `X-Challenge: required` · hitw429=1），经节点 200 / 534,688 B（HTML 含 `screenName=koikatsu_art` · `entityId=187301108`）。接管面三条：vk.ru 整后缀（含 `st.vk.ru` / `login.vk.ru`，静态直连 20 s 超时只拿 162,991 / 227,549 B → 节点 1.93 s）· vk.com 整后缀（同 challenge 302 · 经节点 200 / 1,297,918 B）· userapi.com 整后缀（图片 CDN `sun9-*`，799 条 URL：sun9-53 461,483 B 直连 25 s+ 只 212,429 B → 节点 2.63 s；sun9-56 7,948 B 直连 7.26 s vs 1.30 s）。生效链：`out-route.mjs --bypass`（规则 53 条含模板 1 / 删除 66）→ `switch-mode bypass` 热重载 589 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 59 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（bypass-vk#0/#1/#2 全 PASS → 三毛机场[法国 IPv6]）· `diag-bypass` 盘面 64 == 运行面 64。39 条不变）。v2.09（v2.09：itch.io 临时验证（未持久化）——`ikejime1.itch.io/cut-section-viewer` 直连 000 / 21.27 s 被墙 → `apply-rule` 临时 `DOMAIN-SUFFIX,itch.io,三毛机场` 200 / 0.94 s / 30,595 B（链 `三毛机场[法国 IPv6]`）；`static.itch.io` 同条覆盖（200 / 1.24 s）；`html.itch.zone` / `img.itch.zone` 直连可用不接管；收工 `switch-mode bypass` 还原（盘面 61 == 运行面 61）；新增 todo #71（是否持久化待拍板）；补提 12-05 `bypass-gigafile` 未提交条目；39 条）。v2.08（v2.08：GitHub 私有仓转正式：建 `Rushiera/ClashVerge`（私有 · `main`）· 推 34 提交 / 1,338 文件 / 50.72 MB（HEAD `2779581`）· `.git` 落工程根 · 兜底仓 purge 留底）。v2.07（v2.07：旁路放行 gigafile.nu——新增显式站族 `bypass-gigafile`（`DOMAIN-SUFFIX,gigafile.nu` → 三毛机场）；直连不是被墙而是服务端 per-connection 限速（直连 68–144 KB/s vs 节点 16 并发 13.4 MB/s）。🔴 取证口径坑：`-x 7897` 在目标未接管时仍落 `MATCH,DIRECT`——「经代理测速」实为直连腿数据（`dbg-host` 的 `last_chain` 实证），先 `apply-rule` 临时接管再测。两文件 `chara.rar` 12,857,254,125 B + `mod.rar` 3,389,364,702 B（16.25 GB）经 16 并发多段下载 26 分钟下完（稳态 13.4 MB/s），落 `tools/Downloads/`，大小与源 Content-Length 逐字节一致。脚手架 `CatTemp/gigafile-dl.mjs`（32/16 段 + 段文件续传 + 60 s idle 重试 + 合并校验）；一处自己的 bug：写流背压缺 `drain` 恢复 → 首跑 0.01 MB/s，补后即 13.4。段文件 16 GB 待清 → todo #70。38 条）。v2.06（v2.06：大文件下载通道实测——megaup 过 CF 后的 `megadl.boats` token 直链优于 gofile。gofile 直连每连接 ~60 KB/s + 并发 >10 即 429（9 连接长跑 480 KB/s，70 GB ≈ 40 h）、走节点 ~1.1 MB/s 且耗 70 GB 流量；megaup 页面 → 点两次按钮 → headful 过 Cloudflare → `megadl.boats?download_token=` 直链免 CF，24 段并发实跑 10–19 MB/s。四卷 70,209,905,670 B 逐字节校验一致、全程直连 1h47m 完成；段文件续传扛住 2 次 ECONNRESET；长跑 40 min 后单连接降到 ~6 MB/s、换文件新建连接池即恢复。落点 = `L3/ClashVerge/G` §七 + `CatTemp/megaup-dl.mjs`；遗留 = token 时效未测 / 每文件需 headful 过一次 CF（todo #69）。37 条）。v2.05（v2.05：旁路放行 pcgamestorrents.com——新增显式站族 `bypass-pcgamestorrents`（`DOMAIN-SUFFIX,pcgamestorrents.com` → 三毛机场）。取证：文章页直连 curl (28) 20 s 超时（TLS 前挂起零下行）；同刻经 7897 200 / 138,081 B 完整（CF 前沿 ...-SIN）；事件面 23:54 chrome.exe 17 条全落 Match→DIRECT、down 全 0。🔴 下载链两跳不同源：页面唯一入口 `magnet.urlbluemedia.shop` 链接生成器（5 s 倒计时 + Adblock 检测 + JS 解混淆），该域直连 200 可通 → 不接管；解出拼接算法后取到真种子 `btih bc242dbc…4e71`（Warhammer 40000 Dawn of War IV-RUNE · 65.39 GB），HTTP tracker scrape 做种 449 / 下载中 254（opentrackr）· 336/143（renfei）→ 种源充足。边界：BT 走 UDP/TCP 裸连、旁听档不接管客户端流量。落点 = 旁路表单条目（onedrive 之后、steam 边界之前）。生效链：`out-route.mjs --bypass`（49 条含模板 1 / 删除 66）→ `switch-mode bypass` 热重载 550 ms（pid 不变）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 55 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（`bypass-pcgamestorrents#0` PASS → 三毛机场[新加坡2]）· 盘面 60 == 运行面 60。36 条不变）。v2.04（v2.04：`gofile-出网` 成员收敛为单成员——三成员两坏（`DIRECT` 超时零字节 / `2x专线-新加坡-1` TLS 握手失败），只剩 `三毛机场` 200 / 1,137 ms；`probe-exit --list` → 当前 三毛机场 · 候选 1；真链路 `KkFetch.exe gofile` 同一链接 23.6 s / 100 条 link=yes（改前 45 s 超时、body 空）。档位四项 / 内核未动。36 条不变）。v2.03（v2.03：旁路放行 OneDrive 分享域——新增显式站族 `bypass-onedrive-share`（`DOMAIN-SUFFIX,onedrive.live.com` → 三毛机场），放行完成；目标分享本身失效。取证：直连 000/21.31 s/0 B（TLS 前挂起）；解析对照 = DNS 污染实证（系统 108.160.165.11 Dropbox 网段 vs 内核 13.107.137.11 微软真 IP），内核解析正确但 IP 层同样连不出去 → 必须接管。事件面：22:54–22:55 chrome.exe 22 条 onedrive.live.com:443 全落 Match→DIRECT、down 全 0。🔴 判据口径坑：curl 默认 UA 被微软边缘 WAF 拦（403/871 B「The request is blocked.」+ X-MSEdge-Ref），换 Chrome UA 后同链路 302 / 分享路径 200/143,938 B。落点 = `netlog/out-route-bypass.table.mjs` 单条目（discord 之后、steam 边界之前）。生效链：`out-route.mjs --bypass`（48 条含模板 1 / 删除 66）→ `switch-mode bypass` 热重载 531 ms（pid 不变）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 54 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（`bypass-onedrive-share#0` PASS → 三毛机场[加拿大]）· 盘面 59 == 运行面 59 · 真链路 200/4.86 s/143,938 B、链 `加拿大 > 三毛机场`。🔴 未达成用户目标的部分：分享返回 \"This link has been removed\"，四出口（加拿大/日本cdn2/美国洛杉矶-1/香港原生IP-1）字节完全一致 143,938 B → 内容与出口 IP 无关 = 分享失效，非网络问题，需分享者重新生成。不接管面：`1drv.ms` 直连 4/4 可用、`res.cdn.office.net` 直连 400/1.34 s（正常语义）、`*.files.1drv.com` 无证据。36 条不变。v2.02（v2.02：旁路放行 discord 族——新增显式站族 `bypass-discord`（`discord.gg` / `discord.com` / `discordapp.com` / `discordapp.net` 四后缀 → 三毛机场）。取证：三域直连齐刷 `000 / 21.07–21.29 s`（TLS 前挂起零下行 = 被墙），经 7897 同形态（落 Match,DIRECT 的直连腿复制失败）；事件面 16:44 chrome.exe 17 条 discord.gg:443 全落 DIRECT、down 全 0。生效链 = `switch-mode bypass` 热重载 418 ms（pid 不变，未重启应用）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 53 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（新增 4 条全 PASS → 三毛机场[加拿大]）· `diag-bypass` 盘面 58 == 运行面 58（订阅命中 0 · 旁路基类 4/4）· 真链路 discord.gg 301 → discord.com 200 / 2.47 s / 160,949 B · 浏览器 msedge 打开正常（6.4 s / 中文首页 / conn 记 cdn.discordapp.com down=11.9 MB）。边界：语音 RTC 走 UDP 裸 IP，旁路档不接管。36 条不变。v2.01（v2.01：宿主热重载通道落地——改规则不再重启应用。`src-tauri/src/utils/server.rs` 内嵌 HTTP 加两条 warp 路由：`GET /commands/reload`（→ `CoreManager::update_config_checked()`：读盘 profile → `enhance` 合成 → 校验 → 写合成面 → `PUT /configs` 热替换，失败才降级重启内核）与 `GET /commands/switch-rule-set?set=main|bypass`（→ `cmd::switch_rule_set`，与界面按钮同源）。一次全量重编（3m49s，target 曾被清空）+ 部署（build-steps 部署段 EBUSY → 手工 `file-move` 现役 + `file-copy` 新产物 + 启动器拉起）。新增 `netlog/reload.mjs`（读 `data/singleton-instance.json` 的 port/token；退出码 0 成功 / 2 参数错 / 3 旧 exe 回退 / 4 宿主拒绝 / 5 未就绪）；`switch-mode.mjs` 改为「先热重载、旧 exe 或宿主没起才回退重启」。实测 2026-11-30：`reload` 133–136 ms · `switch-rule-set` 242–316 ms · `clash-verge` pid 30528 两次重载不变 · 7897 不中断 · `diag-bypass` 盘面 54 == 运行面 54 · `set=bogus` → 500「未知规则集」。未验 → todo #68。v2.00（v2.00：旁路放行 fandom 族——新增 `bypass-fandom`（`DOMAIN-SUFFIX,fandom.com` → 三毛机场）。取证：`noita` / `www` / `bangumi` 三子域直连齐刷 `000 / 21.27–21.32 s`（TLS 前挂起 = 被墙非慢），静态资源 CDN `static.wikia.nocookie.net` 直连 `404 / 2.16 s` 可用 → 不接管。落点 = 旁路表单条目（显式站族区，pximg 之后 / steam 边界之前）· 生成 43 条 · `switch-mode` OA 超时未重试（实况三件齐：盘面 54 == 运行面 54 · `bypass-events` 15:53:55 · 订阅命中 0）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 48 PASS / FAIL 0 / 不可判 8 / 未覆盖 0（`bypass-fandom#0` PASS → 三毛机场[加拿大]）· 事件面命中实证 `noita.fandom.com:443 | 三毛机场[加拿大] | DomainSuffix(fandom.com)`。🔴 未验证项（站点侧策略，不是链路问题）：fandom 前置 Cloudflare managed challenge——经节点 `403 / 5,374 B`（body 含 `cType:'managed'`），港×2 / 日×2 / 美×1 五个节点同一挑战页、带真实 Chrome UA 也 403 → 机房 IP 一律触发人机校验；换节点 / 建专用 fallback 组无效，故不建组；真人浏览器通常自动通过，需用户侧刷新确认。35 条不变）。v1.99（v1.99：Steam 登录修复——根因是 `steamcommunity.com` 直连被墙且未在接管名单（不是商店那条链）：直连 `000 / 0.43 s`、经 7897 同样 `000`（快失败），客户端 01:32:00–01:32:15 连发 11 条全落 DIRECT；临时接管后 `200 / 2.01 s / 45,092 B`。落点 = `bypass-steam-store` 的 entries 由 2 条扩 4 条（+`DOMAIN-SUFFIX,steamcommunity.com` + `DOMAIN,login.steampowered.com`，login 补入只为消除与 store 的出口不一致），下载面零改动。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 48 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（#2/#3 PASS → `steam-出网[香港原生IP-1|勿跑大流量]`）· 盘面 53 == 运行面 53 · 真链路 200 / 0.49 s / 45,216 B（修复前 000）· 现场 `steamwebhelper` 22/29 条走 steam-出网。未验证：端到端登录需真人操作，国区账号首登可能触发异地验证码。35 条不变）。v1.98（v1.98：旁路模式放行 Steam 商店，只放行商店不放行下载——`bypass-steam-store`（`DOMAIN,store.steampowered.com` + `DOMAIN-SUFFIX,steamstatic.com` → 专用组 `steam-出网`）· `bypass-steam-download-direct`（`client-update.*` + `video.*` 先命中挡回 DIRECT，机制兑现「不放行下载」）· 组 `steam-出网`（fallback · hidden · 健康检查 `robots.txt` 303 B 而非 1 MB 首页 · 成员 香港原生IP-1 → 日本cdn2 → 日本cdn1 → 香港原生IP-2 → DIRECT）· 判据：`diff-providers` SET_DIFF_OK · `assert-routes` 46 PASS / FAIL 0 / 不可判 7 / 未覆盖 0 · 盘面 51 == 运行面 51 · 真链路 `conn` 记 `香港原生IP-1|勿跑大流量 > steam-出网`、`client-update` 记 `DIRECT` · 浏览器首页 1.85 s / 详情页 2.49 s（直连 8.36 s、复测 60 s 超时；经入站直连腿两次 TLS 握手失败）· 地区随出口 = 香港区 HK$ · 🔴 顺带修掉订阅漂移破口：`日本-3` 等 6 项已从订阅下架而 groups 模板仍引用 → 生成器 `ERR 组员非法` 拒绝落盘；清理后重启不炸（新增 todo #67，35 条））。v1.97（v1.97：外部抓包工具登记：Fiddler Everywhere 8.4.0 + `fiddlercli` 就绪——`doctor` → `verdict=ready`（9/9）· `status` → `user_signed_in=true / proxy_enabled=false`；`L3/ClashVerge/G` 新增 §六（坐标 / 三条命令 / 与系统代理的交互四步 / 存量场景 #25 · #43 · #50 · #65）+ `readme.md` §一/§二 各一行 + `A` 域 §四 假信号一行（系统代理被改成非 7897 = 外部工具占用）；根证书未装（用户根 5 条基线无 Fiddler 项，装/删纪律 → `ccbp:L3/CLI-bridging/Cli-fiddler/readme.md` §4.8）；零配置 / 零规则 / 零内核改动，档位四项与 phase8 内核未动）。v1.96（v1.96：pixiv 站族 `bypass-pixiv-img` 落地——`DOMAIN,i.pximg.net` + `DOMAIN-SUFFIX,s.pximg.net` → 三毛机场。两层根因：`i.pximg.net`（图片域）落 `MATCH,DIRECT` 且 `route_hint` 永久 need-more(link-only)（直连 000/21.3 s）；`s.pximg.net`（Next.js 静态 chunk 域）直连「100% 成功」但带宽劣化——1.6 MB 主包 34.65 s vs 节点 3.49 s（9.9 倍），并发进一步劣化 → 首屏卡死。旁路表新增条目（why 带三段实测）· `switch-mode` 一次（OA 超时未重试，实况三件齐：合成面 17:28:52 · 盘面 45==运行面 45 · `bypass-events` 17:28:57）· `diff-providers` SET_DIFF_OK · `assert-routes` 40 PASS / FAIL 0 / 未覆盖 0 · 真链路 HTML 2.50 s / ajax 1.62 s / 主 JS 3.74 s。新增 #66（直连「成功但带宽劣化」无自动判据），34 条）。v1.95（v1.95：#65 归档未核销——8 轮 UAC/对照定性为「间歇性 ClientHello→ServerHello 失败」。DOUT/DIN 改写逐字节保真、socks-only 去包改写 down=1.3MB、规则/节点/C#数据面/改写字节/半截CH/InLoop/handle 七项全排除；失败轮 up=299（仅 ClientHello）vs 成功轮 up=483（含 GET，down=1.3MB HTTP 200），同配置 5 败 2 成 = 间歇性。重开条件 = 失败时刻开 log-level=debug 抓 mihomo dial 错误。临时 IPCIDR 规则每轮还原 grep=0 · 盘面 43==43 · phase8/档位四项未动 · #58 消费点不受诊断开关影响。33 条不变）。v1.94（v1.94：Phase 5（#58）核销——三要素消费点实测全过（明文 echo 口径）。主理在场点 UAC 跑 `windivert-phase5-consumer.ps1/.vbs`：判据1 白名单 curl 经 NAT 出口=节点 `136.110.82.38`（`OUT` 8 行 · ledger `up=82 down=587`）✅ · 判据2 非白名单=本机 `119.97.38.172` ✅ · 判据3 停 NAT 回直连 ✅；`all_pass=true`（`logs/phase5-consumer-20261118-213301.json`）。临时 `IP-CIDR,104.16.184.241/32,三毛机场` 自加自还原，grep=0 · 盘面 43==运行面 43 · phase8 内核/档位四项未动。甲方案（临时 IP-CIDR 口径）/ 乙方案子假设（数据面代码 bug）两条判否入 `F-推理现场`。独立遗留 #65：HTTPS(443) 真实包改写路径仍不通（差异收敛到 WinDivert OutLoop/InLoop + accept 回注，故障点未取证），#58 核销后单列。核销 #58 + 新增 #65，33 条不变）。v1.93（v1.93：#51 受控上线 + #50/#43/#49 取证 + Phase 5 四要素代码层落地。① #51 内容级证据已按受控轮上线（reclassify apply → gen-rules → switch-mode → diff-providers SET_DIFF_OK，合成面 19:00:48 / 盘面==运行面43 / bypass-events 19:00:49）；上线后 `proxy-only × direct = 3` 属滞回过渡态（3 域直连独立成功仅 2 次 <3 门槛，第 3 次成功后自动归 0），归 #24 观察、不核销。② #50/#43 新基线三面取证本轮不复现（git 直连 exit 0、入站 http/socks 200、直连腿 000/15s = 站点侧不可达），保留不核销；#49 link-only 已增至 25 条，判据缺口属拍板。③ Phase 5（#58）`nat-cs` 四要素代码层落地：`--images`/`--white-file`/`--ledger`，cs-check 0/0/0 + cs-build exit 0；三条消费点实测需 UAC，留人工。档位四项 / phase8 内核 / PATH-REGEX RE2 未动，33 条不变）。v1.92（v1.92：Phase 3 第四项（配额/限速）收口——计量/配额落地 + 主动整形转触发式。新增 `netlog/quota.mjs`（只读 netlog.db，按 process/rule/host 聚合 conn 连接级 up+down + `--limit` 三态 OK/WARN/OVER，零换核）；读码判层：计量面内核 `tunnel/statistic.Manager` 已有，主动限速内核无出站 per-process/rule 整形（config.yaml 的 bandwidth 全是入站协议/传输层）→ 按 design §四转触发式。三态实测 eCloud.exe 0.7998 OK / 0.93 WARN / 1.0048 OVER。Phase 3 四项全收口，33 条不变）。v1.91（v1.91：#42 核销——`netlog-both` 单份 121,368 B 超 96 KB → 按排序索引奇偶拆成 `both-a` / `both-b`（886 + 885 域名，均 <64 KB，并集 == 原全集、交集 0、两份都 DIRECT）；`gen-rules.mjs` / `out-route.table.mjs` 的 `netlog-classify` RULE-SET 行 / `routes-assert.json` 同步；旧 `both.yaml` 软删进回收站。`switch-mode.mjs bypass` 两次 OA 超时未重试，判据走实况三件（合成面 18:11:31 · 盘面 43 == 运行面 43 · `bypass-events` 18:11:35）；`gen-rules` 退出码 0 · `diff-providers` SET_DIFF_OK（7 组）· `assert-routes` 38 PASS / FAIL 0 / 未覆盖 0；档位四项 / phase8 内核 / PATH-REGEX RE2 / groups 哨兵未动。核销 #42，34 → 33 条）。v1.90（v1.90：Phase 3 第三项 ECH 兜底组——新增 `ECH` 规则类型（内核 `v1.19.34-phase8` 两侧同版 · 一次 UAC 换核 · 接管面 42 → 43 · 零行为改变）；取证 913,031 行 `conn` 里 `ech=1` 仅 9 行（4 域全 DIRECT 成功、零节点证据）→ 主理选 D=新规则类型 + 甲=零行为改变；`rules/common/ech.go` 新建（payload 只接受 `true`，`false` 构造期拒绝——bool 零值无法区分未嗅探与无 ECH，放行会命中全机）+ `rule.go`/`base.go`/`parser.go`/`version.go` 改；测试 2 件 5 函数全绿、补丁集 22 → 25 文件全 `already`；换核先服务侧（UAC 一次）→ app 侧同版（SHA256 `5800EF47…`）；首例 `ECH,true,DIRECT`（甲方案，规则排显式站族/自动集之后）；判据 `diff-providers` SET_DIFF_OK · `assert-routes` 38 PASS / FAIL 0 / 未覆盖 0 · 盘面 43 == 运行面 43 · `switch-mode` OA 超时未重试读实况三件；三态实测 `probe-ech` → `conn` `rule=Ech` · `chains=DIRECT` · `ech=1`（与旧 Match/DIRECT 行为等价）；档位四项 / PATH-REGEX RE2 未动。v1.89：Phase 3 第二项 ALPN 分流模板落地——`alpnTemplates` 一条声明 → 组 `alpn-h3-出网`（fallback · hidden · 成员 日本-3）+ 规则 `AND,((ALPN,h3),(DOMAIN-SUFFIX,example.com))`（渲染在 prepend 最前）；生成器写第三处哨兵段（groups 模板），`switch-mode` 一键 = 生成 + 重启应用；判据全绿：`diff-providers` SET_DIFF_OK · `assert-routes` 37 PASS / FAIL 0 / 未覆盖 0 · 盘面 42 == 运行面 42 · 幂等实证（第二次全「无变化」）；h3 命中实证：`probe-quic -host example.com` → `conn` `alpn=h3 src=quic` · `chains=日本-3 > alpn-h3-出网` · 面板值 == CLI 值；🔴 顺带修掉一条顺序缺陷——gen-rules 后 dmm.com 进 `netlog-proxy-only`（100 → 114 域名）→ 自动集排在显式站族之前会吞掉它（`assert-routes` FAIL 1）→ rules 重排为「模板 → 哨兵 → 显式站族 → 自动集 → IP 段 → MATCH」，现场 `DMMGamePlayer.exe` 回 dmm-出网；`assert-routes` 逻辑行定位改「expr 内全部 (Type,value) 对」（两条 ALPN 行不再撞车）；`probe-quic` 加 `-host` / `-port`；未换核（phase7 原样）· PATH-REGEX 保持 RE2 · 档位四项未动。v1.88：#64 上游化评估完成（结论 = 参与待发起）+ Phase 3 首项「连接详情面板」落地——`netlog/panel.mjs` 只读 `conn`，127.0.0.1:8768 表格显示协议画像三列 `alpn` / `path` / `tls_fp` + 点击看全字段；`/api/connections` 与 `--cli` 共用 `queryRows()`（面板值 == 命令行值）；验收 = TLS `alpn=h2 · ja3:d67b0948…309f` + 明文 `path=/panel-acceptance`，截图 OCR 与 CLI 逐字节一致；上游检索：两库 ALPN / path / JA3 提案 title 全 0、上游代码无对应字段与规则 → 「参与」需主理拍板与 GitHub 凭据；顺带 `probe-self --hold N`（明文快速响应用 curl --limit-rate 拖住，已写进头注释）。v1.87：协议层 Phase 2 第四类收口——PATH-REGEX 已换核 `v1.19.34-phase7`（服务侧 + `app` 侧同版）· 规则落盘 41 == 41 · 三态实测全过（明文同 path 命中 PathRegex 走三毛机场 / 明文换 path 落 DIRECT / 同域同 path 的 HTTPS 不命中 = 作用域自证）· `diff-providers` SET_DIFF_OK · `assert-routes` 37 PASS / FAIL 0 / 未覆盖 0。v1.86：协议层 Phase 2 第四类 PATH-REGEX 接入（代码层收口 · 换核待 UAC）——内核 `v1.19.34-phase7` 产物就绪（84,207,104 B · 02:33:31），`rules/common/pathregex.go` 新建（单条 RE2 正则 · 512 字符上限按 rune 计 · 空串 / 超长 / 编译失败构造期报错 · 大小写敏感 · payload 不拆逗号）+ `constant/rule.go` / `rules/common/base.go` / `rules/parser.go` / `constant/version.go` 四改；测试 2 件 7 函数全绿（长度三态 511/512/513 + 中文按 rune + `a{1,` 是字面量不算错）；配置级消费点三条（AND 包裹成功 / 裸行 `{1,3}` 成功 / 565 字符 exit 1 且消息准确）；有界性数值证明：`conn.path` max=12 · p99=12 · >512 行 0（5 / 907,526 行有值，全为验证域）；补丁集 19 → 22 文件 全 `already`；🔴 服务侧换核未完成（`elevate-swap-kernel.ps1` 四次停在 `elevating (one UAC prompt)...`，`probe-kernel` 仍 phase6），规则有意不落盘（phase6 验证态不认 PATH-REGEX，落了会被 `[Validate]` 拒载并回落最小配置）；盘面 / 运行面仍 40 条，用户网络零变化。v1.85：协议层 Phase 2 第三类——FINGERPRINT 规则接入：内核 v1.19.34-phase6（`rules/common/fingerprint.go` 新建 + `constant/rule.go` / `rules/common/base.go` / `rules/parser.go` / 版本串；口径收窄——payload 每个值必须匹配 `ja3:[0-9a-f]{32}`（先小写归一），ja4 / 裸 hex / 缺前缀一律构造期报错）；首例 `AND,((FINGERPRINT,ja3:d67b0948…),(DOMAIN-SUFFIX,tls.peet.ws)) → 三毛机场`（接管面 39 → 40）两态实测：Node 客户端（`probe-self --host tls.peet.ws`）→ 规则 `AND` · 链 `日本-3 > 三毛机场`；curl（另一套 TLS 栈 `ja3:fae0e5d9…`）→ `Match` · `DIRECT`，`conn.tls_fp` 两值并存 → 证明「嗅探对两条都进入、指纹不同才分腿」；`assert-routes` 38 PASS / 未覆盖 0、`diff-providers` SET_DIFF_OK、补丁集 16 → 19 文件；换核顺序定死 先服务侧、后 app 侧（两侧同版才不被 `[Validate]` 拒载）。v1.84：协议层 Phase 2 第二类——SNIFF-SOURCE 规则接入：内核 v1.19.34-phase5（`rules/common/sniffsource.go` 新建 + `rule.go` / `base.go` / `parser.go` / `version.go`；枚举封闭——payload 只接受 tls/http/quic，写错构造期报错）；首例 `AND,((SNIFF-SOURCE,tls),(DOMAIN-SUFFIX,example.org)) → 三毛机场`（接管面 38 → 39）两态实测：TLS（`probe-alpn --alpn http/1.1`）→ `三毛机场[日本-3]`，明文 HTTP → `Match,DIRECT`；`assert-routes` 38 PASS / 未覆盖 0、`diff-providers` SET_DIFF_OK、补丁集 11 → 16 文件（测试文件也进补丁集）+ `force-domain` 加 `+.example.org`；顺带修 `assert-routes` 逻辑行派生的假绿（所有 AND 行共用 `Alpn` 锚点）。v1.83：协议层 Phase 2 首例——ALPN 规则接入：内核 v1.19.34-phase4（`rules/common/alpn.go` 新建 + `rule.go` / `parser.go` / `base.go` / `version.go`，单测 6 函数 + 8 子例全绿）；首例 `AND,((ALPN,h2),(DOMAIN-SUFFIX,example.com)) → 三毛机场`（接管面 37 → 38）两态实测：`--alpn h2` 命中 → `三毛机场[日本-3]`，`--alpn http/1.1` 落 `MATCH,DIRECT`；`assert-routes` 38 PASS / 未覆盖 0、`diff-providers` SET_DIFF_OK、补丁集 7 → 11 文件 + 改名 `kernel-patches` + `mode=create`。🔴 新判据：验证态内核必须与运行态同版——`app\\verge-mihomo.exe` 停在 phase0 而服务副本是 phase4 时，`[Validate]` 报 `unsupported rule type: ALPN` → 回落最小配置（`proxies_count` 58 → 7）。v1.82：协议层 Phase 1 收口——QUIC-ALPN（h3）落库 + 触发条件实测（SOCKS5 UDP 关联 · 域名封装）+ ECH 样本补齐；内核 v1.19.34-phase3（84,179,968 B · 补丁集 7 文件）；`probe-schema` 出现 `alpn=h3 src=quic` 与 `ech=1`；顺带修一处既有测试断言（`errNotTLS` → `ErrNoSNI`）与一个运行态缺口（`GET /configs` 的 sniffing 不等于嗅探运行态 · `PATCH /configs {\"sniffing\":true}` 恢复）。v1.81：TLS 画像回归解除——phase2 诊断内核（`TCPSniff` 两处早退 + `NewDispatcher` 一行，均 `[Sniffer]` 前缀）上线：`sniffers=3` 证明 TLS/HTTP/QUIC 三段全部解析成功 · `forceDomain=1` 是 4 条 `force-domain` 合并成单个 domain-set matcher（`parseDomain` 实现，不是配置丢失）· 大量 `shouldOverride=false` 是「非 force-domain 域名不嗅探」的设计行为；实测 `www.cloudflare.com` / `tls-ech.dev` 画像全字段（`alpn=h2 · src=tls · fp=ja3:d67b0948… · ver=1.3`）与 HTTP `path=/foo` 正常，`probe-schema` alpn 11→19 · tls_fp 9→17 · tls_version 9→17 · sni 9→17 → v1.80 的「TLS 画像回归」判据作废（观测对象不在 force-domain 内 + `/connections` 快照读取与连接存活期错位）；#63 核销、补丁集同步到诊断版（`44F8D427…`）· v1.80：补丁重放三件建成 + mihomo 升级 v1.19.34（TLS 画像回归待修）——重放三件连跑两次全 `already`（幂等实证）；上游 v1.19.32→v1.19.34 未碰 6 个改动文件（冲突面 0）；重放 6 文件全 `applied`；产物 84,172,800 B；`GET /version` = `v1.19.34-phase1`；🔴 TLS 画像回归（`sniffHost` 空、HTTP path 正常），fix1 已排除「数据不完整」→ 交接 §三-1。v1.79：协议层 Phase 1 取数面全通——内核 `v1.19.32-phase1`（JA3 / TLS 版本 / SNI / ECH / ALPN 落库，`conn` 28 列）；ALPN 两条样本（`h2` / `http/1.1`）、`ech=1`、JA3 与 `tls.peet.ws` 第三方逐字节一致、`sni` 两态；curl 8.10.1 无 HTTP2 → 新增 `netlog/probe-alpn.mjs` 真实客户端；ECH 用 Go `crypto/tls` 真实客户端（`netlog/probe-ech/main.go`）。v1.78：SCSP 游戏 API 域名族显式直连（`bypass-scsp-localhost-api` · 接管面 36 → 37）。v1.77：协议层 Phase 0——`sniffer` 从「域名提取器」扩成「协议画像」（ALPN / 明文 method+path / ECH / 预留指纹），代码 6 文件已编译，产物自报 `v1.19.32-phase0`；部署被服务模式挡住 → 管理员停服务替换 `cores\\*` 四份副本生效（判据 1/2/3 全过）。v1.76：FANZA 族并入 `dmm-出网`（旁路表 2 → 4 条后缀，`assert-routes` 37 PASS / FAIL 0）。v1.75：`dmm-出网` 组 + `DOMAIN-SUFFIX,dmm.com` 接管。v1.74：工程迁入 `tools/work/ClashVerge`。v1.73：`unity-出网`。v1.72：`gofile-出网` `interval` 120。v1.71：`raw` 口径纠错 + 30.72 GB 可重建产物清理。v1.70：`short` 门禁两护栏。v1.69：`+.gofile.io` 国内 DoH）\n历史来源：本仓 34 提交（2026-11-09 兜底仓 `localgit:ClashVerge` 建 → 2026-12-16 转正式；留底 `localgit:_purged/ClashVerge-20261216-034932`）· 只记资产根与改造副本的改动；`netlog/` 已于 v1.77 纳入白名单跟踪；`data/` 有意排除——含订阅 URL 与节点凭据（私密数据禁地），代价是改 Merge 模板 / `force-domain` 不留痕 → 改 `data/` 必须同轮写 CHANGELOG；`tools/work/ClashVerge/mihomo/` 已跟踪）\n仓库入口：上游源码 `https://github.com/clash-verge-rev/clash-verge-rev`（Tauri v2 + Rust + React/TS）——本地克隆 `raw\\clash-verge-rev`（HEAD = tag v2.5.8 = origin/main）；工程根即仓 · 自持正式仓 `https://github.com/Rushiera/ClashVerge.git`（私有 · `main` · 2026-12-16 起）；资产根 = `workspace:tools/work/ClashVerge/`（`D:\\Mau\\WorkSpace\\tools\\work\\ClashVerge\\`）。\n主人格：Coder（无 Job——Rust + TS 栈；Node Job 按需，无 Rust Job）\n建立：2026-10-30 · 待办 41",
       "evidence": "Project/ClashVerge/project.md"
      },
      {
       "id": "p-CloudDrive2",
       "label": "CloudDrive2",
       "sub": "第三方安卓 APK —— 二次开发（备份可靠性：后台自动备份 + 同步 bug）",
       "kind": "tgt",
       "status": "done",
       "col": 1,
       "row": 2,
       "tags": [
        "Coder"
       ],
       "note": "v0.12 · 待办 8",
       "evidence": "Project/CloudDrive2/project.md"
      },
      {
       "id": "p-Cosmoteer",
       "label": "Cosmoteer",
       "sub": "参考实现研究 + 自研 Godot 工程（OurCosmteer）",
       "kind": "tgt",
       "status": "done",
       "col": 2,
       "row": 2,
       "tags": [
        "Coder",
        "Godot",
        "CSharp",
        "Node",
        "Git"
       ],
       "note": "v0.69 · 待办 17",
       "evidence": "Project/Cosmoteer/project.md"
      },
      {
       "id": "p-LosslessScaling",
       "label": "LosslessScaling",
       "sub": "商业软件二次开发（.NET 9 WPF 托管宿主 + 原生渲染核心）",
       "kind": "tgt",
       "status": "done",
       "col": 3,
       "row": 2,
       "tags": [
        "Coder",
        "CSharp",
        "LosslessSca…",
        "Mau"
       ],
       "note": "v1.4 · 待办 14",
       "evidence": "Project/LosslessScaling/project.md"
      },
      {
       "id": "p-sc2api-listen",
       "label": "sc2api-listen",
       "sub": "星际争霸 II 进程内接口（Win64 DLL 注入 + C++ / Python 冒…",
       "kind": "tgt",
       "status": "done",
       "col": 4,
       "row": 2,
       "tags": [
        "Coder",
        "sc2api-list…",
        "Git"
       ],
       "note": "v0.25 · 待办 34",
       "evidence": "Project/sc2api-listen/project.md"
      },
      {
       "id": "p-ApiSiteAnalyzer",
       "label": "ApiSiteAnalyzer",
       "sub": "API 站用量分析器 + 本机 work 壳（C# / .NET 8 · 三层程序集 …",
       "kind": "cli",
       "status": "done",
       "col": 0,
       "row": 3,
       "tags": [
        "Coder",
        "ApiSiteAnal…",
        "CSharp",
        "Html"
       ],
       "note": "分析器 v0.26.4 · 壳源码 0.46.0 · 待办 5",
       "evidence": "Project/ApiSiteAnalyzer/project.md"
      },
      {
       "id": "p-ComfyDock",
       "label": "ComfyDock",
       "sub": "ComfyUI 本地",
       "kind": "cli",
       "status": "done",
       "col": 1,
       "row": 3,
       "tags": [
        "Coder",
        "CSharp"
       ],
       "note": "v0.51 · 待办 66",
       "evidence": "Project/ComfyDock/project.md"
      },
      {
       "id": "p-KkFetch",
       "label": "KkFetch",
       "sub": "外部站点资源链接采集器（C# / .NET 8 工具链 · 三层程序集 + 进程内热重…",
       "kind": "cli",
       "status": "done",
       "col": 2,
       "row": 3,
       "tags": [
        "Coder",
        "CSharp",
        "KkFetch"
       ],
       "note": "v0.44.28 · 待办 11",
       "evidence": "Project/KkFetch/project.md"
      },
      {
       "id": "p-MOSSCatalog",
       "label": "MOSSCatalog",
       "sub": "图库索引与检索服务（C# / .NET 10 + TypeScript 前端）",
       "kind": "cli",
       "status": "done",
       "col": 3,
       "row": 3,
       "tags": [
        "Coder",
        "CSharp",
        "Html"
       ],
       "note": "v0.5 · 待办 4",
       "evidence": "Project/MOSSCatalog/project.md"
      },
      {
       "id": "p-SC2Replay",
       "label": "SC2Replay",
       "sub": "星际争霸 II 回放分析工具（C# / .NET 8 · 单文件 exe + 自包含 …",
       "kind": "cli",
       "status": "done",
       "col": 4,
       "row": 3,
       "tags": [
        "Coder",
        "CSharp",
        "WinForms",
        "Html"
       ],
       "note": "v0.8 · 待办 28",
       "evidence": "Project/SC2Replay/project.md"
      }
     ],
     "edges": []
    }
   ]
  },
  {
   "id": "timeline",
   "name": "起点时间线",
   "desc": "每个项目什么时候开的，不是什么时候完的",
   "pages": [
    {
     "id": "start",
     "name": "立项时间线",
     "type": "timeline",
     "lanes": [
      {
       "id": "host",
       "name": "运行地基",
       "color": "#0969da"
      },
      {
       "id": "agent",
       "name": "Agent 与逆向",
       "color": "#8250df"
      },
      {
       "id": "game",
       "name": "游戏与运行时改造",
       "color": "#57606a"
      },
      {
       "id": "tool",
       "name": "工具与数据",
       "color": "#953800"
      },
      {
       "id": "private",
       "name": "私域线",
       "color": "#bf3989"
      }
     ],
     "entries": [
      {
       "v": "08-03",
       "date": "",
       "group": "2026-08",
       "lane": "host",
       "title": "Mau · 唯一正用仓库——Go CAT5 主仓（Mau-Go + CatHome5 共仓；202…",
       "items": [
        "0.36.9（`version.txt` 单点；运行区 0.36.9 已部署（2026-12-27 15:35 · incr · 工具包进运行模式（模式级 toolPack + 配置页「工具包」列 + 会话页小窗 工具包）+ 注入报告重排两区（运行模式内 / 运行模式外 · 全部视图与只看回复视图同结构）· 16:04 incr 修挂载回执带 level（注入报告档位按宿主实际档位落）· 18:24 incr GoCat 十件（go-info/list/read/find-ref/patch/check + go-test race + go.cc 门禁）· 00:15 incr A466 / A473-A474 · 00:33 incr A421 删 ww-events（WwCat 三件）），见 `CHANGELOG.md` 首行）",
        "待办 35"
       ],
       "status": "partial",
       "evidence": "Project/Mau/project.md"
      },
      {
       "v": "09-25",
       "date": "",
       "group": "2026-09",
       "lane": "tool",
       "title": "ComfyDock · ComfyUI 本地",
       "items": [
        "v0.51",
        "待办 66"
       ],
       "status": "partial",
       "evidence": "Project/ComfyDock/project.md"
      },
      {
       "v": "09-25",
       "date": "",
       "group": "2026-09",
       "lane": "tool",
       "title": "KkFetch · 外部站点资源链接采集器（C# / .NET 8 工具链 · 三层程序集 + 进程内热重…",
       "items": [
        "v0.44.28",
        "待办 11"
       ],
       "status": "partial",
       "evidence": "Project/KkFetch/project.md"
      },
      {
       "v": "09-26",
       "date": "",
       "group": "2026-09",
       "lane": "host",
       "title": "FileSync · 跨设备文件同步（手机 → PC 单向自动投递）",
       "items": [
        "v0.3",
        "待办 9"
       ],
       "status": "partial",
       "evidence": "Project/FileSync/project.md"
      },
      {
       "v": "09-26",
       "date": "",
       "group": "2026-09",
       "lane": "tool",
       "title": "SC2Replay · 星际争霸 II 回放分析工具（C# / .NET 8 · 单文件 exe + 自包含 …",
       "items": [
        "v0.8",
        "待办 28"
       ],
       "status": "partial",
       "evidence": "Project/SC2Replay/project.md"
      },
      {
       "v": "10-01",
       "date": "",
       "group": "2026-10",
       "lane": "tool",
       "title": "ApiSiteAnalyzer · API 站用量分析器 + 本机 work 壳（C# / .NET 8 · 三层程序集 …",
       "items": [
        "分析器 v0.26.4 · 壳源码 0.46.0",
        "待办 5"
       ],
       "status": "partial",
       "evidence": "Project/ApiSiteAnalyzer/project.md"
      },
      {
       "v": "10-06",
       "date": "",
       "group": "2026-10",
       "lane": "game",
       "title": "CloudDrive2 · 第三方安卓 APK —— 二次开发（备份可靠性：后台自动备份 + 同步 bug）",
       "items": [
        "v0.12",
        "待办 8"
       ],
       "status": "partial",
       "evidence": "Project/CloudDrive2/project.md"
      },
      {
       "v": "10-21",
       "date": "",
       "group": "2026-10",
       "lane": "agent",
       "title": "REA · 逆向工程 MCP server + CLI（TypeScript / Node 24）",
       "items": [
        "v0.78（2026-12-04 工作区体量治理：删重复引擎副本 / 安装包 zip / 一次性 WPR 轨迹 / IL2CPP 取样，回收 3.04 GB）· 上游基线 `c8d5413d0`",
        "待办 16"
       ],
       "status": "partial",
       "evidence": "Project/REA/project.md"
      },
      {
       "v": "10-22",
       "date": "",
       "group": "2026-10",
       "lane": "game",
       "title": "Cosmoteer · 参考实现研究 + 自研 Godot 工程（OurCosmteer）",
       "items": [
        "v0.69",
        "待办 17"
       ],
       "status": "partial",
       "evidence": "Project/Cosmoteer/project.md"
      },
      {
       "v": "10-22",
       "date": "",
       "group": "2026-10",
       "lane": "tool",
       "title": "MOSSCatalog · 图库索引与检索服务（C# / .NET 10 + TypeScript 前端）",
       "items": [
        "v0.5",
        "待办 4"
       ],
       "status": "partial",
       "evidence": "Project/MOSSCatalog/project.md"
      },
      {
       "v": "10-30",
       "date": "",
       "group": "2026-10",
       "lane": "game",
       "title": "LosslessScaling · 商业软件二次开发（.NET 9 WPF 托管宿主 + 原生渲染核心）",
       "items": [
        "v1.4",
        "待办 14"
       ],
       "status": "partial",
       "evidence": "Project/LosslessScaling/project.md"
      },
      {
       "v": "10-31",
       "date": "",
       "group": "2026-10",
       "lane": "game",
       "title": "sc2api-listen · 星际争霸 II 进程内接口（Win64 DLL 注入 + C++ / Python 冒…",
       "items": [
        "v0.25",
        "待办 34"
       ],
       "status": "partial",
       "evidence": "Project/sc2api-listen/project.md"
      },
      {
       "v": "11-01",
       "date": "",
       "group": "2026-11",
       "lane": "agent",
       "title": "ACS · 应用控制面标准 + 实现包 + 实测语料（Node / C# 双栈）",
       "items": [
        "v0.93.0",
        "待办 9"
       ],
       "status": "partial",
       "evidence": "Project/ACS/project.md"
      },
      {
       "v": "11-01",
       "date": "",
       "group": "2026-11",
       "lane": "agent",
       "title": "CGSE_CORE · 外部开源项目协作开发（Java 17 + Gradle 8.8 · MPL-2.0）",
       "items": [
        "v0.43",
        "待办 5"
       ],
       "status": "partial",
       "evidence": "Project/CGSE_CORE/project.md"
      },
      {
       "v": "11-01",
       "date": "",
       "group": "2026-11",
       "lane": "agent",
       "title": "ECC · 可移植的 Agent 工作流层（reusable workflow layer）+ 二…",
       "items": [
        "v0.35",
        "待办 0"
       ],
       "status": "done",
       "evidence": "Project/ECC/project.md"
      },
      {
       "v": "—",
       "date": "",
       "group": "未记起点",
       "lane": "host",
       "title": "Akasha · 知识数据库 + CCBP 维护工作台",
       "items": [
        "v1.94",
        "待办 2"
       ],
       "status": "partial",
       "evidence": "Project/Akasha/project.md"
      },
      {
       "v": "—",
       "date": "",
       "group": "未记起点",
       "lane": "game",
       "title": "ClashVerge · 本机 Clash Verge Rev 的接管与二次开发——把安装产物与用户数据全部收进…",
       "items": [
        "v2.14（v2.14：megaup 通道复跑——`Noita.v2026.11.04.rar` 1,427,383,794 B（1.33 GB）24 段直连 8.9 MB/s · 3m11s 下完 · SHA256 `14765589…7A08` · 零规则改动。动线 = `browser-headful open` → 人工过 CF → CDP 读 `a[href*=megadl.boats]` 完整 href（token ~500 字符；截到 80 字符 → HTTP 500 / `error code: 1101` 假错）→ `CatTemp/megaup-dl-one.mjs <url> <name> <size>`；落 `tools/Downloads/`）。v2.13（v2.13：旁路放行 greasyfork.org——新增显式站族 `bypass-greasyfork`（`DOMAIN-SUFFIX,greasyfork.org` → 三毛机场）；直连 000 / 21.29 s 被墙，经节点 200 / 0.99 s / 25,132 B 完整。取证：裸 curl 直连 000/21.29 s（TLS 前挂起）· 经 7897 落 Match→DIRECT 快失败 000/0.31 s · 事件面 chrome.exe 26 条全落 Match→DIRECT（down 全 0）· apply-rule 临时接管后（Chrome UA）200/1.00 s/25,132 B（title「Rushiera」）· 默认 curl UA → CF managed challenge 403/5,017 B「Just a moment...」（UA 层 WAF，换 Chrome UA 即 200）。接管面 = greasyfork.org 整后缀（主站 + api.greasyfork.org + update.greasyfork.org）；不接管 fonts.googleapis.com / googletagmanager.com / media.ethicalads.io / challenges.cloudflare.com。生效链：`out-route.mjs --bypass`（规则 57 条含模板 1）→ `switch-mode bypass` 热重载 523 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 59 PASS / FAIL 0 / 不可判 11 / 未覆盖 0（bypass-greasyfork#0 PASS）· `diag-bypass` 盘面 68 == 运行面 68。39 条不变）。v2.12（v2.12：旁路放行 chatgpt.com——新增显式站族 `bypass-chatgpt`（`DOMAIN-SUFFIX,chatgpt.com` + `DOMAIN-SUFFIX,chat.openai.com` → 三毛机场）；直连 000 / 21.07 s 被墙，经节点 200 / 2.37 s / 924,708 B 完整。取证：裸 curl 直连 000/21.07 s（TLS 前挂起）· 经 7897 落 Match→DIRECT 快失败 000/0.10 s · 事件面 chatgpt.com 646 次 zero_down=643 / ab.chatgpt.com 357 次 / chat.openai.com 450 次全落 DIRECT · ChatGPT.exe 直连 1323 条零下行 97% · apply-rule 临时接管后 200/3.74 s/925,344 B（title ChatGPT）· chat.openai.com 308/1.14 s。接管面 = chatgpt.com 整后缀（含 ab.chatgpt.com）+ chat.openai.com 整后缀；不接管 openai.com 主域（直连 13/13 100% down 10 MB）/ cdn.openai.com（直连 5/0 20.7 MB）/ auth.openai.com（直连 403 链路通）/ persistent.oaistatic.com（直连 404 正常语义）/ challenges.cloudflare.com。生效链：`out-route.mjs --bypass`（规则 56 条含模板 1）→ `switch-mode bypass` 热重载 668 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 62 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（bypass-chatgpt#0/#1 PASS）· `diag-bypass` 盘面 67 == 运行面 67。39 条不变）。v2.11（v2.11：旁路放行 priceai.cc——新增显式站族 `bypass-priceai`（`DOMAIN-SUFFIX,priceai.cc` → 三毛机场）；直连 000 / 21.27 s 被墙，经节点 200 / 2.34 s / 222,265 B 完整。取证：裸 curl 直连 000/21.27 s（TLS 前挂起）· 经 7897 落 Match→DIRECT 快失败 000/0.08 s · 事件面 chrome.exe 20+ 条全落 DIRECT · apply-rule 临时接管后 200/2.34 s/222,265 B（title「Gmail 批发价格对比… | PriceAI」· 925 条报价 · 593 有货）。接管面 = priceai.cc 整后缀（Next.js 静态资源同域 /_next/…；www 覆盖）；不接管 priceai.dev（页脚自述直连可用）/ umami.dimthink.com / googletagmanager.com / 外链商家。生效链：`out-route.mjs --bypass`（规则 54 条含模板 1）→ `switch-mode bypass` 热重载 776 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 60 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（bypass-priceai#0 PASS）· `diag-bypass` 盘面 65 == 运行面 65。39 条不变）。v2.10（v2.10：旁路放行 vk.ru/koikatsu_art——新增显式站族 `bypass-vk`（`DOMAIN-SUFFIX,vk.ru` + `vk.com` + `userapi.com` → 三毛机场）；直连不是不通而是被 VK WAF challenge 拦下（302 → /challenge.html · `X-Challenge: required` · hitw429=1），经节点 200 / 534,688 B（HTML 含 `screenName=koikatsu_art` · `entityId=187301108`）。接管面三条：vk.ru 整后缀（含 `st.vk.ru` / `login.vk.ru`，静态直连 20 s 超时只拿 162,991 / 227,549 B → 节点 1.93 s）· vk.com 整后缀（同 challenge 302 · 经节点 200 / 1,297,918 B）· userapi.com 整后缀（图片 CDN `sun9-*`，799 条 URL：sun9-53 461,483 B 直连 25 s+ 只 212,429 B → 节点 2.63 s；sun9-56 7,948 B 直连 7.26 s vs 1.30 s）。生效链：`out-route.mjs --bypass`（规则 53 条含模板 1 / 删除 66）→ `switch-mode bypass` 热重载 589 ms（pid 不变）→ `diff-providers` SET_DIFF_OK · `assert-routes` 59 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（bypass-vk#0/#1/#2 全 PASS → 三毛机场[法国 IPv6]）· `diag-bypass` 盘面 64 == 运行面 64。39 条不变）。v2.09（v2.09：itch.io 临时验证（未持久化）——`ikejime1.itch.io/cut-section-viewer` 直连 000 / 21.27 s 被墙 → `apply-rule` 临时 `DOMAIN-SUFFIX,itch.io,三毛机场` 200 / 0.94 s / 30,595 B（链 `三毛机场[法国 IPv6]`）；`static.itch.io` 同条覆盖（200 / 1.24 s）；`html.itch.zone` / `img.itch.zone` 直连可用不接管；收工 `switch-mode bypass` 还原（盘面 61 == 运行面 61）；新增 todo #71（是否持久化待拍板）；补提 12-05 `bypass-gigafile` 未提交条目；39 条）。v2.08（v2.08：GitHub 私有仓转正式：建 `Rushiera/ClashVerge`（私有 · `main`）· 推 34 提交 / 1,338 文件 / 50.72 MB（HEAD `2779581`）· `.git` 落工程根 · 兜底仓 purge 留底）。v2.07（v2.07：旁路放行 gigafile.nu——新增显式站族 `bypass-gigafile`（`DOMAIN-SUFFIX,gigafile.nu` → 三毛机场）；直连不是被墙而是服务端 per-connection 限速（直连 68–144 KB/s vs 节点 16 并发 13.4 MB/s）。🔴 取证口径坑：`-x 7897` 在目标未接管时仍落 `MATCH,DIRECT`——「经代理测速」实为直连腿数据（`dbg-host` 的 `last_chain` 实证），先 `apply-rule` 临时接管再测。两文件 `chara.rar` 12,857,254,125 B + `mod.rar` 3,389,364,702 B（16.25 GB）经 16 并发多段下载 26 分钟下完（稳态 13.4 MB/s），落 `tools/Downloads/`，大小与源 Content-Length 逐字节一致。脚手架 `CatTemp/gigafile-dl.mjs`（32/16 段 + 段文件续传 + 60 s idle 重试 + 合并校验）；一处自己的 bug：写流背压缺 `drain` 恢复 → 首跑 0.01 MB/s，补后即 13.4。段文件 16 GB 待清 → todo #70。38 条）。v2.06（v2.06：大文件下载通道实测——megaup 过 CF 后的 `megadl.boats` token 直链优于 gofile。gofile 直连每连接 ~60 KB/s + 并发 >10 即 429（9 连接长跑 480 KB/s，70 GB ≈ 40 h）、走节点 ~1.1 MB/s 且耗 70 GB 流量；megaup 页面 → 点两次按钮 → headful 过 Cloudflare → `megadl.boats?download_token=` 直链免 CF，24 段并发实跑 10–19 MB/s。四卷 70,209,905,670 B 逐字节校验一致、全程直连 1h47m 完成；段文件续传扛住 2 次 ECONNRESET；长跑 40 min 后单连接降到 ~6 MB/s、换文件新建连接池即恢复。落点 = `L3/ClashVerge/G` §七 + `CatTemp/megaup-dl.mjs`；遗留 = token 时效未测 / 每文件需 headful 过一次 CF（todo #69）。37 条）。v2.05（v2.05：旁路放行 pcgamestorrents.com——新增显式站族 `bypass-pcgamestorrents`（`DOMAIN-SUFFIX,pcgamestorrents.com` → 三毛机场）。取证：文章页直连 curl (28) 20 s 超时（TLS 前挂起零下行）；同刻经 7897 200 / 138,081 B 完整（CF 前沿 ...-SIN）；事件面 23:54 chrome.exe 17 条全落 Match→DIRECT、down 全 0。🔴 下载链两跳不同源：页面唯一入口 `magnet.urlbluemedia.shop` 链接生成器（5 s 倒计时 + Adblock 检测 + JS 解混淆），该域直连 200 可通 → 不接管；解出拼接算法后取到真种子 `btih bc242dbc…4e71`（Warhammer 40000 Dawn of War IV-RUNE · 65.39 GB），HTTP tracker scrape 做种 449 / 下载中 254（opentrackr）· 336/143（renfei）→ 种源充足。边界：BT 走 UDP/TCP 裸连、旁听档不接管客户端流量。落点 = 旁路表单条目（onedrive 之后、steam 边界之前）。生效链：`out-route.mjs --bypass`（49 条含模板 1 / 删除 66）→ `switch-mode bypass` 热重载 550 ms（pid 不变）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 55 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（`bypass-pcgamestorrents#0` PASS → 三毛机场[新加坡2]）· 盘面 60 == 运行面 60。36 条不变）。v2.04（v2.04：`gofile-出网` 成员收敛为单成员——三成员两坏（`DIRECT` 超时零字节 / `2x专线-新加坡-1` TLS 握手失败），只剩 `三毛机场` 200 / 1,137 ms；`probe-exit --list` → 当前 三毛机场 · 候选 1；真链路 `KkFetch.exe gofile` 同一链接 23.6 s / 100 条 link=yes（改前 45 s 超时、body 空）。档位四项 / 内核未动。36 条不变）。v2.03（v2.03：旁路放行 OneDrive 分享域——新增显式站族 `bypass-onedrive-share`（`DOMAIN-SUFFIX,onedrive.live.com` → 三毛机场），放行完成；目标分享本身失效。取证：直连 000/21.31 s/0 B（TLS 前挂起）；解析对照 = DNS 污染实证（系统 108.160.165.11 Dropbox 网段 vs 内核 13.107.137.11 微软真 IP），内核解析正确但 IP 层同样连不出去 → 必须接管。事件面：22:54–22:55 chrome.exe 22 条 onedrive.live.com:443 全落 Match→DIRECT、down 全 0。🔴 判据口径坑：curl 默认 UA 被微软边缘 WAF 拦（403/871 B「The request is blocked.」+ X-MSEdge-Ref），换 Chrome UA 后同链路 302 / 分享路径 200/143,938 B。落点 = `netlog/out-route-bypass.table.mjs` 单条目（discord 之后、steam 边界之前）。生效链：`out-route.mjs --bypass`（48 条含模板 1 / 删除 66）→ `switch-mode bypass` 热重载 531 ms（pid 不变）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 54 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（`bypass-onedrive-share#0` PASS → 三毛机场[加拿大]）· 盘面 59 == 运行面 59 · 真链路 200/4.86 s/143,938 B、链 `加拿大 > 三毛机场`。🔴 未达成用户目标的部分：分享返回 \"This link has been removed\"，四出口（加拿大/日本cdn2/美国洛杉矶-1/香港原生IP-1）字节完全一致 143,938 B → 内容与出口 IP 无关 = 分享失效，非网络问题，需分享者重新生成。不接管面：`1drv.ms` 直连 4/4 可用、`res.cdn.office.net` 直连 400/1.34 s（正常语义）、`*.files.1drv.com` 无证据。36 条不变。v2.02（v2.02：旁路放行 discord 族——新增显式站族 `bypass-discord`（`discord.gg` / `discord.com` / `discordapp.com` / `discordapp.net` 四后缀 → 三毛机场）。取证：三域直连齐刷 `000 / 21.07–21.29 s`（TLS 前挂起零下行 = 被墙），经 7897 同形态（落 Match,DIRECT 的直连腿复制失败）；事件面 16:44 chrome.exe 17 条 discord.gg:443 全落 DIRECT、down 全 0。生效链 = `switch-mode bypass` 热重载 418 ms（pid 不变，未重启应用）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 53 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（新增 4 条全 PASS → 三毛机场[加拿大]）· `diag-bypass` 盘面 58 == 运行面 58（订阅命中 0 · 旁路基类 4/4）· 真链路 discord.gg 301 → discord.com 200 / 2.47 s / 160,949 B · 浏览器 msedge 打开正常（6.4 s / 中文首页 / conn 记 cdn.discordapp.com down=11.9 MB）。边界：语音 RTC 走 UDP 裸 IP，旁路档不接管。36 条不变。v2.01（v2.01：宿主热重载通道落地——改规则不再重启应用。`src-tauri/src/utils/server.rs` 内嵌 HTTP 加两条 warp 路由：`GET /commands/reload`（→ `CoreManager::update_config_checked()`：读盘 profile → `enhance` 合成 → 校验 → 写合成面 → `PUT /configs` 热替换，失败才降级重启内核）与 `GET /commands/switch-rule-set?set=main|bypass`（→ `cmd::switch_rule_set`，与界面按钮同源）。一次全量重编（3m49s，target 曾被清空）+ 部署（build-steps 部署段 EBUSY → 手工 `file-move` 现役 + `file-copy` 新产物 + 启动器拉起）。新增 `netlog/reload.mjs`（读 `data/singleton-instance.json` 的 port/token；退出码 0 成功 / 2 参数错 / 3 旧 exe 回退 / 4 宿主拒绝 / 5 未就绪）；`switch-mode.mjs` 改为「先热重载、旧 exe 或宿主没起才回退重启」。实测 2026-11-30：`reload` 133–136 ms · `switch-rule-set` 242–316 ms · `clash-verge` pid 30528 两次重载不变 · 7897 不中断 · `diag-bypass` 盘面 54 == 运行面 54 · `set=bogus` → 500「未知规则集」。未验 → todo #68。v2.00（v2.00：旁路放行 fandom 族——新增 `bypass-fandom`（`DOMAIN-SUFFIX,fandom.com` → 三毛机场）。取证：`noita` / `www` / `bangumi` 三子域直连齐刷 `000 / 21.27–21.32 s`（TLS 前挂起 = 被墙非慢），静态资源 CDN `static.wikia.nocookie.net` 直连 `404 / 2.16 s` 可用 → 不接管。落点 = 旁路表单条目（显式站族区，pximg 之后 / steam 边界之前）· 生成 43 条 · `switch-mode` OA 超时未重试（实况三件齐：盘面 54 == 运行面 54 · `bypass-events` 15:53:55 · 订阅命中 0）。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 48 PASS / FAIL 0 / 不可判 8 / 未覆盖 0（`bypass-fandom#0` PASS → 三毛机场[加拿大]）· 事件面命中实证 `noita.fandom.com:443 | 三毛机场[加拿大] | DomainSuffix(fandom.com)`。🔴 未验证项（站点侧策略，不是链路问题）：fandom 前置 Cloudflare managed challenge——经节点 `403 / 5,374 B`（body 含 `cType:'managed'`），港×2 / 日×2 / 美×1 五个节点同一挑战页、带真实 Chrome UA 也 403 → 机房 IP 一律触发人机校验；换节点 / 建专用 fallback 组无效，故不建组；真人浏览器通常自动通过，需用户侧刷新确认。35 条不变）。v1.99（v1.99：Steam 登录修复——根因是 `steamcommunity.com` 直连被墙且未在接管名单（不是商店那条链）：直连 `000 / 0.43 s`、经 7897 同样 `000`（快失败），客户端 01:32:00–01:32:15 连发 11 条全落 DIRECT；临时接管后 `200 / 2.01 s / 45,092 B`。落点 = `bypass-steam-store` 的 entries 由 2 条扩 4 条（+`DOMAIN-SUFFIX,steamcommunity.com` + `DOMAIN,login.steampowered.com`，login 补入只为消除与 store 的出口不一致），下载面零改动。判据：`diff-providers` SET_DIFF_OK · `assert-routes` 48 PASS / FAIL 0 / 不可判 7 / 未覆盖 0（#2/#3 PASS → `steam-出网[香港原生IP-1|勿跑大流量]`）· 盘面 53 == 运行面 53 · 真链路 200 / 0.49 s / 45,216 B（修复前 000）· 现场 `steamwebhelper` 22/29 条走 steam-出网。未验证：端到端登录需真人操作，国区账号首登可能触发异地验证码。35 条不变）。v1.98（v1.98：旁路模式放行 Steam 商店，只放行商店不放行下载——`bypass-steam-store`（`DOMAIN,store.steampowered.com` + `DOMAIN-SUFFIX,steamstatic.com` → 专用组 `steam-出网`）· `bypass-steam-download-direct`（`client-update.*` + `video.*` 先命中挡回 DIRECT，机制兑现「不放行下载」）· 组 `steam-出网`（fallback · hidden · 健康检查 `robots.txt` 303 B 而非 1 MB 首页 · 成员 香港原生IP-1 → 日本cdn2 → 日本cdn1 → 香港原生IP-2 → DIRECT）· 判据：`diff-providers` SET_DIFF_OK · `assert-routes` 46 PASS / FAIL 0 / 不可判 7 / 未覆盖 0 · 盘面 51 == 运行面 51 · 真链路 `conn` 记 `香港原生IP-1|勿跑大流量 > steam-出网`、`client-update` 记 `DIRECT` · 浏览器首页 1.85 s / 详情页 2.49 s（直连 8.36 s、复测 60 s 超时；经入站直连腿两次 TLS 握手失败）· 地区随出口 = 香港区 HK$ · 🔴 顺带修掉订阅漂移破口：`日本-3` 等 6 项已从订阅下架而 groups 模板仍引用 → 生成器 `ERR 组员非法` 拒绝落盘；清理后重启不炸（新增 todo #67，35 条））。v1.97（v1.97：外部抓包工具登记：Fiddler Everywhere 8.4.0 + `fiddlercli` 就绪——`doctor` → `verdict=ready`（9/9）· `status` → `user_signed_in=true / proxy_enabled=false`；`L3/ClashVerge/G` 新增 §六（坐标 / 三条命令 / 与系统代理的交互四步 / 存量场景 #25 · #43 · #50 · #65）+ `readme.md` §一/§二 各一行 + `A` 域 §四 假信号一行（系统代理被改成非 7897 = 外部工具占用）；根证书未装（用户根 5 条基线无 Fiddler 项，装/删纪律 → `ccbp:L3/CLI-bridging/Cli-fiddler/readme.md` §4.8）；零配置 / 零规则 / 零内核改动，档位四项与 phase8 内核未动）。v1.96（v1.96：pixiv 站族 `bypass-pixiv-img` 落地——`DOMAIN,i.pximg.net` + `DOMAIN-SUFFIX,s.pximg.net` → 三毛机场。两层根因：`i.pximg.net`（图片域）落 `MATCH,DIRECT` 且 `route_hint` 永久 need-more(link-only)（直连 000/21.3 s）；`s.pximg.net`（Next.js 静态 chunk 域）直连「100% 成功」但带宽劣化——1.6 MB 主包 34.65 s vs 节点 3.49 s（9.9 倍），并发进一步劣化 → 首屏卡死。旁路表新增条目（why 带三段实测）· `switch-mode` 一次（OA 超时未重试，实况三件齐：合成面 17:28:52 · 盘面 45==运行面 45 · `bypass-events` 17:28:57）· `diff-providers` SET_DIFF_OK · `assert-routes` 40 PASS / FAIL 0 / 未覆盖 0 · 真链路 HTML 2.50 s / ajax 1.62 s / 主 JS 3.74 s。新增 #66（直连「成功但带宽劣化」无自动判据），34 条）。v1.95（v1.95：#65 归档未核销——8 轮 UAC/对照定性为「间歇性 ClientHello→ServerHello 失败」。DOUT/DIN 改写逐字节保真、socks-only 去包改写 down=1.3MB、规则/节点/C#数据面/改写字节/半截CH/InLoop/handle 七项全排除；失败轮 up=299（仅 ClientHello）vs 成功轮 up=483（含 GET，down=1.3MB HTTP 200），同配置 5 败 2 成 = 间歇性。重开条件 = 失败时刻开 log-level=debug 抓 mihomo dial 错误。临时 IPCIDR 规则每轮还原 grep=0 · 盘面 43==43 · phase8/档位四项未动 · #58 消费点不受诊断开关影响。33 条不变）。v1.94（v1.94：Phase 5（#58）核销——三要素消费点实测全过（明文 echo 口径）。主理在场点 UAC 跑 `windivert-phase5-consumer.ps1/.vbs`：判据1 白名单 curl 经 NAT 出口=节点 `136.110.82.38`（`OUT` 8 行 · ledger `up=82 down=587`）✅ · 判据2 非白名单=本机 `119.97.38.172` ✅ · 判据3 停 NAT 回直连 ✅；`all_pass=true`（`logs/phase5-consumer-20261118-213301.json`）。临时 `IP-CIDR,104.16.184.241/32,三毛机场` 自加自还原，grep=0 · 盘面 43==运行面 43 · phase8 内核/档位四项未动。甲方案（临时 IP-CIDR 口径）/ 乙方案子假设（数据面代码 bug）两条判否入 `F-推理现场`。独立遗留 #65：HTTPS(443) 真实包改写路径仍不通（差异收敛到 WinDivert OutLoop/InLoop + accept 回注，故障点未取证），#58 核销后单列。核销 #58 + 新增 #65，33 条不变）。v1.93（v1.93：#51 受控上线 + #50/#43/#49 取证 + Phase 5 四要素代码层落地。① #51 内容级证据已按受控轮上线（reclassify apply → gen-rules → switch-mode → diff-providers SET_DIFF_OK，合成面 19:00:48 / 盘面==运行面43 / bypass-events 19:00:49）；上线后 `proxy-only × direct = 3` 属滞回过渡态（3 域直连独立成功仅 2 次 <3 门槛，第 3 次成功后自动归 0），归 #24 观察、不核销。② #50/#43 新基线三面取证本轮不复现（git 直连 exit 0、入站 http/socks 200、直连腿 000/15s = 站点侧不可达），保留不核销；#49 link-only 已增至 25 条，判据缺口属拍板。③ Phase 5（#58）`nat-cs` 四要素代码层落地：`--images`/`--white-file`/`--ledger`，cs-check 0/0/0 + cs-build exit 0；三条消费点实测需 UAC，留人工。档位四项 / phase8 内核 / PATH-REGEX RE2 未动，33 条不变）。v1.92（v1.92：Phase 3 第四项（配额/限速）收口——计量/配额落地 + 主动整形转触发式。新增 `netlog/quota.mjs`（只读 netlog.db，按 process/rule/host 聚合 conn 连接级 up+down + `--limit` 三态 OK/WARN/OVER，零换核）；读码判层：计量面内核 `tunnel/statistic.Manager` 已有，主动限速内核无出站 per-process/rule 整形（config.yaml 的 bandwidth 全是入站协议/传输层）→ 按 design §四转触发式。三态实测 eCloud.exe 0.7998 OK / 0.93 WARN / 1.0048 OVER。Phase 3 四项全收口，33 条不变）。v1.91（v1.91：#42 核销——`netlog-both` 单份 121,368 B 超 96 KB → 按排序索引奇偶拆成 `both-a` / `both-b`（886 + 885 域名，均 <64 KB，并集 == 原全集、交集 0、两份都 DIRECT）；`gen-rules.mjs` / `out-route.table.mjs` 的 `netlog-classify` RULE-SET 行 / `routes-assert.json` 同步；旧 `both.yaml` 软删进回收站。`switch-mode.mjs bypass` 两次 OA 超时未重试，判据走实况三件（合成面 18:11:31 · 盘面 43 == 运行面 43 · `bypass-events` 18:11:35）；`gen-rules` 退出码 0 · `diff-providers` SET_DIFF_OK（7 组）· `assert-routes` 38 PASS / FAIL 0 / 未覆盖 0；档位四项 / phase8 内核 / PATH-REGEX RE2 / groups 哨兵未动。核销 #42，34 → 33 条）。v1.90（v1.90：Phase 3 第三项 ECH 兜底组——新增 `ECH` 规则类型（内核 `v1.19.34-phase8` 两侧同版 · 一次 UAC 换核 · 接管面 42 → 43 · 零行为改变）；取证 913,031 行 `conn` 里 `ech=1` 仅 9 行（4 域全 DIRECT 成功、零节点证据）→ 主理选 D=新规则类型 + 甲=零行为改变；`rules/common/ech.go` 新建（payload 只接受 `true`，`false` 构造期拒绝——bool 零值无法区分未嗅探与无 ECH，放行会命中全机）+ `rule.go`/`base.go`/`parser.go`/`version.go` 改；测试 2 件 5 函数全绿、补丁集 22 → 25 文件全 `already`；换核先服务侧（UAC 一次）→ app 侧同版（SHA256 `5800EF47…`）；首例 `ECH,true,DIRECT`（甲方案，规则排显式站族/自动集之后）；判据 `diff-providers` SET_DIFF_OK · `assert-routes` 38 PASS / FAIL 0 / 未覆盖 0 · 盘面 43 == 运行面 43 · `switch-mode` OA 超时未重试读实况三件；三态实测 `probe-ech` → `conn` `rule=Ech` · `chains=DIRECT` · `ech=1`（与旧 Match/DIRECT 行为等价）；档位四项 / PATH-REGEX RE2 未动。v1.89：Phase 3 第二项 ALPN 分流模板落地——`alpnTemplates` 一条声明 → 组 `alpn-h3-出网`（fallback · hidden · 成员 日本-3）+ 规则 `AND,((ALPN,h3),(DOMAIN-SUFFIX,example.com))`（渲染在 prepend 最前）；生成器写第三处哨兵段（groups 模板），`switch-mode` 一键 = 生成 + 重启应用；判据全绿：`diff-providers` SET_DIFF_OK · `assert-routes` 37 PASS / FAIL 0 / 未覆盖 0 · 盘面 42 == 运行面 42 · 幂等实证（第二次全「无变化」）；h3 命中实证：`probe-quic -host example.com` → `conn` `alpn=h3 src=quic` · `chains=日本-3 > alpn-h3-出网` · 面板值 == CLI 值；🔴 顺带修掉一条顺序缺陷——gen-rules 后 dmm.com 进 `netlog-proxy-only`（100 → 114 域名）→ 自动集排在显式站族之前会吞掉它（`assert-routes` FAIL 1）→ rules 重排为「模板 → 哨兵 → 显式站族 → 自动集 → IP 段 → MATCH」，现场 `DMMGamePlayer.exe` 回 dmm-出网；`assert-routes` 逻辑行定位改「expr 内全部 (Type,value) 对」（两条 ALPN 行不再撞车）；`probe-quic` 加 `-host` / `-port`；未换核（phase7 原样）· PATH-REGEX 保持 RE2 · 档位四项未动。v1.88：#64 上游化评估完成（结论 = 参与待发起）+ Phase 3 首项「连接详情面板」落地——`netlog/panel.mjs` 只读 `conn`，127.0.0.1:8768 表格显示协议画像三列 `alpn` / `path` / `tls_fp` + 点击看全字段；`/api/connections` 与 `--cli` 共用 `queryRows()`（面板值 == 命令行值）；验收 = TLS `alpn=h2 · ja3:d67b0948…309f` + 明文 `path=/panel-acceptance`，截图 OCR 与 CLI 逐字节一致；上游检索：两库 ALPN / path / JA3 提案 title 全 0、上游代码无对应字段与规则 → 「参与」需主理拍板与 GitHub 凭据；顺带 `probe-self --hold N`（明文快速响应用 curl --limit-rate 拖住，已写进头注释）。v1.87：协议层 Phase 2 第四类收口——PATH-REGEX 已换核 `v1.19.34-phase7`（服务侧 + `app` 侧同版）· 规则落盘 41 == 41 · 三态实测全过（明文同 path 命中 PathRegex 走三毛机场 / 明文换 path 落 DIRECT / 同域同 path 的 HTTPS 不命中 = 作用域自证）· `diff-providers` SET_DIFF_OK · `assert-routes` 37 PASS / FAIL 0 / 未覆盖 0。v1.86：协议层 Phase 2 第四类 PATH-REGEX 接入（代码层收口 · 换核待 UAC）——内核 `v1.19.34-phase7` 产物就绪（84,207,104 B · 02:33:31），`rules/common/pathregex.go` 新建（单条 RE2 正则 · 512 字符上限按 rune 计 · 空串 / 超长 / 编译失败构造期报错 · 大小写敏感 · payload 不拆逗号）+ `constant/rule.go` / `rules/common/base.go` / `rules/parser.go` / `constant/version.go` 四改；测试 2 件 7 函数全绿（长度三态 511/512/513 + 中文按 rune + `a{1,` 是字面量不算错）；配置级消费点三条（AND 包裹成功 / 裸行 `{1,3}` 成功 / 565 字符 exit 1 且消息准确）；有界性数值证明：`conn.path` max=12 · p99=12 · >512 行 0（5 / 907,526 行有值，全为验证域）；补丁集 19 → 22 文件 全 `already`；🔴 服务侧换核未完成（`elevate-swap-kernel.ps1` 四次停在 `elevating (one UAC prompt)...`，`probe-kernel` 仍 phase6），规则有意不落盘（phase6 验证态不认 PATH-REGEX，落了会被 `[Validate]` 拒载并回落最小配置）；盘面 / 运行面仍 40 条，用户网络零变化。v1.85：协议层 Phase 2 第三类——FINGERPRINT 规则接入：内核 v1.19.34-phase6（`rules/common/fingerprint.go` 新建 + `constant/rule.go` / `rules/common/base.go` / `rules/parser.go` / 版本串；口径收窄——payload 每个值必须匹配 `ja3:[0-9a-f]{32}`（先小写归一），ja4 / 裸 hex / 缺前缀一律构造期报错）；首例 `AND,((FINGERPRINT,ja3:d67b0948…),(DOMAIN-SUFFIX,tls.peet.ws)) → 三毛机场`（接管面 39 → 40）两态实测：Node 客户端（`probe-self --host tls.peet.ws`）→ 规则 `AND` · 链 `日本-3 > 三毛机场`；curl（另一套 TLS 栈 `ja3:fae0e5d9…`）→ `Match` · `DIRECT`，`conn.tls_fp` 两值并存 → 证明「嗅探对两条都进入、指纹不同才分腿」；`assert-routes` 38 PASS / 未覆盖 0、`diff-providers` SET_DIFF_OK、补丁集 16 → 19 文件；换核顺序定死 先服务侧、后 app 侧（两侧同版才不被 `[Validate]` 拒载）。v1.84：协议层 Phase 2 第二类——SNIFF-SOURCE 规则接入：内核 v1.19.34-phase5（`rules/common/sniffsource.go` 新建 + `rule.go` / `base.go` / `parser.go` / `version.go`；枚举封闭——payload 只接受 tls/http/quic，写错构造期报错）；首例 `AND,((SNIFF-SOURCE,tls),(DOMAIN-SUFFIX,example.org)) → 三毛机场`（接管面 38 → 39）两态实测：TLS（`probe-alpn --alpn http/1.1`）→ `三毛机场[日本-3]`，明文 HTTP → `Match,DIRECT`；`assert-routes` 38 PASS / 未覆盖 0、`diff-providers` SET_DIFF_OK、补丁集 11 → 16 文件（测试文件也进补丁集）+ `force-domain` 加 `+.example.org`；顺带修 `assert-routes` 逻辑行派生的假绿（所有 AND 行共用 `Alpn` 锚点）。v1.83：协议层 Phase 2 首例——ALPN 规则接入：内核 v1.19.34-phase4（`rules/common/alpn.go` 新建 + `rule.go` / `parser.go` / `base.go` / `version.go`，单测 6 函数 + 8 子例全绿）；首例 `AND,((ALPN,h2),(DOMAIN-SUFFIX,example.com)) → 三毛机场`（接管面 37 → 38）两态实测：`--alpn h2` 命中 → `三毛机场[日本-3]`，`--alpn http/1.1` 落 `MATCH,DIRECT`；`assert-routes` 38 PASS / 未覆盖 0、`diff-providers` SET_DIFF_OK、补丁集 7 → 11 文件 + 改名 `kernel-patches` + `mode=create`。🔴 新判据：验证态内核必须与运行态同版——`app\\verge-mihomo.exe` 停在 phase0 而服务副本是 phase4 时，`[Validate]` 报 `unsupported rule type: ALPN` → 回落最小配置（`proxies_count` 58 → 7）。v1.82：协议层 Phase 1 收口——QUIC-ALPN（h3）落库 + 触发条件实测（SOCKS5 UDP 关联 · 域名封装）+ ECH 样本补齐；内核 v1.19.34-phase3（84,179,968 B · 补丁集 7 文件）；`probe-schema` 出现 `alpn=h3 src=quic` 与 `ech=1`；顺带修一处既有测试断言（`errNotTLS` → `ErrNoSNI`）与一个运行态缺口（`GET /configs` 的 sniffing 不等于嗅探运行态 · `PATCH /configs {\"sniffing\":true}` 恢复）。v1.81：TLS 画像回归解除——phase2 诊断内核（`TCPSniff` 两处早退 + `NewDispatcher` 一行，均 `[Sniffer]` 前缀）上线：`sniffers=3` 证明 TLS/HTTP/QUIC 三段全部解析成功 · `forceDomain=1` 是 4 条 `force-domain` 合并成单个 domain-set matcher（`parseDomain` 实现，不是配置丢失）· 大量 `shouldOverride=false` 是「非 force-domain 域名不嗅探」的设计行为；实测 `www.cloudflare.com` / `tls-ech.dev` 画像全字段（`alpn=h2 · src=tls · fp=ja3:d67b0948… · ver=1.3`）与 HTTP `path=/foo` 正常，`probe-schema` alpn 11→19 · tls_fp 9→17 · tls_version 9→17 · sni 9→17 → v1.80 的「TLS 画像回归」判据作废（观测对象不在 force-domain 内 + `/connections` 快照读取与连接存活期错位）；#63 核销、补丁集同步到诊断版（`44F8D427…`）· v1.80：补丁重放三件建成 + mihomo 升级 v1.19.34（TLS 画像回归待修）——重放三件连跑两次全 `already`（幂等实证）；上游 v1.19.32→v1.19.34 未碰 6 个改动文件（冲突面 0）；重放 6 文件全 `applied`；产物 84,172,800 B；`GET /version` = `v1.19.34-phase1`；🔴 TLS 画像回归（`sniffHost` 空、HTTP path 正常），fix1 已排除「数据不完整」→ 交接 §三-1。v1.79：协议层 Phase 1 取数面全通——内核 `v1.19.32-phase1`（JA3 / TLS 版本 / SNI / ECH / ALPN 落库，`conn` 28 列）；ALPN 两条样本（`h2` / `http/1.1`）、`ech=1`、JA3 与 `tls.peet.ws` 第三方逐字节一致、`sni` 两态；curl 8.10.1 无 HTTP2 → 新增 `netlog/probe-alpn.mjs` 真实客户端；ECH 用 Go `crypto/tls` 真实客户端（`netlog/probe-ech/main.go`）。v1.78：SCSP 游戏 API 域名族显式直连（`bypass-scsp-localhost-api` · 接管面 36 → 37）。v1.77：协议层 Phase 0——`sniffer` 从「域名提取器」扩成「协议画像」（ALPN / 明文 method+path / ECH / 预留指纹），代码 6 文件已编译，产物自报 `v1.19.32-phase0`；部署被服务模式挡住 → 管理员停服务替换 `cores\\*` 四份副本生效（判据 1/2/3 全过）。v1.76：FANZA 族并入 `dmm-出网`（旁路表 2 → 4 条后缀，`assert-routes` 37 PASS / FAIL 0）。v1.75：`dmm-出网` 组 + `DOMAIN-SUFFIX,dmm.com` 接管。v1.74：工程迁入 `tools/work/ClashVerge`。v1.73：`unity-出网`。v1.72：`gofile-出网` `interval` 120。v1.71：`raw` 口径纠错 + 30.72 GB 可重建产物清理。v1.70：`short` 门禁两护栏。v1.69：`+.gofile.io` 国内 DoH）\n历史来源：本仓 34 提交（2026-11-09 兜底仓 `localgit:ClashVerge` 建 → 2026-12-16 转正式；留底 `localgit:_purged/ClashVerge-20261216-034932`）· 只记资产根与改造副本的改动；`netlog/` 已于 v1.77 纳入白名单跟踪；`data/` 有意排除——含订阅 URL 与节点凭据（私密数据禁地），代价是改 Merge 模板 / `force-domain` 不留痕 → 改 `data/` 必须同轮写 CHANGELOG；`tools/work/ClashVerge/mihomo/` 已跟踪）\n仓库入口：上游源码 `https://github.com/clash-verge-rev/clash-verge-rev`（Tauri v2 + Rust + React/TS）——本地克隆 `raw\\clash-verge-rev`（HEAD = tag v2.5.8 = origin/main）；工程根即仓 · 自持正式仓 `https://github.com/Rushiera/ClashVerge.git`（私有 · `main` · 2026-12-16 起）；资产根 = `workspace:tools/work/ClashVerge/`（`D:\\Mau\\WorkSpace\\tools\\work\\ClashVerge\\`）。\n主人格：Coder（无 Job——Rust + TS 栈；Node Job 按需，无 Rust Job）\n建立：2026-10-30",
        "待办 41"
       ],
       "status": "partial",
       "evidence": "Project/ClashVerge/project.md"
      },
      {
       "v": "—",
       "date": "",
       "group": "未记起点",
       "lane": "host",
       "title": "并发协议 · 跨项目并发调度 + 项目档案索引平台（工具层）",
       "items": [
        "v0.380",
        "待办 50"
       ],
       "status": "partial",
       "evidence": "Project/并发协议/project.md"
      }
     ]
    }
   ]
  }
 ]
};
