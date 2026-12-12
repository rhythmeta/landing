export const products = {
  maimaid: {
    game: "maimai DX",
    description: "把舞萌成绩装进口袋。查达成率、看 B50 构成，找出下一首值得挑战的谱面。",
    best: "旧曲 B35 和新曲 B15 分开统计。对比平均达成率、DX 分和星数，看看哪一组还有提升空间。",
    search: "输入曲名、艺术家或别名，在成绩里找到目标谱面，查看达成率、连击和同步状态。",
    random: "不知道下一局打什么？从示例曲库随机抽取 3 首或 4 首。客户端还可以先筛选范围，再开始抽选。",
  },
  chunithmd: {
    game: "CHUNITHM",
    description: "从选曲到复盘，随手查谱面、记成绩，跟踪你的 CHUNITHM Rating。",
    best: "分开查看 B30 与 N20 的平均 Rating 和分数，按单曲贡献复盘，还能导出图片分享。",
    search: "按曲名、别名或 ID 检索曲库。缓存后也能离线查歌，在机厅里快速确认版本与谱面。",
    random: "不知道下一局打什么？从示例曲库随机抽取 3 首或 4 首。客户端还可以先筛选范围，再开始抽选。",
  },
}
export type Product = keyof typeof products
export type Scene = "best" | "search" | "random"
