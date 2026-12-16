import type { ProfileConfig } from "@/types/config";
import { withUserConfig } from "@/utils/config-overlay.ts";

/**
 * 博主资料：头像 / 名称 / 简介 / 社交链接（侧栏 Profile 卡片、页脚、RSS 作者等消费）。
 * 类型见 src/types/config.ts。
 */
export const profileConfig: ProfileConfig = withUserConfig("profile", {
	avatar: "/avatar.jpg", // 以 / 开头表示放在 public/ 下
	name: "alicepolice",
	bio: "独立游戏开发，正在研究 PS1 风格的低多边形恐怖游戏",
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/alicepolice",
		},
	],
});
