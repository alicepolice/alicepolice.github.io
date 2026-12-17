/**
 * 访问量（Vercount，https://www.vercount.one ，免费、不用注册）。
 *
 * 页面里带 data-vercount="site_pv" / "site_uv" / "page_pv" 的元素会被填上数字。
 * 只在线上域名计数，本地预览显示 “--”，不会把数字刷高。
 */
import {
	COUNTER_IDS,
	type CounterSnapshot,
	createVercount,
} from "@vercount/core";

// 两个线上域名各算各的，数字不合并
const PRODUCTION_HOSTS = ["alicepolice.github.io", "because.wiki"];

function render({ data }: CounterSnapshot) {
	for (const id of COUNTER_IDS) {
		const value = data[id];
		for (const element of document.querySelectorAll(
			`[data-vercount="${id}"]`,
		)) {
			element.textContent = value > 0 ? value.toLocaleString("zh-CN") : "--";
		}
	}
}

if (PRODUCTION_HOSTS.includes(window.location.hostname)) {
	const counter = createVercount();
	const visit = () => void counter.visit(window.location.pathname);
	counter.subscribe(render);
	visit();
	// 站内跳转由 Swup 换内容，不会重新加载页面，要自己再报一次（同一路径不会重复计）
	document.addEventListener("swup:page:view", visit);
}
