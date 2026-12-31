/**
 * 设备展示页数据源（纯内容）。
 * 页面展示与筛选规则由 src/config/devicesConfig.ts 控制。
 */
import type { DeviceItem } from "@/types/devicesConfig";

export const devicesData: DeviceItem[] = [
	{
		id: "iqoo-z10-turbo",
		name: "iQOO Z10 Turbo",
		brand: "iQOO",
		category: "mobile",
		status: "active",
		specs: "5G 手机",
		description: "日常使用的手机。",
		icon: "material-symbols:phone-iphone",
		featured: true,
	},
	{
		id: "long-pc",
		name: "LONG-PC",
		brand: "DIY",
		category: "desk",
		status: "active",
		specs: "AMD Ryzen 5 5600 / 16.0 GB RAM",
		specDetails: [
			{
				key: "cpu",
				label: "处理器",
				value: "AMD Ryzen 5 5600 6-Core Processor (3.50 GHz)",
			},
			{
				key: "ram",
				label: "机带 RAM",
				value: "16.0 GB",
			},
		],
		description: "日常使用的电脑。",
		icon: "material-symbols:desktop-windows-outline-rounded",
		featured: true,
	},
];

/** 获取所有设备数据列表 */
export function getDevicesList(): DeviceItem[] {
	return devicesData;
}
