/**
 * 时间线页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/timelineConfig.ts 控制。
 */
import type { TimelineItem } from "@/types/timelineConfig";

export const timelineData: TimelineItem[] = [
	{
		title: "QQ 机器人接上 Claude Code",
		date: "2026.12.17",
		category: "feature",
		description:
			"在手机上发条 QQ，电脑上的 Claude Code 干完活把结果发回来。走 QQ 官方机器人接口，不到 800 行。",
		tags: ["QQ 机器人", "Claude Code"],
		links: [{ label: "看文章", url: "/posts/qq-bot-claude-code/" }],
	},
	{
		title: "试了两个本地配乐模型",
		date: "2026.12.17",
		category: "workflow",
		description:
			"ACE-Step 1.5 和 Stable Audio 3 用同一段描述跑了 9 首探索音乐，打成平手，都要剪过才能循环。",
		tags: ["配乐", "ComfyUI"],
		links: [{ label: "看文章", url: "/posts/bgm-ace-step-vs-stable-audio/" }],
	},
	{
		title: "低模工作流加了背面图",
		date: "2026.12.17",
		category: "workflow",
		description:
			"背面图由本地的 Qwen-Image-2.1 画，再和正面图一起给 SUPRA-Tex 上色；轮椅加到 6000 面，辐条基本完整。",
		tags: ["SUPRA-Tex", "Qwen-Image", "低模"],
		links: [{ label: "看文章", url: "/posts/ps1-lowpoly-back-and-spokes/" }],
		featured: true,
	},
	{
		title: "低模上色换成 SUPRA-Tex",
		date: "2026.12.16",
		category: "workflow",
		description:
			"接在精修后的网格上直接上色，颜色比之前的方案更贴近参考图，警卫、怪物、电视、轮椅都跑通了。",
		tags: ["SUPRA-Tex", "ComfyUI"],
		links: [{ label: "看文章", url: "/posts/ps1-lowpoly-workflow/" }],
		featured: true,
	},
	{
		title: "比较 Tripo 的几种低模做法",
		date: "2026.12.15",
		category: "workflow",
		description: "同一台老电视做了 4 个版本，比较面数、布线和积分。",
		tags: ["Tripo", "低模"],
		links: [{ label: "看文章", url: "/posts/tripo-crt-lowpoly/" }],
	},
	{
		title: "第一版 PS1 低模工作流",
		date: "2026.12.08",
		category: "workflow",
		description:
			"最初道具只给 200 面、32 色，糊得看不清；改成角色 1500 面、道具 500 面、256 色后，脸和细节才认得出来。",
		tags: ["PixelArtistry", "低模"],
	},
	{
		title: "开始做 PS1 风格恐怖游戏",
		date: "2026.12.07",
		category: "milestone",
		description: "定下低多边形 3D 的方向，跑通了第一条图片转 3D 的流程。",
		tags: ["Pixal3D"],
	},
];

/** 获取所有时间线数据列表 */
export function getTimelineList(): TimelineItem[] {
	return timelineData;
}
