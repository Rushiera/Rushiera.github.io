window.ARCH = {
  "meta": {
    "project": "KkFetch",
    "title": "KkFetch 提交时间线",
    "sub": "38 次提交 · 2026-11 → 2027-01",
    "ver": "abc4d32",
    "updated": "2027-01-02",
    "contract": {
      "views": [
        "git"
      ]
    },
    "repo": "D:\\Mau\\WorkSpace\\KkFetch",
    "sources": [
      {
        "label": "数据源：git log（--reverse，含提交人）",
        "path": "D:\\Mau\\WorkSpace\\KkFetch (branch main)"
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
              "v": "5f846ce",
              "date": "11-09",
              "group": "2026-11",
              "lane": "other",
              "title": "KkFetch: fallback repo initial commit",
              "items": [
                "Rushiera",
                "5f846ce564"
              ],
              "status": "done",
              "evidence": "git 5f846ce"
            },
            {
              "v": "aac9d47",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.35: AngleSharp 1.10.2 升级与重发布（含 v0.34 robots 门）",
              "items": [
                "Rushiera",
                "aac9d4794e"
              ],
              "status": "done",
              "evidence": "git aac9d47"
            },
            {
              "v": "ab26237",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.36 · 面板徽标三段 / 再提及判据 / 帖子榜最后贴文 / 折叠 / 排版（改造前基线）",
              "items": [
                "Rushiera",
                "ab26237f6c"
              ],
              "status": "done",
              "evidence": "git ab26237"
            },
            {
              "v": "1ee2e56",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.37.1 · 三层程序集 + 进程内热重载（pid 不变）+ 撤写接口 token 门禁 + 单实例复用 + 外置单页（刷新生效）",
              "items": [
                "Rushiera",
                "1ee2e56ac8"
              ],
              "status": "done",
              "evidence": "git 1ee2e56"
            },
            {
              "v": "19f0cde",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "0.37.2 gofile 等待上限 6s→15s + 回执诊断按轮重置；.gitignore 修 web/ 误伤（补入 Core/Web 源码 5 件）；清 .old 产物与生成物",
              "items": [
                "Rushiera",
                "19f0cde35b"
              ],
              "status": "done",
              "evidence": "git 19f0cde"
            },
            {
              "v": "a6935bb",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "acs-surface 运行态摘出：state.json / port.txt / logs/current.log 退出索引（结构件 server.mjs / surface.config.json / state.schema.json 保留；probe.txt / attach.state.json 已由 19f0cde 摘出）",
              "items": [
                "Rushiera",
                "a6935bbb94"
              ],
              "status": "done",
              "evidence": "git a6935bb"
            },
            {
              "v": "98fb6fa",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "ACS 自述面 ignore 细化：结构件 3 件白名单放行，运行态仍忽略（2026-11-12 v0.64.1 轮）",
              "items": [
                "Rushiera",
                "98fb6fadf8"
              ],
              "status": "done",
              "evidence": "git 98fb6fa"
            },
            {
              "v": "c791ba2",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.38.2: gofile直接下载（下载器/串行闸/前置探测/unreachable熔断）",
              "items": [
                "Rushiera",
                "c791ba2911"
              ],
              "status": "done",
              "evidence": "git c791ba2"
            },
            {
              "v": "f59653f",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.39.0 gofile 取直链内建（CDP 驱动独立 profile 无头浏览器）· 油猴路径退役（脚本/端点/回执删除）· 判重补齐 · 打开链路改 settle 节奏",
              "items": [
                "Rushiera",
                "f59653f354"
              ],
              "status": "done",
              "evidence": "git f59653f"
            },
            {
              "v": "8cd1a83",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.37.2 宿主：影子副本目录自动清理（启动/换核后保留当前+最近 5 个，dry-run 摘要落 data/run/prune.log）+ 修「核心退出码 3 被误当重启信号」的无限拉起循环",
              "items": [
                "Rushiera",
                "8cd1a83831"
              ],
              "status": "done",
              "evidence": "git 8cd1a83"
            },
            {
              "v": "845c4d2",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.40.0 · gofile 嵌套文件夹递归展开 + skipped 上报",
              "items": [
                "Rushiera",
                "845c4d2182"
              ],
              "status": "done",
              "evidence": "git 845c4d2"
            },
            {
              "v": "87b46b1",
              "date": "12-05",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.41.0 MEGA 批量下载：多出口调度 + 匿名客户端 megalib（tools/mega-dl，仅脚本）",
              "items": [
                "Rushiera",
                "87b46b1b3b"
              ],
              "status": "done",
              "evidence": "git 87b46b1"
            },
            {
              "v": "92e3b4b",
              "date": "12-05",
              "group": "2026-12",
              "lane": "other",
              "title": "快照 2026-12-05 08:44 — KkFetch.Core 改 + mega-dl 工具 9 件 + gofile browser/server 改（15f +1241/-95）",
              "items": [
                "Rushiera",
                "92e3b4b1fd"
              ],
              "status": "done",
              "evidence": "git 92e3b4b"
            },
            {
              "v": "ea8f95b",
              "date": "12-05",
              "group": "2026-12",
              "lane": "other",
              "title": "快照 2026-12-05 23:48 — tools/gofile-dl 新目录 17 件（download/audit/breakdown…）（17f +2307）",
              "items": [
                "Rushiera",
                "ea8f95bc07"
              ],
              "status": "done",
              "evidence": "git ea8f95b"
            },
            {
              "v": "3c4057b",
              "date": "12-10",
              "group": "2026-12",
              "lane": "other",
              "title": "快照 2026-12-10 03:14 — egress.py 新增 + gocdp/run_download 改（3f +358/-24）",
              "items": [
                "Rushiera",
                "3c4057b110"
              ],
              "status": "done",
              "evidence": "git 3c4057b"
            },
            {
              "v": "c8fc8f6",
              "date": "12-14",
              "group": "2026-12",
              "lane": "other",
              "title": "快照 2026-12-14 14:30 — catbox/gofile 下载探针与 fix_xj_one 等 9 件（9f +651/-2）",
              "items": [
                "Rushiera",
                "c8fc8f6cb2"
              ],
              "status": "done",
              "evidence": "git c8fc8f6"
            },
            {
              "v": "66862ee",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.9 gofile 自动下载 auto_gofile.py：≤4GiB 放行 · 兜不住不标访问",
              "items": [
                "Rushiera",
                "66862ee1d9"
              ],
              "status": "done",
              "evidence": "git 66862ee"
            },
            {
              "v": "5d09380",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.10 面板：链接表上方自动下载块（状态 / 速度 / 线程 1 串行）",
              "items": [
                "Rushiera",
                "5d093802a6"
              ],
              "status": "done",
              "evidence": "git 5d09380"
            },
            {
              "v": "6930500",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.11 面板 auto-dl 块：探明统计 ≤4G/>4G/未解析 · /api/gofile/stats",
              "items": [
                "Rushiera",
                "6930500253"
              ],
              "status": "done",
              "evidence": "git 6930500"
            },
            {
              "v": "c8ad99f",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.12 面板 auto-dl 块「详细」按钮 + /api/gofile/detail（未访问逐链接文件清单快照）",
              "items": [
                "Rushiera",
                "c8ad99f50e"
              ],
              "status": "done",
              "evidence": "git c8ad99f"
            },
            {
              "v": "16d8253",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.13 服务内自动下载（AutoDownload）+ 8 段并发（DownloadSegmentedAsync · 429 重试）",
              "items": [
                "Rushiera",
                "16d8253b0d"
              ],
              "status": "done",
              "evidence": "git 16d8253"
            },
            {
              "v": "876ace3",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.14 面板自动下载块改版：统计卡 + 未访问逐条原因 + 进度条",
              "items": [
                "Rushiera",
                "876ace3df3"
              ],
              "status": "done",
              "evidence": "git 876ace3"
            },
            {
              "v": "ab74d45",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.14 自动下载卡文案按 SITES 参数化（加盘零改渲染）",
              "items": [
                "Rushiera",
                "ab74d4560d"
              ],
              "status": "done",
              "evidence": "git ab74d45"
            },
            {
              "v": "3152e6b",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.15 自动下载块：大于4G · <4 文件默认展开 · 文件夹状态 · rereview 未知→待人工复核 · 未知结构 pushSkip",
              "items": [
                "Rushiera",
                "3152e6bcfa"
              ],
              "status": "done",
              "evidence": "git 3152e6b"
            },
            {
              "v": "88cd56b",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.16 自动下载块：大于4G / 待人工复核 统计卡可点 → 弹窗列链接清单",
              "items": [
                "Rushiera",
                "88cd56beca"
              ],
              "status": "done",
              "evidence": "git 88cd56b"
            },
            {
              "v": "ff64a92",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.17 五盘账本 stats/detail（mega/pixeldrain/buzzheavier/catbox）+ 合计>4GiB 口径 + 下载车道并行 + pixeldrain 下载",
              "items": [
                "Rushiera",
                "ff64a92664"
              ],
              "status": "done",
              "evidence": "git ff64a92"
            },
            {
              "v": "100559f",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.18 mega 自动下载接入（MegaClient API+AES-CTR）· 自动标访问复核台账 · pixeldrain 403 退避（3 段）",
              "items": [
                "Rushiera",
                "100559f508"
              ],
              "status": "done",
              "evidence": "git 100559f"
            },
            {
              "v": "c833093",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.19 大件拍板：download.dir → H:/KkFetchDl（D 余 192 GB 不够 405 GiB）",
              "items": [
                "Rushiera",
                "c8330931cc"
              ],
              "status": "done",
              "evidence": "git c833093"
            },
            {
              "v": "f138366",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.20 大件撤回：download.dir 回 data/dl · 面板 auto-dl 块显示下载目录（#adl-dir）",
              "items": [
                "Rushiera",
                "f1383660d1"
              ],
              "status": "done",
              "evidence": "git f138366"
            },
            {
              "v": "eb420ee",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.22 下载完成移入 data/dl/complete/（同名 (1) 起 · 判重含 complete）",
              "items": [
                "Rushiera",
                "eb420ee675"
              ],
              "status": "done",
              "evidence": "git eb420ee"
            },
            {
              "v": "bbb0c3a",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.22.1 data/dl 旧 tracked 文件 __down 随补搬移入 complete（删旧路径）",
              "items": [
                "Rushiera",
                "bbb0c3a5d0"
              ],
              "status": "done",
              "evidence": "git bbb0c3a"
            },
            {
              "v": "983240e",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.23 面板自动下载：开始/暂停切换（setting 跨重启保留）+ 重试隔离 + 隔离统计卡 + /api/autodl/* + 进度 autodl_paused",
              "items": [
                "Rushiera",
                "983240e4c0"
              ],
              "status": "done",
              "evidence": "git 983240e"
            },
            {
              "v": "4cc1e3e",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.24 MEGA 多出口下载（egress_ports 端口池 · 509/慢口换口 Range 续传）+ 错误码单数字判读修复 + probe_all 一键探明",
              "items": [
                "Rushiera",
                "4cc1e3e5af"
              ],
              "status": "done",
              "evidence": "git 4cc1e3e"
            },
            {
              "v": "5a66d41",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.24 MEGA 慢口阈值 2 MB/30 s · 端口池耗尽回落默认出口",
              "items": [
                "Rushiera",
                "5a66d41473"
              ],
              "status": "done",
              "evidence": "git 5a66d41"
            },
            {
              "v": "9421fae",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.25 buzzheavier 下载脚本 download.py（headed Chrome 过 CF → CDP 点下载 → complete → 标访问）",
              "items": [
                "Rushiera",
                "9421fae616"
              ],
              "status": "done",
              "evidence": "git 9421fae"
            },
            {
              "v": "12d944a",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.44.26 再提及差量设计落盘（ccbp 档案 todo #27 · design §7.2）· 工程无代码改动",
              "items": [
                "Rushiera",
                "12d944a13e"
              ],
              "status": "done",
              "evidence": "git 12d944a"
            },
            {
              "v": "290d46e",
              "date": "01-01",
              "group": "2027-01",
              "lane": "other",
              "title": "v0.44.27 大于4G 弹窗勾选放行（全选 + 下载放行 / 取消放行）· /api/<site>/approve",
              "items": [
                "Rushiera",
                "290d46ec83"
              ],
              "status": "done",
              "evidence": "git 290d46e"
            },
            {
              "v": "abc4d32",
              "date": "01-01",
              "group": "2027-01",
              "lane": "other",
              "title": "v0.44.28 大于4G 弹窗勾选显示合计大小（已选 N / M · 合计 X）",
              "items": [
                "Rushiera",
                "abc4d32523"
              ],
              "status": "done",
              "evidence": "git abc4d32"
            }
          ]
        }
      ]
    }
  ]
};
