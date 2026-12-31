/**
 * 2027 新年特别活动 · 内容数据。
 *
 * 新增活动：在 newYearActivities 数组末尾追加一项即可（卡片会按数组顺序自动编号）；
 * 新增祝福语：把新句子加进 newYearBlessings，抽签会自动随机。
 */

export type NewYearAccent = "red" | "gold" | "mono";

export interface NewYearActivity {
	id: string;
	/** 卡片左上角的分类短标签，如「启幕」「互动」 */
	kind: string;
	title: string;
	description: string;
	/** 可选的时间说明，如「2027.01.01」 */
	time?: string;
	/** 可选的站内链接 / 锚点；没有真实去处的活动不要填 */
	href?: string;
	actionLabel?: string;
	/** 设置了该项时，链接会作为文件下载并以此为文件名 */
	download?: string;
	accent?: NewYearAccent;
	featured?: boolean;
}

/** 新岁签 · 新年祝福语池（每次随机抽取，不会与上一条重复） */
export const newYearBlessings: readonly string[] = [
	"愿你在新的一年里，把日子过成自己喜欢的秩序，把远方走成脚下的路。",
	"旧岁的风尘不必一一抖落。带着它们，也是一种抵达。",
	"愿你的每一次清醒，都通向热爱；每一次停顿，都为了走得更远。",
	"新的一年，不必急着发光。先把火种护好，风会来的。",
	"愿你把未竟的事做完，把未完的故事写下去。",
	"愿你仍有为一朵云驻足的心情，也有翻越一座山的筋骨。",
	"时间不会催促，它只是经过。愿你回头看时，皆是礼物。",
	"愿你的眉眼有星辰，手心有温度，心里有方向。",
	"愿你被生活温柔相待，也始终保有与之对峙的勇气。",
	"新岁启封。愿你写下的每一笔，都不是为别人落款。",
	"愿你今年喜欢的，恰好也喜欢你；愿你今年努力的，终有回音。",
	"过去的日子并未走远，它们成了你。愿 2027 的你，依然是你，又不止是你。",
	"愿你在喧嚣里守住自己的钟，在孤单里听见自己的歌。",
	"愿你 2027 的每一次出发，都是因为想去；每一次归来，都有人等。",
	"把所有的犹豫留在旧年，把接下来的一步，走得像句号一样坚定。",
	"愿你的日子不必惊天动地，却能在回首时，处处发光。",
];

/** 新年特别公告 */
export const newYearNotice = {
	label: "特别公告",
	code: "NO. 2027—01",
	title: "新岁启封 · 2027 新年特别企划",
	body: "2027 年的第一天，我们在站点里准备了十一种与新年有关的小事：一次启幕、一场倒计时、一句随机的祝福，还有藏在页面某处的一点星火。没有喧闹的装饰，只愿你在这里停一停，带着一点光，走进新的一年。",
	meta: [
		{ label: "活动周期", value: "2027.01.01 — 01.03" },
		{ label: "活动地点", value: "本站 · 线上" },
		{ label: "参与方式", value: "免报名 · 直接探索" },
	],
} as const;

/** 新岁启封 · 十一种新年的小事 */
export const newYearActivities: readonly NewYearActivity[] = [
	{
		id: "opening",
		kind: "启幕",
		title: "新岁启封 · 2027 主视觉",
		description:
			"以黑白灰为底，一点新年红与香槟金作引，为 2027 写下一张克制的开年封面。",
		time: "2027.01.01",
		href: "#ny-hero",
		actionLabel: "回到启幕",
		accent: "red",
		featured: true,
	},
	{
		id: "countdown",
		kind: "仪式",
		title: "零点之后 · 元旦倒计时",
		description:
			"把距离 2027 年元旦的每一秒都认真数过。归零那一刻，页面会换成一句新的祝福。",
		time: "即日起 — 2027.01.01",
		href: "#ny-countdown",
		actionLabel: "前往倒计时",
		accent: "gold",
	},
	{
		id: "blessing",
		kind: "互动",
		title: "新岁签 · 抽取你的新年祝福",
		description:
			"十六句新岁签，随机落在你手里。喜欢就复制带走，不喜欢就再抽一张。",
		time: "随时可抽",
		href: "#ny-blessing",
		actionLabel: "去抽一张",
		accent: "red",
		featured: true,
	},
	{
		id: "first-star",
		kind: "彩蛋",
		title: "第一颗星火 · 隐藏彩蛋",
		description:
			"页面里藏着一点不显眼的星火。找到它，连点三次，会收到一份没有公开的礼物。",
		time: "藏在页面某处",
		accent: "gold",
	},
	{
		id: "three-questions",
		kind: "自问",
		title: "新年三问 · 写给 2027 的自己",
		description:
			"今年最想做成的一件事是什么？想戒掉的一个习惯是什么？最想去的地方在哪里？写在纸上，或者只写在心里。",
		time: "随时",
		accent: "mono",
	},
	{
		id: "wallpaper",
		kind: "福利",
		title: "新岁壁纸 · 把 2027 装进屏幕",
		description:
			"一张 2027 新年主题壁纸，SVG 矢量格式，桌面与手机都清晰。",
		time: "长期有效",
		href: "/newyear/wallpaper.svg",
		actionLabel: "下载壁纸",
		download: "newyear-2027-wallpaper.svg",
		accent: "gold",
	},
	{
		id: "archive",
		kind: "回顾",
		title: "2026 回声 · 年度归档",
		description:
			"把过去一年写下的字重新翻开。所有文章都收在归档页里，按时间排好。",
		href: "/archive/",
		actionLabel: "翻阅归档",
		accent: "mono",
	},
	{
		id: "roadmap",
		kind: "计划",
		title: "长路慢行 · 2027 更新计划",
		description:
			"更轻的页面、更细的阅读体验、更多亲手写的记录。不赶进度，慢慢来，比较快。",
		time: "2027 全年",
		accent: "mono",
	},
	{
		id: "rss",
		kind: "订阅",
		title: "新岁常新 · RSS 订阅",
		description:
			"不想错过更新？把本站加入你的 RSS 阅读器，新文章会自己送到。",
		href: "/rss.xml",
		actionLabel: "订阅 RSS",
		accent: "mono",
	},
	{
		id: "friends",
		kind: "交流",
		title: "以文会友 · 新年友链计划",
		description:
			"如果你也在认真写自己的博客，欢迎来友链页看看，交换一个链接。",
		href: "/friends/",
		actionLabel: "访问友链",
		accent: "mono",
	},
	{
		id: "about",
		kind: "关于",
		title: "认识本站 · 关于页",
		description:
			"这里写着博客的技术栈、关于作者的一些话，以及这个站点为什么存在。",
		href: "/about/",
		actionLabel: "前往关于",
		accent: "mono",
	},
];
