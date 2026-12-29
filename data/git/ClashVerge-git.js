window.ARCH = {
  "meta": {
    "project": "ClashVerge",
    "title": "ClashVerge 提交时间线",
    "sub": "39 次提交 · 2026-11 → 2026-12",
    "ver": "3ad416f",
    "updated": "2026-12-29",
    "contract": {
      "views": [
        "git"
      ]
    },
    "repo": "D:\\Mau\\WorkSpace\\tools\\work\\ClashVerge",
    "sources": [
      {
        "label": "数据源：git log（--reverse，含提交人）",
        "path": "D:\\Mau\\WorkSpace\\tools\\work\\ClashVerge (branch main)"
      }
    ]
  },
  "grid": {
    "cols": 4,
    "cw": 380,
    "gap": 26,
    "pad": 34
  },
  "views": [
    {
      "id": "git",
      "name": "提交时间线",
      "desc": "按提交日期铺开：一行一次提交，左侧色条是提交类型泳道，分段按年月。标题照抄 commit subject，不改写。",
      "pages": [
        {
          "id": "git-timeline",
          "name": "提交时间线",
          "type": "timeline",
          "note": "这是机械生成的视图——不写判断，只搬 git log。要读「做了什么」看标题；要看「改了哪些文件」点开行看 evidence 里的提交号。",
          "lanes": [
            {
              "id": "feat",
              "name": "功能",
              "color": "#0969da"
            },
            {
              "id": "fix",
              "name": "修复",
              "color": "#cf222e"
            },
            {
              "id": "refactor",
              "name": "重构",
              "color": "#8250df"
            },
            {
              "id": "docs",
              "name": "文档",
              "color": "#1a7f37"
            },
            {
              "id": "test",
              "name": "测试",
              "color": "#bf8700"
            },
            {
              "id": "chore",
              "name": "杂务",
              "color": "#6e7781"
            },
            {
              "id": "other",
              "name": "其他",
              "color": "#8b949e"
            }
          ],
          "entries": [
            {
              "v": "835f219",
              "date": "11-09",
              "group": "2026-11",
              "lane": "other",
              "title": "ClashVerge: 兜底仓首提交（二开脚本 + 适配层 + 勘察报告）",
              "items": [
                "Rushiera",
                "835f219ce6"
              ],
              "status": "done",
              "evidence": "git 835f219"
            },
            {
              "v": "eb64093",
              "date": "11-10",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.50: mihomo-driver 控制台（9 项菜单 + relay 启停 + 断网预警）",
              "items": [
                "Rushiera",
                "eb64093ef8"
              ],
              "status": "done",
              "evidence": "git eb64093"
            },
            {
              "v": "f52e185",
              "date": "11-10",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.52: 驱动审核通过 + D 档只读 PASS + NAT step1 未闭合",
              "items": [
                "Rushiera",
                "f52e1850b4"
              ],
              "status": "done",
              "evidence": "git f52e185"
            },
            {
              "v": "ef92df7",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.70 compat: short 升级门禁加两道护栏（探过才算 / 无 >4KB 下行）+ 新增 dbg-host --short 与解析对照两个观测位点 + 四处过期纠错",
              "items": [
                "Rushiera",
                "ef92df7d35"
              ],
              "status": "done",
              "evidence": "git ef92df7"
            },
            {
              "v": "85c8f18",
              "date": "11-16",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.74 工程迁入 tools/work/ClashVerge：junction 重建 + 服务 ImagePath 改指 + 引用同帧改",
              "items": [
                "Rushiera",
                "85c8f18a42"
              ],
              "status": "done",
              "evidence": "git 85c8f18"
            },
            {
              "v": "623d768",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 Phase 0: sniffer 协议画像（alpn/path/ech）+ 服务模式部署脚本 + netlog 跟踪面",
              "items": [
                "Rushiera",
                "623d768c6c"
              ],
              "status": "done",
              "evidence": "git 623d768"
            },
            {
              "v": "928a146",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 netlog 工具层入库（#55 处置：白名单放行 *.mjs / *.md，库与数据仍排除）",
              "items": [
                "Rushiera",
                "928a1464f3"
              ],
              "status": "done",
              "evidence": "git 928a146"
            },
            {
              "v": "7c235c7",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 Phase 0: netlog conn 扩列（alpn/path/ech/sniff_source）+ 采集器写入",
              "items": [
                "Rushiera",
                "7c235c7897"
              ],
              "status": "done",
              "evidence": "git 7c235c7"
            },
            {
              "v": "7a1b353",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 Phase 0: probe-schema 库面判据（conn 画像列 + 非空计数）",
              "items": [
                "Rushiera",
                "7a1b3533b3"
              ],
              "status": "done",
              "evidence": "git 7a1b353"
            },
            {
              "v": "5193e9d",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 elevate-swap-kernel: 加 trap（停服务后异常必拉回服务）",
              "items": [
                "Rushiera",
                "5193e9da02"
              ],
              "status": "done",
              "evidence": "git 5193e9d"
            },
            {
              "v": "07d953f",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.78 旁路表加 bypass-scsp-localhost-api（bn765.com → DIRECT）",
              "items": [
                "Rushiera",
                "07d953f62d"
              ],
              "status": "done",
              "evidence": "git 07d953f"
            },
            {
              "v": "53c195b",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 Phase 0: reload-config（payload 通道重载，204 实测）+ 强制嗅探钩子",
              "items": [
                "Rushiera",
                "53c195b61d"
              ],
              "status": "done",
              "evidence": "git 53c195b"
            },
            {
              "v": "e81a353",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.77 Phase 0 验收：接续板更新（ALPN/明文 path 落库 · 服务模式换内核判据）",
              "items": [
                "Rushiera",
                "e81a353a00"
              ],
              "status": "done",
              "evidence": "git e81a353"
            },
            {
              "v": "2030380",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.81 TLS 画像回归解除（phase2 诊断内核：dispatcher 三处 [Sniffer] 日志）+ 补丁集同步（dispatcher patchedSha256 44F8D427）+ netlog 新件（probe-self / logs-reload / probe-logs 登记）；并入 v1.79/v1.80 未提交面（probe-alpn / probe-ech / apply-patches / patches / mihomo v1.19.34 同步）",
              "items": [
                "Rushiera",
                "20303806ee"
              ],
              "status": "done",
              "evidence": "git 2030380"
            },
            {
              "v": "a948962",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.82 QUIC-ALPN（h3）接字段 + ECH 样本 · 补丁集 7 文件（新增 quic_sniffer）",
              "items": [
                "Rushiera",
                "a948962502"
              ],
              "status": "done",
              "evidence": "git a948962"
            },
            {
              "v": "912df4d",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.83 Phase 2 首例：ALPN 规则接入（内核 v1.19.34-phase4 · 补丁集 11 文件 · 目录改名 kernel-patches + mode=create）",
              "items": [
                "Rushiera",
                "912df4d847"
              ],
              "status": "done",
              "evidence": "git 912df4d"
            },
            {
              "v": "1e882e3",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.84 SNIFF-SOURCE 规则接入（内核 v1.19.34-phase5 · 接管面 38→39 · 补丁集 16 文件含测试）",
              "items": [
                "Rushiera",
                "1e882e305e"
              ],
              "status": "done",
              "evidence": "git 1e882e3"
            },
            {
              "v": "c3183d6",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.85 协议层 Phase 2 第三类：FINGERPRINT 规则接入（内核 v1.19.34-phase6）",
              "items": [
                "Rushiera",
                "c3183d6803"
              ],
              "status": "done",
              "evidence": "git c3183d6"
            },
            {
              "v": "0c2cf27",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.86 PATH-REGEX 规则接入（内核 phase7 产物 · 补丁集 22 文件 · 换核待 UAC）",
              "items": [
                "Rushiera",
                "0c2cf27633"
              ],
              "status": "done",
              "evidence": "git 0c2cf27"
            },
            {
              "v": "cd38cfe",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.88 netlog: 连接详情面板 panel.mjs + probe-self --hold（面板值==CLI 值）",
              "items": [
                "Rushiera",
                "cd38cfee7e"
              ],
              "status": "done",
              "evidence": "git cd38cfe"
            },
            {
              "v": "593104f",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.89 阶段：ALPN 分流模板（组生成 + 断言精化 + probe-quic 参数）",
              "items": [
                "Rushiera",
                "593104fdc0"
              ],
              "status": "done",
              "evidence": "git 593104f"
            },
            {
              "v": "c8424da",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.90 Phase3第三项 ECH规则类型：内核phase8 + 补丁集25文件 + 规则生成器/断言器",
              "items": [
                "Rushiera",
                "c8424da8b9"
              ],
              "status": "done",
              "evidence": "git c8424da"
            },
            {
              "v": "62cd25a",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.91 #42 拆块：netlog-both → both-a/both-b（gen-rules 奇偶切 + out-route.table RULE-SET 两行 + README）",
              "items": [
                "Rushiera",
                "62cd25a751"
              ],
              "status": "done",
              "evidence": "git 62cd25a"
            },
            {
              "v": "5894d3c",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.92 Phase3第四项：quota.mjs 流量配额账本（计量落地+主动整形转触发式）+ netlog/README 登记",
              "items": [
                "Rushiera",
                "5894d3cfc2"
              ],
              "status": "done",
              "evidence": "git 5894d3c"
            },
            {
              "v": "435beee",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.93 Phase5四要素代码层：nat-cs 增 --images/--white-file/--ledger（白名单/热更新/台账）+ mode-contract 状态",
              "items": [
                "Rushiera",
                "435beeeb6a"
              ],
              "status": "done",
              "evidence": "git 435beee"
            },
            {
              "v": "bbfb274",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "v1.94 Phase5 #58核销：三消费点明文echo全过，加--seed-target诊断参数+phase5消费点编排脚本",
              "items": [
                "Rushiera",
                "bbfb274dda"
              ],
              "status": "done",
              "evidence": "git bbfb274"
            },
            {
              "v": "0495c6c",
              "date": "11-23",
              "group": "2026-11",
              "lane": "other",
              "title": "快照 2026-11-23 17:35 — mihomo v1.19.34-phase8 构建 + windivert q65 诊断脚本 + Program.cs 改（24f +652/-30）",
              "items": [
                "Rushiera",
                "0495c6cc33"
              ],
              "status": "done",
              "evidence": "git 0495c6c"
            },
            {
              "v": "517beb1",
              "date": "11-27",
              "group": "2026-11",
              "lane": "other",
              "title": "快照 2026-11-27 01:28 — out-route-bypass 路由表 +21/-2（1f）",
              "items": [
                "Rushiera",
                "517beb144f"
              ],
              "status": "done",
              "evidence": "git 517beb1"
            },
            {
              "v": "d5c5a8e",
              "date": "11-27",
              "group": "2026-11",
              "lane": "other",
              "title": "快照 2026-11-27 01:43 — out-route-bypass 表 +7/-2（1f）",
              "items": [
                "Rushiera",
                "d5c5a8e9f3"
              ],
              "status": "done",
              "evidence": "git d5c5a8e"
            },
            {
              "v": "9d47d91",
              "date": "11-30",
              "group": "2026-11",
              "lane": "other",
              "title": "快照 2026-11-30 16:02 — out-route-bypass 表 +7（1f）",
              "items": [
                "Rushiera",
                "9d47d91485"
              ],
              "status": "done",
              "evidence": "git 9d47d91"
            },
            {
              "v": "feb86a1",
              "date": "11-30",
              "group": "2026-11",
              "lane": "other",
              "title": "快照 2026-11-30 16:33 — 新增 reload.mjs + switch-mode.mjs 改（2f +130/-21）",
              "items": [
                "Rushiera",
                "feb86a1235"
              ],
              "status": "done",
              "evidence": "git feb86a1"
            },
            {
              "v": "31f146b",
              "date": "11-30",
              "group": "2026-11",
              "lane": "other",
              "title": "快照 2026-11-30 16:55 — out-route-bypass 表 +12（1f）",
              "items": [
                "Rushiera",
                "31f146bd16"
              ],
              "status": "done",
              "evidence": "git 31f146b"
            },
            {
              "v": "6f6cc1c",
              "date": "12-02",
              "group": "2026-12",
              "lane": "other",
              "title": "v2.03 旁路放行 OneDrive 分享族（bypass-onedrive-share）",
              "items": [
                "Rushiera",
                "6f6cc1c40c"
              ],
              "status": "done",
              "evidence": "git 6f6cc1c"
            },
            {
              "v": "2779581",
              "date": "12-05",
              "group": "2026-12",
              "lane": "other",
              "title": "快照 2026-12-05 00:04 — out-route-bypass 表 +7（1f）",
              "items": [
                "Rushiera",
                "2779581efc"
              ],
              "status": "done",
              "evidence": "git 2779581"
            },
            {
              "v": "9832bff",
              "date": "12-21",
              "group": "2026-12",
              "lane": "other",
              "title": "v2.07 补提交：out-route-bypass 表 +7（bypass-gigafile）",
              "items": [
                "Rushiera",
                "9832bff0ff"
              ],
              "status": "done",
              "evidence": "git 9832bff"
            },
            {
              "v": "8240cd4",
              "date": "12-24",
              "group": "2026-12",
              "lane": "other",
              "title": "v2.10 旁路放行 vk 站族（bypass-vk：vk.ru / vk.com / userapi.com → 三毛机场）",
              "items": [
                "Rushiera",
                "8240cd4bcd"
              ],
              "status": "done",
              "evidence": "git 8240cd4"
            },
            {
              "v": "c25e1e1",
              "date": "12-25",
              "group": "2026-12",
              "lane": "other",
              "title": "v2.11 旁路放行 priceai.cc：新增 bypass-priceai（DOMAIN-SUFFIX,priceai.cc → 三毛机场）",
              "items": [
                "Rushiera",
                "c25e1e164c"
              ],
              "status": "done",
              "evidence": "git c25e1e1"
            },
            {
              "v": "32e8beb",
              "date": "12-25",
              "group": "2026-12",
              "lane": "other",
              "title": "v2.12 旁路放行 chatgpt.com（bypass-chatgpt：chatgpt.com + chat.openai.com 两后缀）",
              "items": [
                "Rushiera",
                "32e8beb2fe"
              ],
              "status": "done",
              "evidence": "git 32e8beb"
            },
            {
              "v": "3ad416f",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v2.13 旁路放行 greasyfork.org（bypass-greasyfork：DOMAIN-SUFFIX,greasyfork.org → 三毛机场）",
              "items": [
                "Rushiera",
                "3ad416f92d"
              ],
              "status": "done",
              "evidence": "git 3ad416f"
            }
          ]
        }
      ]
    }
  ]
};
