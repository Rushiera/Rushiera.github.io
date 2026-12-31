window.ARCH = {
  "meta": {
    "project": "Mau",
    "title": "Mau 提交时间线",
    "sub": "149 次提交 · 2026-11 → 2026-12",
    "ver": "34a1e86",
    "updated": "2026-12-31",
    "contract": {
      "views": [
        "git"
      ]
    },
    "repo": "D:\\Mau\\WorkSpace\\Mau",
    "sources": [
      {
        "label": "数据源：git log（--reverse，含提交人）",
        "path": "D:\\Mau\\WorkSpace\\Mau (branch RushieraChange)"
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
              "v": "af6e89c",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "CatHome5: 兜底仓首提交（0.23.3 · P3-b 尾部后）",
              "items": [
                "Rushiera",
                "af6e89caad"
              ],
              "status": "done",
              "evidence": "git af6e89c"
            },
            {
              "v": "f6fb62d",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "0.23.3: 修 toolset e2e 异步导线时序（test-only）",
              "items": [
                "Rushiera",
                "f6fb62da6d"
              ],
              "status": "done",
              "evidence": "git f6fb62d"
            },
            {
              "v": "064aa1f",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "0.23.3: p3b-1 ViewStore.CopyFrom（fork 播种，零接线）",
              "items": [
                "Rushiera",
                "064aa1f319"
              ],
              "status": "done",
              "evidence": "git 064aa1f"
            },
            {
              "v": "9c9dbab",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.23.4: info 内置 db 段",
              "items": [
                "Rushiera",
                "9c9dbab07d"
              ],
              "status": "done",
              "evidence": "git 9c9dbab"
            },
            {
              "v": "48956b4",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "0.23.4: Mau-Go S1.6/S1.7 侦察报告（20 组语料映射 + 5 分部行数 + 第 2 轮复核）",
              "items": [
                "Rushiera",
                "48956b437e"
              ],
              "status": "done",
              "evidence": "git 48956b4"
            },
            {
              "v": "1c6ae5c",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.24.0: TempToolCat + llm probe + d-2 九条条件路由 + cs-format 桥侧修复",
              "items": [
                "Rushiera",
                "1c6ae5cff6"
              ],
              "status": "done",
              "evidence": "git 1c6ae5c"
            },
            {
              "v": "4287034",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.25.0: D3 宿主内自更新链（闸门·接力·回执注入）+ full/incr/host 三档实机全取证",
              "items": [
                "Rushiera",
                "428703456c"
              ],
              "status": "done",
              "evidence": "git 4287034"
            },
            {
              "v": "f08022a",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.0: P5 外壳三件——托盘常驻 / 开机自启 / CLI 双写 + --run 单指令模式",
              "items": [
                "Rushiera",
                "f08022aa00"
              ],
              "status": "done",
              "evidence": "git f08022a"
            },
            {
              "v": "8aedca3",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.1: csbridge 部署自持——deploy prepare 收集桥产物（--csbridge / 缺失出声跳过）+ 部署实例走桥实测",
              "items": [
                "Rushiera",
                "8aedca327a"
              ],
              "status": "done",
              "evidence": "git 8aedca3"
            },
            {
              "v": "7464fd5",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.2: 轮末总结服务接线——SVC/LLMSimpleRequest 全链（发单 / 每帧回收 / roundsummary 块 ts=roundsum+1）+ OA RemoveByOwner + 6 例单测；实机一单全链 + a4 153 / p3c 973327·973597 零回退",
              "items": [
                "Rushiera",
                "7464fd552b"
              ],
              "status": "done",
              "evidence": "git 7464fd5"
            },
            {
              "v": "3b77372",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.3: 视图实时面（c-5）接线——SetLive 三态（thinksse/replysse/toolrun）+ sealReasonStream 实装 + enterPhase leaveThink 收口 + refreshToolLive 投影；5 例单测；实机三轮 data-live 采样 + 视图落盘回读；a4 153 / p3c 973327·973597 零回退",
              "items": [
                "Rushiera",
                "3b7737252f"
              ],
              "status": "done",
              "evidence": "git 3b77372"
            },
            {
              "v": "92b65e6",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.4: 工具轮间隙文本（c-8）接线——pumpLlm 工具分支 AppendGapText（C# ChatSession.cs:2888-2892 口径：OnAssistantToolCalls 之后 / sealReasonStream 之前，空文本不写）+ gaptext_test.go 2 例；门禁 34 项绿；a4 153/13/7 与 p3c 973327·973597 零回退；实机 gap_text 块落盘于 toolcard 之前",
              "items": [
                "Rushiera",
                "92b65e6133"
              ],
              "status": "done",
              "evidence": "git 92b65e6"
            },
            {
              "v": "929481b",
              "date": "11-12",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.5: P3-c c-2 内置补全（pack/sleep/timer）+ 延迟队列 + 包数据面——门禁 34 项绿；a4 153/13/7 与 p3c 973327/973597 零回退；实机 sleep（durMs 1999）+ timer（delays.json 非空→systemautomessage source=timer）+ pack（10 件/66909 字符）全链取证",
              "items": [
                "Rushiera",
                "929481b022"
              ],
              "status": "done",
              "evidence": "git 929481b"
            },
            {
              "v": "b3f66a3",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "commit CatHome5",
              "items": [
                "Rushiera",
                "b3f66a3f49"
              ],
              "status": "done",
              "evidence": "git b3f66a3"
            },
            {
              "v": "ad57622",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.26.7 指令路由全表（c-6）：cat.* 单猫族对齐 + delay.* 全族",
              "items": [
                "Rushiera",
                "ad57622ff9"
              ],
              "status": "done",
              "evidence": "git ad57622"
            },
            {
              "v": "e52bc03",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.26.8 · P3-c 尾部 c-3：端点探活 + 故障转移（P3-c 全项收口）",
              "items": [
                "Rushiera",
                "e52bc03a33"
              ],
              "status": "done",
              "evidence": "git e52bc03"
            },
            {
              "v": "950bea4",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "Mau-Go 0.1.18: P4 余 17 条前 9 件（OA 增量 5 + DATA/SELF/LOG 4）——积木表 84 件；门禁 34 行绿",
              "items": [
                "Rushiera",
                "950bea4253"
              ],
              "status": "done",
              "evidence": "git 950bea4"
            },
            {
              "v": "33e56f9",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "Mau-Go 0.1.20: P4 余 8 条收口（LLM 流式 5 + TEST 3）——DataBox.Remove 原语 + 段盒四键 + 组合根 LLMStream 适配器 + Log 接线；积木 97 件；门禁 34 行绿；check-l3 PASS",
              "items": [
                "Rushiera",
                "33e56f9c28"
              ],
              "status": "done",
              "evidence": "git 33e56f9"
            },
            {
              "v": "6931e16",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.8: Mau-Go 0.1.21 GROUP 八件收口（105/105，GroupCat 解锁）",
              "items": [
                "Rushiera",
                "6931e16a78"
              ],
              "status": "done",
              "evidence": "git 6931e16"
            },
            {
              "v": "5102fd5",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.26.9: CHANGELOG 补记轮（llm 流式五件 + GROUP 八件）——版本单点升 0.26.9",
              "items": [
                "Rushiera",
                "5102fd5849"
              ],
              "status": "done",
              "evidence": "git 5102fd5"
            },
            {
              "v": "2e0d574",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.27.0: p4-3 组订阅自动转发（GroupAutoForward）——1 秒节流巡检 + 静默窗口到期逐订阅者汇总注入 + 游标推进（对齐 C# GroupAutoForward.cs；含 5 例单测）",
              "items": [
                "Rushiera",
                "2e0d574260"
              ],
              "status": "done",
              "evidence": "git 2e0d574"
            },
            {
              "v": "555314d",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.28.0: p3b-2 顶尾补差接线（reconcileViewOnLoad：AppendTailMissing + 对账抽样 5 条；含 AuditEntries 单测）",
              "items": [
                "Rushiera",
                "555314d032"
              ],
              "status": "done",
              "evidence": "git 555314d"
            },
            {
              "v": "e9e4682",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.29.0: d-1 多猫面第一段（多猫存储面 + cat.* 全族指令面 + 启动扫描 + 运行态分离）",
              "items": [
                "Rushiera",
                "e9e46821e8"
              ],
              "status": "done",
              "evidence": "git e9e4682"
            },
            {
              "v": "852b15e",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.30.0: d-1a 组轻宿主 + d-1b 每猫独立对话端口（hostinstance 装配面）",
              "items": [
                "Rushiera",
                "852b15e005"
              ],
              "status": "done",
              "evidence": "git 852b15e"
            },
            {
              "v": "40012c7",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.31.0: d-1c 管理面多猫编辑（cat-config / cat-detail 按猫寻址 + Deps SessionFor/CatLookup 双钩子）",
              "items": [
                "Rushiera",
                "40012c7f91"
              ],
              "status": "done",
              "evidence": "git 40012c7"
            },
            {
              "v": "9d15658",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.32.0: d-1 尾部——每猫端口 Chat / cat.chat 自动挂载（AutoMountForCat）+ cat.cfg 缺省 mountAuto/projectMountExpert=true",
              "items": [
                "Rushiera",
                "9d15658863"
              ],
              "status": "done",
              "evidence": "git 9d15658"
            },
            {
              "v": "397764c",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.33.0: inject/auto per-cat 写面 + 每猫端口 inject 三件",
              "items": [
                "Rushiera",
                "397764c055"
              ],
              "status": "done",
              "evidence": "git 397764c"
            },
            {
              "v": "2c2e6f1",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "v0.34.0: CH4 1.8.265/266 管理面板对齐（全跟随三键 + cat.cfg.set 三分支 + catcfg.tplbroadcast + cat-default 15 字段 + 新猫 follow 初值）",
              "items": [
                "Rushiera",
                "2c2e6f1e13"
              ],
              "status": "done",
              "evidence": "git 2c2e6f1"
            },
            {
              "v": "8a221ee",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.35.0: 重启链双硬化（重复实例检测 + 自启前检）",
              "items": [
                "Rushiera",
                "8a221eeaf0"
              ],
              "status": "done",
              "evidence": "git 8a221ee"
            },
            {
              "v": "de415b8",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.35.0: 源码默认版本号同步 0.35.0",
              "items": [
                "Rushiera",
                "de415b84be"
              ],
              "status": "done",
              "evidence": "git de415b8"
            },
            {
              "v": "1f62579",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.0: relaunch 段1b 同目录残留实例清扫（KillHostsInDirectory 等价物）——优雅关 2s → 强杀 3s → settle 1s，结果进报告 step；两负例实机",
              "items": [
                "Rushiera",
                "1f62579b01"
              ],
              "status": "done",
              "evidence": "git 1f62579"
            },
            {
              "v": "de84d65",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.1: 默认猫独立对话端口（面板「打开对话」落回管理页修复）+ 视图取帧单点",
              "items": [
                "Rushiera",
                "de84d65530"
              ],
              "status": "done",
              "evidence": "git de84d65"
            },
            {
              "v": "49c78aa",
              "date": "11-13",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.2 受控根猫级隔离：enabledRoots 语义对齐 C#（空=仅常驻根）+ 每猫文件服务 + cat.roots 审计 + rootsEffective 读面",
              "items": [
                "Rushiera",
                "49c78aaff1"
              ],
              "status": "done",
              "evidence": "git 49c78aa"
            },
            {
              "v": "0d98b85",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.2 Go 主仓切换：基线参考区 /raw/ 与 C# 历史备份不入库（2026-11-14 Mau 仓 = Go CAT5 / Mau-Go + CatHome5）",
              "items": [
                "Rushiera",
                "0d98b85c52"
              ],
              "status": "done",
              "evidence": "git 0d98b85"
            },
            {
              "v": "04a7d15",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.2 README 重写：仓库首页按 ACS 格式（定位 blockquote + 双区块 + 坐标系 + 面结构 + 现状 + 路线 + 文档索引 + 邻居分工；施工版记录保留于 raw/cathome5 与 git 历史）",
              "items": [
                "Rushiera",
                "04a7d15d02"
              ],
              "status": "done",
              "evidence": "git 04a7d15"
            },
            {
              "v": "2e7466a",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.3 修「停止本轮」不生效：每猫端口 cat.pause / cat.continue 无参形式按本地猫控执行（对齐 C# InputRoutes RoutePause/RouteContinue + LocalCatControlOnly）；主入口裸形式仍归管理族报用法；带 key 形式不受影响；+1 单测",
              "items": [
                "Rushiera",
                "2e7466acbf"
              ],
              "status": "done",
              "evidence": "git 2e7466a"
            },
            {
              "v": "79f46b0",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.3 修面板「重启宿主」不生效：重启 target 为空时回落当前实例所在目录（无 mauout5 根的实例此前一律报「缺少目标运行区」撤销重启态）",
              "items": [
                "Rushiera",
                "79f46b0d57"
              ],
              "status": "done",
              "evidence": "git 79f46b0"
            },
            {
              "v": "971f58e",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.4 部署链硬化 + intent 部署结论 + host-* 执行面分派",
              "items": [
                "Rushiera",
                "971f58e0c6"
              ],
              "status": "done",
              "evidence": "git 971f58e"
            },
            {
              "v": "e57630c",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.6 会话回滚落地：session.rollback（前文截断 / 视图截断 / Note 清空 / 会话重置同批；默认猫与每猫端口同实现）+ 前端节点按钮按回执提示；补 0.36.5 漏定义 contextPatrolInterval（工作区编译缺口）",
              "items": [
                "Rushiera",
                "e57630c27e"
              ],
              "status": "done",
              "evidence": "git e57630c"
            },
            {
              "v": "61f03ae",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.7 技术债清偿：部署链坐标 / 前文巡检接线 / 注入清单口径",
              "items": [
                "Rushiera",
                "61f03ae748"
              ],
              "status": "done",
              "evidence": "git 61f03ae"
            },
            {
              "v": "17fb0da",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.7 csbridge 源回落：flag > repo 产物 > 运行区现有",
              "items": [
                "Rushiera",
                "17fb0daa69"
              ],
              "status": "done",
              "evidence": "git 17fb0da"
            },
            {
              "v": "14df672",
              "date": "11-14",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 视觉通道自动回避：请求体预算 3MB 按张摘图 / 图片通道降级 60s / image-analyze 熔断 + 自动降分辨率 / 续跑封顶",
              "items": [
                "Rushiera",
                "14df672b6e"
              ],
              "status": "done",
              "evidence": "git 14df672"
            },
            {
              "v": "6c9cb37",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 单行 JSON 限幅：text-read_lines / between 补 20000 字符上限",
              "items": [
                "Rushiera",
                "6c9cb37f37"
              ],
              "status": "done",
              "evidence": "git 6c9cb37"
            },
            {
              "v": "89169ba",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 全节点回滚 + 编辑：任意节点切点 / 编辑内容 / 编辑并回滚（editrewind）",
              "items": [
                "Rushiera",
                "89169ba9d8"
              ],
              "status": "done",
              "evidence": "git 89169ba"
            },
            {
              "v": "66b0bd3",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8（重启链彻底解决）：服务清扫 + 切换前复扫 + rename 归因 + intent 单一来源 + 重启前置检查 + proc cwd 修复 + 两次全链验收",
              "items": [
                "Rushiera",
                "66b0bd31d8"
              ],
              "status": "done",
              "evidence": "git 66b0bd3"
            },
            {
              "v": "ee4ce2b",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 前文防爆四项（入前文限幅 / 请求体超限拒发 / pack 与 http 上限）· 未部署",
              "items": [
                "Rushiera",
                "ee4ce2b72c"
              ],
              "status": "done",
              "evidence": "git ee4ce2b"
            },
            {
              "v": "796e583",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 G23 图片回执可见性：image-inject 回执带预算提示 + 请求体预算摘图时向会话推 systemauto（Client.OnImagesDropped，张数不变不重复刷）；vision_test 的 want 改用共享常量",
              "items": [
                "Rushiera",
                "796e5832f1"
              ],
              "status": "done",
              "evidence": "git 796e583"
            },
            {
              "v": "0b55ee6",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8: think 持久化 + 暂停保留（离开 think 态即落 reason 块 / 不写 live empty / 暂停保留已生成内容 / 纯思考轮不重试）",
              "items": [
                "Rushiera",
                "0b55ee61e6"
              ],
              "status": "done",
              "evidence": "git 0b55ee6"
            },
            {
              "v": "1b211c8",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 思考流上移 + 暂停落前文：sealReasonStream 落块后 live 归空（防同段双份）；纯思考暂停落 assistant(content=\"\")+reasoning（继续时带上一段思考）；OnAssistantTextWith 空 content 不派生 text 块",
              "items": [
                "Rushiera",
                "1b211c8700"
              ],
              "status": "done",
              "evidence": "git 1b211c8"
            },
            {
              "v": "97a041d",
              "date": "11-15",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 视图全档回滚/编辑 + 回滚截断修复（v9）",
              "items": [
                "Rushiera",
                "97a041d641"
              ],
              "status": "done",
              "evidence": "git 97a041d"
            },
            {
              "v": "a0d966b",
              "date": "11-16",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 复活猫 B 方案：cacheKey 项目级缓存域（宿主 5 处 + 面板 + 验收 a–d 全过）",
              "items": [
                "Rushiera",
                "a0d966bb3e"
              ],
              "status": "done",
              "evidence": "git a0d966b"
            },
            {
              "v": "202c3ff",
              "date": "11-16",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 G32 incr 重启假绿修复：自启判据按切换时刻分界（CreatedAt 取证 / 陈旧清退 / 复扫接手 / 自启自检）",
              "items": [
                "Rushiera",
                "202c3ff6d0"
              ],
              "status": "done",
              "evidence": "git 202c3ff"
            },
            {
              "v": "6f59fbe",
              "date": "11-16",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 BrowserCat 三修与依赖探针 flaky 修复入库（已部署件；mountintent 注释更正）",
              "items": [
                "Rushiera",
                "6f59fbe472"
              ],
              "status": "done",
              "evidence": "git 6f59fbe"
            },
            {
              "v": "8f218b2",
              "date": "11-16",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.8 部署链黑框修复：控制台子进程统一 CREATE_NO_WINDOW + TestSpawnHidesConsole 门禁",
              "items": [
                "Rushiera",
                "8f218b2a1a"
              ],
              "status": "done",
              "evidence": "git 8f218b2"
            },
            {
              "v": "6310eb2",
              "date": "11-16",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9: 排空闸门（重启冻结新工作 + 等在途 OA 跑完；G34 误诊纠正为 owner 号段碰撞）",
              "items": [
                "Rushiera",
                "6310eb2017"
              ],
              "status": "done",
              "evidence": "git 6310eb2"
            },
            {
              "v": "a8aa47a",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 建猫链提速：指令回执带 result + 挂载回执带 rebuilt（单只 2.85s→0.18s）",
              "items": [
                "Rushiera",
                "a8aa47a316"
              ],
              "status": "done",
              "evidence": "git a8aa47a"
            },
            {
              "v": "b7af203",
              "date": "11-17",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 多猫跟随自动独立 + 零工具语义（toolsEmpty / 模板未变不广播 / 注入报告无工具段）",
              "items": [
                "Rushiera",
                "b7af203bd9"
              ],
              "status": "done",
              "evidence": "git b7af203"
            },
            {
              "v": "986039b",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9（项目挂载三档：普通/专家/精通 + skill 仅本目录 + 精通显示+k）——CatCfg.projectMountLevel 三档 + ResolveMountLevel 读面单点；buildInjectListWithMount 三档（普通 L3 readme / 专家整目录 / 精通 L3 递归全文件 + skill package 本目录 35 件）；expandSpecFilesFlat 仅本目录不递归；measureMountExtraBytes + mountLevelText 三档 +k；MountModeText normal/expert/master；注入报告/preview 加 mountLevel；前端 inject-report.js 三档循环按钮 + irExtraK + 精通 +k；兼容旧 expert 布尔。go test 21 包 + vitest 34 文件/511 例全绿，两轮部署真链路已验",
              "items": [
                "Rushiera",
                "986039be45"
              ],
              "status": "done",
              "evidence": "git 986039b"
            },
            {
              "v": "66726b9",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9（配置页挂载设置全局默认 mount.level）——新增 host/config/mountlevel.go 全局回落投影（atomic）；ResolveMountLevel 优先级改为每猫显式→全局 mount.level→兼容位；SetChecked 即时投影 + 启动 SyncDefaultMountLevelFromStore；Entry/configItem 下发 values 支持枚举配置通用下拉。go test 21 包 + vitest 35 文件/515 例全绿；真链路四绿（配置页下拉位置/写盘落值/preview 档位随全局变）",
              "items": [
                "Rushiera",
                "66726b92c8"
              ],
              "status": "done",
              "evidence": "git 66726b9"
            },
            {
              "v": "4b5b5be",
              "date": "11-18",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9（max_tokens 去掉 131072 硬上界——填多少传多少，真实上限交服务端）：client.go 删 maxMaxTokens 常量、maxTokens() 判据放宽为 parsed>0（defaultMaxTokens 保留作空值兜底）；新增 TestClient_MaxTokensUnbounded 与 TestConfigPostMaxTokensUnbounded。go build/vet/gofmt/test 21 包全绿；deploy prepare 9 步绿 + restart-incr 落地，实测填 255000 成功",
              "items": [
                "Rushiera",
                "4b5b5be0ea"
              ],
              "status": "done",
              "evidence": "git 4b5b5be"
            },
            {
              "v": "85907e4",
              "date": "11-19",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 放开纯文本请求体3MB本地拒发：CONTEXT_TOO_LARGE取消，3MB只约束图片预算",
              "items": [
                "Rushiera",
                "85907e4c2d"
              ],
              "status": "done",
              "evidence": "git 85907e4"
            },
            {
              "v": "cd40397",
              "date": "11-20",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 部署链目录收敛（11-19 轮补提交）：relay 副本收进 staging/_relay + full 链 resolveGo 补 tools/bench/go 候选 + copyTreeSkip 排除 _relay",
              "items": [
                "Rushiera",
                "cd40397c38"
              ],
              "status": "done",
              "evidence": "git cd40397"
            },
            {
              "v": "160e0eb",
              "date": "11-20",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 挂载档位固化修复：applyMountLevel 三判据（挂载/取消挂载不再写每猫显式档 · level:0 清除跟随全局）+ 三层解析面 level:0 语义 + 5 例单测（真链路：7 猫清成跟随全局，grep projectMountLevel 0 命中）",
              "items": [
                "Rushiera",
                "160e0eb9cd"
              ],
              "status": "done",
              "evidence": "git 160e0eb"
            },
            {
              "v": "bdae6b1",
              "date": "11-20",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 Go 时代升级候选池文档入库（11-15 产物：三条链路事实 + 候选清单）",
              "items": [
                "Rushiera",
                "bdae6b1dc6"
              ],
              "status": "done",
              "evidence": "git bdae6b1"
            },
            {
              "v": "6d02739",
              "date": "11-20",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 对话附件双链路：图片包裹组装接线 + 全类型文件 B 档（chat-files/cache-file/[file-open] + 前端 📎/拖拽/粘贴）",
              "items": [
                "Rushiera",
                "6d02739281"
              ],
              "status": "done",
              "evidence": "git 6d02739"
            },
            {
              "v": "c45f2ee",
              "date": "11-20",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 会话级临时模型：关页重进保留、session.new 重置（Session.Rebuild 清覆盖 + modelOverrideHook 同步请求面 + 前端页载只读对账）",
              "items": [
                "Rushiera",
                "c45f2eee10"
              ],
              "status": "done",
              "evidence": "git c45f2ee"
            },
            {
              "v": "1f1e03f",
              "date": "11-21",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9（图片预算降分辨率：超 3 MB 先缩图保内容，摘图退为兜底）",
              "items": [
                "Rushiera",
                "1f1e03f0c7"
              ],
              "status": "done",
              "evidence": "git 1f1e03f"
            },
            {
              "v": "b5a964e",
              "date": "11-21",
              "group": "2026-11",
              "lane": "other",
              "title": "0.36.9 CPU 空闲占用根治：contextChars 改增量累加器（2.49 核 → 0.04 核）",
              "items": [
                "Rushiera",
                "b5a964e952"
              ],
              "status": "done",
              "evidence": "git b5a964e"
            },
            {
              "v": "c6f7453",
              "date": "12-03",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 定时面板：跨猫 delay 指令按本猫执行 + 孤儿循环清理 + delay.content",
              "items": [
                "Rushiera",
                "c6f7453309"
              ],
              "status": "done",
              "evidence": "git c6f7453"
            },
            {
              "v": "83d4d45",
              "date": "12-03",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 audio 退役 + Token 计费 A388–A390（G46 前两批）",
              "items": [
                "Rushiera",
                "83d4d4573a"
              ],
              "status": "done",
              "evidence": "git 83d4d45"
            },
            {
              "v": "85ae0bc",
              "date": "12-03",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 G46 后续各批：group-clear A396 + A416 轮续接 + A393 停续推 + WwCat A409 + sh-exec + timer A394",
              "items": [
                "Rushiera",
                "85ae0bcb32"
              ],
              "status": "done",
              "evidence": "git 85ae0bc"
            },
            {
              "v": "6a69bd5",
              "date": "12-04",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 撤 A393：cat.pause 恢复物理中止（立即停 + 已生成内容保留）",
              "items": [
                "Rushiera",
                "6a69bd594b"
              ],
              "status": "done",
              "evidence": "git 6a69bd5"
            },
            {
              "v": "4cfee7b",
              "date": "12-05",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 browser-headful 有头窗口不可见修复（HideWindow 仅用于无界面子工具）",
              "items": [
                "Rushiera",
                "4cfee7b64c"
              ],
              "status": "done",
              "evidence": "git 4cfee7b"
            },
            {
              "v": "8dbfac1",
              "date": "12-17",
              "group": "2026-12",
              "lane": "other",
              "title": "Rushiera 0.36.9 长输出 60 秒流中断根治 + STREAM_CLOSED 保留内容续传",
              "items": [
                "Rushiera",
                "8dbfac16da"
              ],
              "status": "done",
              "evidence": "git 8dbfac1"
            },
            {
              "v": "4612944",
              "date": "12-19",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 超时真停：text-grep 超时中止扫描 + 超时回执带进度（已扫 N/M 文件 · 当前文件 · 已命中 N 条）",
              "items": [
                "Rushiera",
                "4612944951"
              ],
              "status": "done",
              "evidence": "git 4612944"
            },
            {
              "v": "c0097a2",
              "date": "12-19",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 工具包：八家 tools schema 打包 + 工具包选择 + 原生执行面 host/packexec",
              "items": [
                "Rushiera",
                "c0097a22ae"
              ],
              "status": "done",
              "evidence": "git c0097a2"
            },
            {
              "v": "4918d89",
              "date": "12-19",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 工具包细节 + 本地子代理 + G42 mau-setup 走 Go 部署链",
              "items": [
                "Rushiera",
                "4918d89b3c"
              ],
              "status": "done",
              "evidence": "git 4918d89"
            },
            {
              "v": "15e85f3",
              "date": "12-19",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 workflow 原生执行面（dsh / claude-code）+ 顺位1 Antigravity 复测（壳 UI parallel / mock 并行 id 碰撞 / 残留清理）",
              "items": [
                "Rushiera",
                "15e85f3399"
              ],
              "status": "done",
              "evidence": "git 15e85f3"
            },
            {
              "v": "bc3ebc7",
              "date": "12-20",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 补差修复：重启后会话视图打乱（AppendTailMissing 不再补已有独立思考块的重复块 + 载入清理 PruneDuplicateReasonBackfill）",
              "items": [
                "Rushiera",
                "bc3ebc7aec"
              ],
              "status": "done",
              "evidence": "git bc3ebc7"
            },
            {
              "v": "f2a1227",
              "date": "12-20",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 G18 前端源入库 host/html + workflow 后台按客户端语义 + 12-19 推理现场补记",
              "items": [
                "Rushiera",
                "f2a12274bd"
              ],
              "status": "done",
              "evidence": "git f2a1227"
            },
            {
              "v": "36f5f94",
              "date": "12-20",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 workflow 参数落地：scriptPath + 预置工作流库 name + 内联脚本副本",
              "items": [
                "Rushiera",
                "36f5f9439e"
              ],
              "status": "done",
              "evidence": "git 36f5f94"
            },
            {
              "v": "cfeb972",
              "date": "12-20",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 workflow resumeFromRunId + 并发 / dsh glob·grep·read 对齐 / codex-app 壳 / G43 快照按需 / G44 超限前置",
              "items": [
                "Rushiera",
                "cfeb9728b1"
              ],
              "status": "done",
              "evidence": "git cfeb972"
            },
            {
              "v": "66a3519",
              "date": "12-20",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 真链路验修 2 bug：llm 400 读体先于 cancel · dsh 相对路径/受控根地址",
              "items": [
                "Rushiera",
                "66a35196c7"
              ],
              "status": "done",
              "evidence": "git 66a3519"
            },
            {
              "v": "4f6fea8",
              "date": "12-24",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 SSE 静默误杀 tool_calls arguments 流修复（EventToolCallsDelta）+ toolcallsse live 投影",
              "items": [
                "Rushiera",
                "4f6fea8a8c"
              ],
              "status": "done",
              "evidence": "git 4f6fea8"
            },
            {
              "v": "b73d11d",
              "date": "12-24",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 .gitignore 忽略 CatTemp/（mau-setup 默认报告落点）",
              "items": [
                "Rushiera",
                "b73d11d678"
              ],
              "status": "done",
              "evidence": "git b73d11d"
            },
            {
              "v": "0fd3c3c",
              "date": "12-24",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 工具决策持久块 toolcalls + 上工-11 查证（32,000 输出上限）+ 截断续写 lengthcontinue",
              "items": [
                "Rushiera",
                "0fd3c3c974"
              ],
              "status": "done",
              "evidence": "git 0fd3c3c"
            },
            {
              "v": "84e5fce",
              "date": "12-24",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 带图请求 400 prompt_too_long → 摘图降级重发（不学 contextLimit）+ 回滚/新会话清 contextOverCount（G50）",
              "items": [
                "Rushiera",
                "84e5fce84d"
              ],
              "status": "done",
              "evidence": "git 84e5fce"
            },
            {
              "v": "fc9303e",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 模型指纹面板：单 token 输出分布指纹（arXiv:2607.10252）· 会话页按钮 + 七端点 + 11 模型内置参照",
              "items": [
                "Rushiera",
                "fc9303e8c5"
              ],
              "status": "done",
              "evidence": "git fc9303e"
            },
            {
              "v": "ee02d55",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 模型指纹记录持久化：runs 落盘 + 跨窗口共享 + 最后一次测试（G51）",
              "items": [
                "Rushiera",
                "ee02d55fa2"
              ],
              "status": "done",
              "evidence": "git ee02d55"
            },
            {
              "v": "02fdb10",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 内置指纹参照库 11→172 模型：dreamor/llm-fingerprint 快照 + tools/fpgen 转换器",
              "items": [
                "Rushiera",
                "02fdb10d8a"
              ],
              "status": "done",
              "evidence": "git 02fdb10"
            },
            {
              "v": "5a05efb",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式：配置页运行模式池（端点+模型+思考）+ 会话页现用运行模式标签",
              "items": [
                "Rushiera",
                "5a05efb34f"
              ],
              "status": "done",
              "evidence": "git 5a05efb"
            },
            {
              "v": "6e65a27",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式精修：会话页标签精简 + 右键两栏小窗（本猫调整/默认模式快速配置）· 空提交复制默认 · 自填API端点别名 · 去类型模型 + 测试报告绑定模型下拉",
              "items": [
                "Rushiera",
                "6e65a27b14"
              ],
              "status": "done",
              "evidence": "git 6e65a27"
            },
            {
              "v": "ba7dbd4",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "Rushiera 0.36.9 模型指纹：删本地参照 + 公开参照匹配 top5（只存 runs）",
              "items": [
                "Rushiera",
                "ba7dbd4fde"
              ],
              "status": "done",
              "evidence": "git ba7dbd4"
            },
            {
              "v": "657a123",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式小窗：下栏全量模式（设默认/备用/本猫用此方案/行内编辑）+ 上栏 跟随/独立 一键还原",
              "items": [
                "Rushiera",
                "657a123506"
              ],
              "status": "done",
              "evidence": "git 657a123"
            },
            {
              "v": "32686e1",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 模型指纹：换测试方式 → Dubias 整数序列指纹（3 道挑战 + 89 模型公开库 · 删单 token 16 格）",
              "items": [
                "Rushiera",
                "32686e15a0"
              ],
              "status": "done",
              "evidence": "git 32686e1"
            },
            {
              "v": "53d9077",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式：小窗删文案 + 三控件改动即应用 · 配置页端点下拉 + 测试报告设为运行模式 · hidden llm.reasoning_effort/mount.level + 挂载档位打包进运行模式",
              "items": [
                "Rushiera",
                "53d90774c8"
              ],
              "status": "done",
              "evidence": "git 53d9077"
            },
            {
              "v": "3764575",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式标签：本猫独立态（非备用）换色（紫 --ch-identity · 备用优先）",
              "items": [
                "Rushiera",
                "3764575548"
              ],
              "status": "done",
              "evidence": "git 3764575"
            },
            {
              "v": "ece87f2",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 模型指纹面板：去端点/模型选择 → 运行模式列表 + 每模式「跑」按钮",
              "items": [
                "Rushiera",
                "ece87f2518"
              ],
              "status": "done",
              "evidence": "git ece87f2"
            },
            {
              "v": "ae21436",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式：L3挂载改名 + 四档新名（0 无：不携带）· 基础挂载列 + 前文方案池（Mau默认/新建）",
              "items": [
                "Rushiera",
                "ae214369b3"
              ],
              "status": "done",
              "evidence": "git ae21436"
            },
            {
              "v": "291765d",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 会话页运行模式小窗：加 L3挂载 / 基础挂载（上栏 change 即提交 · 下栏编辑框含两列 · api-role 带 baseMountId）",
              "items": [
                "Rushiera",
                "291765d8c1"
              ],
              "status": "done",
              "evidence": "git 291765d"
            },
            {
              "v": "00bd496",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 配置页前文方案池 → 运行模式「基础挂载」下拉即时同步（setInjectProfiles 单一写入点 + loadTplProfiles 同步 + 1 vitest 例）",
              "items": [
                "Rushiera",
                "00bd49679c"
              ],
              "status": "done",
              "evidence": "git 00bd496"
            },
            {
              "v": "47d2a98",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 工具包按钮删 + 只看回复视图一行工具包（只显加载包名）",
              "items": [
                "Rushiera",
                "47d2a98006"
              ],
              "status": "done",
              "evidence": "git 47d2a98"
            },
            {
              "v": "a1f810d",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 只看回复工具包一行改下拉可选 + mau 模式改名 Mau CLI",
              "items": [
                "Rushiera",
                "a1f810d719"
              ],
              "status": "done",
              "evidence": "git a1f810d"
            },
            {
              "v": "ebc08f8",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入面按生效运行模式（切备用后新会话 基础挂载 / L3挂载 跟备用模式 · ResolveMountLevelForMode + ResolveBaseMountIdForMode + ModeStore 接线 + 2 新测）",
              "items": [
                "Rushiera",
                "ebc08f8dab"
              ],
              "status": "done",
              "evidence": "git ebc08f8"
            },
            {
              "v": "3fb850b",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 修：只看回复工具包行仅新载荷渲染 · 下拉补拉共享一次（挂载档位 4 例恢复绿）",
              "items": [
                "Rushiera",
                "3fb850bac6"
              ],
              "status": "done",
              "evidence": "git 3fb850b"
            },
            {
              "v": "da7c7c1",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 L3挂载档位唯一归属运行模式（模式档不再被每猫显式 projectMountLevel 压制 · 显式切档写生效模式 · bug②）",
              "items": [
                "Rushiera",
                "da7c7c13fd"
              ],
              "status": "done",
              "evidence": "git da7c7c1"
            },
            {
              "v": "4affb39",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 受控根热更新（保存/申请立即生效不重启）+ 受控根外地址受理渠道（POST /api/v1/workspace/request · 最小化申请提示）",
              "items": [
                "Rushiera",
                "4affb39964"
              ],
              "status": "done",
              "evidence": "git 4affb39"
            },
            {
              "v": "ff307a8",
              "date": "12-26",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 挂载动作不再携带注入报告旧档位（选择项目 / 取消挂载不带 level——按生效模式 L3挂载 走，不改写模式档位）",
              "items": [
                "Rushiera",
                "ff307a8e25"
              ],
              "status": "done",
              "evidence": "git ff307a8"
            },
            {
              "v": "0b602b2",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 配置页运行模式「项目挂载」列（none/project/l2job/full）+ 空会话自动新会话（空会话改配置即 session.new）",
              "items": [
                "Rushiera",
                "0b602b2086"
              ],
              "status": "done",
              "evidence": "git 0b602b2"
            },
            {
              "v": "9cdbc5a",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 注入面实时刷新：Base / Base_e 进了前文的文件变动 → 下一请求生效（不点新会话）",
              "items": [
                "Rushiera",
                "9cdbc5acc6"
              ],
              "status": "done",
              "evidence": "git 9cdbc5a"
            },
            {
              "v": "218846e",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 codex-app 工具包补 update_plan / web_search（含 functions__exec 回调桥）",
              "items": [
                "Rushiera",
                "218846ec80"
              ],
              "status": "done",
              "evidence": "git 218846e"
            },
            {
              "v": "a487a97",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 会话快照 v1（sessions_ctx 30s <cat>_<时戳>.json · 指纹跳过）· 归档页 · fork 还原（身份原值）",
              "items": [
                "Rushiera",
                "a487a976dd"
              ],
              "status": "done",
              "evidence": "git a487a97"
            },
            {
              "v": "a6ac9eb",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档页美化 + 新归档 SSE 自动推（archive 话题）+ 查看方式切换（五档纯前端渲染）",
              "items": [
                "Rushiera",
                "a6ac9eb520"
              ],
              "status": "done",
              "evidence": "git a6ac9eb"
            },
            {
              "v": "86be0d1",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 挂载解析对齐生效模式 + 空会话过滤 + reasoning_effort 退役 + 会话页项目挂载",
              "items": [
                "Rushiera",
                "86be0d1ea7"
              ],
              "status": "done",
              "evidence": "git 86be0d1"
            },
            {
              "v": "c27d0ae",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档页轮次 3：整行点击+列精简 · 详情头「还原会话(fork)」按钮 · 查看方式「消息序列(简易)」「消息序列(调用)」· snapshot/archive Go 单测",
              "items": [
                "Rushiera",
                "c27d0ae104"
              ],
              "status": "done",
              "evidence": "git c27d0ae"
            },
            {
              "v": "94dccb5",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档页「消息序列(调用)」改按上游 request 计数（一次 assistant 消息 + 其后 tool 回执 = 一块）· 本回合起点取 view.jsonl 末条 user · 轮记账 RoundRequests",
              "items": [
                "Rushiera",
                "94dccb5699"
              ],
              "status": "done",
              "evidence": "git 94dccb5"
            },
            {
              "v": "e5e4798",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档列表加「调用」列（本回合向 LLM 的请求数）：archive/list 带 requests · 表头 6 列",
              "items": [
                "Rushiera",
                "e5e47985f1"
              ],
              "status": "done",
              "evidence": "git e5e4798"
            },
            {
              "v": "0368c74",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档页轮次 4：调用档全快照编号（#1=会话首请求 · 旧请求折叠）· 简易档改猫会话页气泡（md 渲染）",
              "items": [
                "Rushiera",
                "0368c74404"
              ],
              "status": "done",
              "evidence": "git 0368c74"
            },
            {
              "v": "b90718c",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 工具包进运行模式（模式级 toolPack + 配置页列 + 会话页小窗）+ 注入报告重排（运行模式内/外两区）",
              "items": [
                "Rushiera",
                "b90718c8d6"
              ],
              "status": "done",
              "evidence": "git b90718c"
            },
            {
              "v": "c2f5601",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 修：项目挂载回执带 level——注入报告档位按宿主实际档位落（不拿旧注入报告 levelNow 当结果）",
              "items": [
                "Rushiera",
                "c2f560180b"
              ],
              "status": "done",
              "evidence": "git c2f5601"
            },
            {
              "v": "71227c6",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 GoCat 十件（A478–A480）：go-info/go-list/go-read/go-find-ref/go-patch/go-check（go/parser 读写面）+ go-test race 参数 + go.cc 门禁",
              "items": [
                "Rushiera",
                "71227c6ed5"
              ],
              "status": "done",
              "evidence": "git 71227c6"
            },
            {
              "v": "f16e8c6",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 py 工具组重建（A435–A477）：执行面 4（py-run / py-run-async / py-run-list / py-run-get）+ 书写面 8（pytools 常驻服务 op 转调）+ pytools_service.py 入仓",
              "items": [
                "Rushiera",
                "f16e8c6334"
              ],
              "status": "done",
              "evidence": "git f16e8c6"
            },
            {
              "v": "2efad92",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 差分筛选 1 类-C 小件 8 条：A482 maxOutputToken（端点级单次输出上限）+ A451 图片固化会话副本 + A413 fetest 退启动链 + A475/A476 text 计数修正 + A459 图片查看器（全页收集·←→·定位）+ A463/A464 cs-*（桥程序集 2.0.416 + 桥重建 + tools.cscat 描述）+ A471 text 二进制门与截断行号 + A462 text-replace regex $ 口径",
              "items": [
                "Rushiera",
                "2efad9206e"
              ],
              "status": "done",
              "evidence": "git 2efad92"
            },
            {
              "v": "b38eb55",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 DB 工具组 v2（A496–A498）：db-search 打分检索 + db-get/dbAdmin-* 按 ID（libs/stats/update/delete/reindex）+ 删 dbAdmin-create/drop + 前端工具卡与 db 面板（order + 删库）+ 嵌入底座（embed/vectorstore/bge_embed.py）",
              "items": [
                "Rushiera",
                "b38eb55287"
              ],
              "status": "done",
              "evidence": "git b38eb55"
            },
            {
              "v": "9b7798e",
              "date": "12-27",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 DB 向量化接线（A499–A501）：db.embed.python/script/model_dir 三键 + office 注入 EmbeddingService + deploy 收集 models/（prepare 段4b + --models）",
              "items": [
                "Rushiera",
                "9b7798ed7d"
              ],
              "status": "done",
              "evidence": "git 9b7798e"
            },
            {
              "v": "fe4176a",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 A466 cat.cfg 字段规格表（展示/set/清单同源）+ 5 字段补齐 + 哨兵测试",
              "items": [
                "Rushiera",
                "fe4176a993"
              ],
              "status": "done",
              "evidence": "git fe4176a"
            },
            {
              "v": "35d2ba9",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 A421 删 ww-events（WwCat 三件：state/whoami/act）",
              "items": [
                "Rushiera",
                "35d2ba9069"
              ],
              "status": "done",
              "evidence": "git 35d2ba9"
            },
            {
              "v": "7c6e595",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入报告紫区：基础挂载/项目挂载下拉 + 项目挂载大小",
              "items": [
                "Rushiera",
                "7c6e595707"
              ],
              "status": "done",
              "evidence": "git 7c6e595"
            },
            {
              "v": "b5438a2",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入报告紫区：基础挂载选项带大小+未设置底 · 项目挂载选项带档位大小 · 紫区一行比例布局",
              "items": [
                "Rushiera",
                "b5438a295b"
              ],
              "status": "done",
              "evidence": "git b5438a2"
            },
            {
              "v": "4635a04",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入报告紫区：L3挂载改下拉（选项带大小）+ 紫区一行 CSS 修",
              "items": [
                "Rushiera",
                "4635a0425c"
              ],
              "status": "done",
              "evidence": "git 4635a04"
            },
            {
              "v": "4db1901",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入报告紫区：改动即本猫用此方案（api-mode/cat）· 右上运行模式框转独立",
              "items": [
                "Rushiera",
                "4db19016b9"
              ],
              "status": "done",
              "evidence": "git 4db1901"
            },
            {
              "v": "b1a6c1d",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 frontend-version 909（vitest 全量复跑）",
              "items": [
                "Rushiera",
                "b1a6c1d8be"
              ],
              "status": "done",
              "evidence": "git b1a6c1d"
            },
            {
              "v": "a247659",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入报告紫区：运行模式上移区头（副题右边）+ 行内空位放思考下拉（low/high/max · payload.thinking + modeLabel 回落）",
              "items": [
                "Rushiera",
                "a247659837"
              ],
              "status": "done",
              "evidence": "git a247659"
            },
            {
              "v": "8d252b7",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "Rushiera 0.36.9 修 TOOL_FORBIDDEN：生效运行模式切换后重算授权面（rebuildSpecsFor 全分支 applySessionAuth + admin.ReapplyCatCfg + modeauth 三写面）",
              "items": [
                "Rushiera",
                "8d252b7f77"
              ],
              "status": "done",
              "evidence": "git 8d252b7"
            },
            {
              "v": "bf45879",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "Rushiera 0.36.9 注入报告运行模式内下拉：成功不再弹「已设为 … —— 新会话生效」hint（五处 · 测试断言改空 · frontend-version 912）",
              "items": [
                "Rushiera",
                "bf45879f71"
              ],
              "status": "done",
              "evidence": "git bf45879"
            },
            {
              "v": "a8ad087",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 注入报告紫区：还原默认按钮（区头最右 · 有修改才出现 · 点击清本猫独立回跟随 + 紫区重画）",
              "items": [
                "Rushiera",
                "a8ad087d28"
              ],
              "status": "done",
              "evidence": "git a8ad087"
            },
            {
              "v": "dc73d8a",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 空会话就地换注入面（不再新建会话）+ 运行模式内「已修改，新会话生效」+ 立刻生效按钮（POST /api/v1/session/reapply）",
              "items": [
                "Rushiera",
                "dc73d8a2d3"
              ],
              "status": "done",
              "evidence": "git dc73d8a"
            },
            {
              "v": "3e1d5c3",
              "date": "12-28",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 运行模式内区头第一排：运行模式（端点）/ 当前模型 两个下拉（立即生效，替代 modeLabel 纯文本）+ 消息自动挂载「上工 X」改 session.reapply",
              "items": [
                "Rushiera",
                "3e1d5c30cd"
              ],
              "status": "done",
              "evidence": "git 3e1d5c3"
            },
            {
              "v": "a813332",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 视觉重设计·减法：删独立视觉模型通道（image-analyze + vision.* + VisionService + 熔断/缩图）+ image-inject 放开域外 + 工具池 113→112",
              "items": [
                "Rushiera",
                "a81333216b"
              ],
              "status": "done",
              "evidence": "git a813332"
            },
            {
              "v": "5c4c637",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 视觉独立验证顺带修：timeback 归档未接线（wireCatSession 接 Timeback.Archive + InfoSnapshot）",
              "items": [
                "Rushiera",
                "5c4c637531"
              ],
              "status": "done",
              "evidence": "git 5c4c637"
            },
            {
              "v": "3e96a24",
              "date": "12-29",
              "group": "2026-12",
              "lane": "other",
              "title": "0.36.9 视觉用法描述写清：image-inject 域外常驻 vs timeback image_vision 域内回收 二选一（image-inject 描述 + timeback-start 描述 + image_vision 域卡）",
              "items": [
                "Rushiera",
                "3e96a24dd5"
              ],
              "status": "done",
              "evidence": "git 3e96a24"
            },
            {
              "v": "8168f64",
              "date": "12-30",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 会话快照/归档取证轮：源码零改动（判定落 ccbp L3/Mau/F-推理现场，探针落 tools/CatTemp）",
              "items": [
                "Rushiera",
                "8168f64316"
              ],
              "status": "done",
              "evidence": "git 8168f64"
            },
            {
              "v": "6f14559",
              "date": "12-30",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 会话世代生命周期：点新会话=旧世代终点（停扫+终态存档+同秒去重+重建互斥）",
              "items": [
                "Rushiera",
                "6f14559cad"
              ],
              "status": "done",
              "evidence": "git 6f14559"
            },
            {
              "v": "00a9e22",
              "date": "12-30",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档 fork 一致性：视图越界块丢弃 + session.json 对齐快照真值",
              "items": [
                "Rushiera",
                "00a9e220a4"
              ],
              "status": "done",
              "evidence": "git 00a9e22"
            },
            {
              "v": "fa7a284",
              "date": "12-31",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 归档页派生读数世代一致：起点同代校验（view Timestamp vs msg CreatedAt）+ 无本回合返回 -1 + 轮级记账随新会话清零",
              "items": [
                "Rushiera",
                "fa7a284dd8"
              ],
              "status": "done",
              "evidence": "git fa7a284"
            },
            {
              "v": "7d2c76f",
              "date": "12-31",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 frontend-version 921（vitest 跑测自增）",
              "items": [
                "Rushiera",
                "7d2c76f7ba"
              ],
              "status": "done",
              "evidence": "git 7d2c76f"
            },
            {
              "v": "8aef78f",
              "date": "12-31",
              "group": "2026-12",
              "lane": "other",
              "title": "Rushiera v0.36.9 会话页信息位改版：前文（字符）| 缓存 输入总量/缓存命中量（会话命中率）[上次调用命中率] + tokens.lastRate",
              "items": [
                "Rushiera",
                "8aef78fb2f"
              ],
              "status": "done",
              "evidence": "git 8aef78f"
            },
            {
              "v": "bb62c5c",
              "date": "12-31",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 运行模式项目挂载新增 readme 档：仅挂项目 readme 入口索引（仿并发协议 readme）",
              "items": [
                "Rushiera",
                "bb62c5c5a9"
              ],
              "status": "done",
              "evidence": "git bb62c5c"
            },
            {
              "v": "34a1e86",
              "date": "12-31",
              "group": "2026-12",
              "lane": "other",
              "title": "v0.36.9 项目挂载 readme 档微调：readme = 项目readme + L2/Job 对应 readme；运行模式内下拉只显档名+大小",
              "items": [
                "Rushiera",
                "34a1e8629b"
              ],
              "status": "done",
              "evidence": "git 34a1e86"
            }
          ]
        }
      ]
    }
  ]
};
