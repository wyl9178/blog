import type { FontConfig, ResolvedFontOptions } from "@/types/fontConfig.ts";
import { withUserConfig } from "@/utils/config-overlay.ts";
import { resolveFontOptions as resolve } from "@/utils/font-options.ts";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  Shirone 全站字体配置
 *
 *  全站统一使用「折昼春江体 / NoonZhe Springtide」可变字体
 *  （src/assets/fonts/NoonZheSpringtide-VF-v1.0.ttf，字重 250–750）。
 *
 *  body 与 mono 使用新字体（NoonZhe Springtide，中文亦可覆盖）；
 *  cjk 与 mono-cjk 角色恢复为网站原来的 Yozai Medium，作为缺字回退：
 *  CSS 字体栈是 body → cjk → fallback，因此新字体有的字先显示新字体，
 *  新字体没有的字会落回原来的网站字体，而不是系统字体。
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const fontConfig: FontConfig = withUserConfig("font", {
	mode: "custom",

	fontFamilies: [
		{
			id: "noonzhe-body",
			family: "NoonZhe Springtide",
			role: "body",
			source: "local",
			variants: [
				{
					file: "src/assets/fonts/NoonZheSpringtide-VF-v1.0.ttf",
					weight: "250 750",
					style: "normal",
				},
			],
			fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
			display: "swap",
			preload: true,
		},

		{
			id: "yozai-cjk",
			family: "Yozai Medium",
			role: "cjk",
			source: "local",
			variants: [
				{
					file: "src/assets/fonts/Yozai-Medium.ttf",
					weight: 500,
					style: "normal",
				},
			],
			fallback: ["system-ui", "sans-serif"],
			display: "swap",
			preload: false,
		},

		{
			id: "noonzhe-mono",
			family: "NoonZhe Springtide Mono",
			role: "mono",
			source: "local",
			variants: [
				{
					file: "src/assets/fonts/NoonZheSpringtide-VF-v1.0.ttf",
					weight: "250 750",
					style: "normal",
				},
			],
			fallback: [
				"ui-monospace",
				"SFMono-Regular",
				"Menlo",
				"Monaco",
				"Consolas",
				"monospace",
			],
			display: "swap",
			preload: false,
		},

		{
			id: "yozai-mono-cjk",
			family: "Yozai Medium Code",
			role: "mono-cjk",
			source: "local",
			variants: [
				{
					file: "src/assets/fonts/Yozai-Medium.ttf",
					weight: 500,
					style: "normal",
				},
			],
			fallback: ["system-ui", "sans-serif"],
			display: "swap",
			preload: false,
		},
	],

	/**
	 * 字体子集化配置（生产构建时自动从文章、i18n、配置等提取字符，生成精简版 .woff2）
	 * - Dev：直接使用完整 TTF，任意字符都能显示；
	 * - Build：按站点字符集裁剪为 woff2；src/ 下的自定义页面文字通过
	 *   astro.config.mjs 的 fonts.extraCharacters 一并加入。
	 */
	subsetting: {
		enable: true,
		includeContent: true,
		includeI18n: true,
		includeConfig: true,
		includeCommon: true,
		allowRemoteText: true,
	},

	/**
	 * 字体打包体积预算限制（子集化后通常仅 300KB ~ 1MB）
	 */
	budget: {
		maxTotalBytes: 6 * 1024 * 1024,
		maxFamilyBytes: 4 * 1024 * 1024,
	},
});

/** 经过校验与标准化处理后的字体配置对象，由 Astro 模板与 CSS 消费 */
export const resolvedFontOptions: ResolvedFontOptions = resolve(fontConfig);

/** 字体配置解析与校验函数 */
export const resolveFontOptions: (config: FontConfig) => ResolvedFontOptions =
	resolve;
