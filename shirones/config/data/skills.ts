/**
 * 技能页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/skillsConfig.ts 控制。
 */
import type { SkillItem } from "@/types/skillsConfig";

export const skillsData: SkillItem[] = [
	{
		name: "Python",
		description: "掌握基础语法，能编写脚本与小工具。",
		icon: "simple-icons:python",
		category: "backend",
		level: "advanced",
	},
	{
		name: "C++",
		description: "了解基础语法，能完成简单程序。",
		icon: "simple-icons:cplusplus",
		category: "backend",
		level: "beginner",
	},
	{
		name: "Astro",
		description: "能使用组件与内容集合搭建静态站点。",
		icon: "simple-icons:astro",
		category: "frontend",
		level: "intermediate",
	},
	{
		name: "易语言",
		description: "了解基础语法，能编写简单的桌面小工具。",
		icon: "material-symbols:terminal-rounded",
		category: "backend",
		level: "beginner",
	},
	{
		name: "图形化编程",
		description: "熟练使用 Scratch 等图形化工具创作作品。",
		icon: "material-symbols:widgets-rounded",
		category: "tooling",
		level: "expert",
	},
];

/** 获取所有技能数据列表 */
export function getSkillsList(): SkillItem[] {
	return skillsData;
}
