/**
 * 项目页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/projectsConfig.ts 控制。
 */
import type { ProjectItem } from "@/types/projectsConfig";

export const projectsData: ProjectItem[] = [
	{
		key: "ps1-horror",
		title: "PS1 风格恐怖游戏（未命名）",
		summary:
			"低多边形 3D 恐怖游戏，还在前期：先把角色、怪物和道具的美术流程跑通。",
		category: "game",
		phase: "exploring", // exploring 探索中 | building 构建中 | shipped 已发布
		technologies: ["3D", "低多边形", "PS1 风格"],
		icon: "material-symbols:sports-esports-outline-rounded",
		cover: "/images/projects/ps1-horror.webp",
		coverAlt: "低多边形的警卫、怪物、老电视和轮椅",
		featured: true,
		year: "2026",
	},
	{
		key: "ps1-lowpoly-workflow",
		title: "PS1 低模工作流",
		summary:
			"一张参考图进，一个带贴图的低模出。角色约 1500 面，道具约 500 面，贴图限 256 色。",
		category: "workflow",
		phase: "building",
		technologies: ["ComfyUI", "Pixal3D", "Direct3D-V3", "SUPRA-Tex"],
		icon: "material-symbols:account-tree-outline-rounded",
		cover: "/images/projects/ps1-lowpoly-workflow.webp",
		coverAlt: "老电视低模的成品和布线",
		year: "2026",
	},
];

/** 获取所有项目数据列表 */
export function getProjectsList(): ProjectItem[] {
	return projectsData;
}
