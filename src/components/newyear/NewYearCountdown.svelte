<script lang="ts">
	/**
	 * 2027 元旦倒计时
	 * `targetMs` 是 UTC 时间戳（2027-01-01 00:00 Asia/Shanghai = 2026-12-31 16:00 UTC），
	 * 不依赖访客本地时区；剩余毫秒数被钳制在 >= 0，归零后切换成祝福状态。
	 */
	import { onMount } from "svelte";

	let { targetMs }: { targetMs: number } = $props();

	const pad = (value: number) => String(value).padStart(2, "0");

	// SSR 只输出占位符；挂载后立即用浏览器当前时间对时。
	let now = $state(0);
	let ready = $state(false);

	const remaining = $derived(Math.max(0, targetMs - now));
	const totalSeconds = $derived(Math.floor(remaining / 1000));
	const days = $derived(Math.floor(totalSeconds / 86_400));
	const hours = $derived(Math.floor(totalSeconds / 3_600) % 24);
	const minutes = $derived(Math.floor(totalSeconds / 60) % 60);
	const seconds = $derived(totalSeconds % 60);
	const ended = $derived(ready && totalSeconds <= 0);

	const units = $derived([
		{ key: "days", label: "天", value: pad(days) },
		{ key: "hours", label: "时", value: pad(hours) },
		{ key: "minutes", label: "分", value: pad(minutes) },
		{ key: "seconds", label: "秒", value: pad(seconds) },
	]);

	onMount(() => {
		const update = () => {
			now = Date.now();
			ready = true;
		};
		update();
		const timer = setInterval(update, 250);

		const onVisibility = () => {
			if (document.visibilityState === "visible") update();
		};
		document.addEventListener("visibilitychange", onVisibility);

		return () => {
			clearInterval(timer);
			document.removeEventListener("visibilitychange", onVisibility);
		};
	});
</script>

<section class="ny-count" id="ny-countdown" aria-labelledby="ny-count-title">
	<p class="ny-overline">02 / COUNTDOWN</p>
	<h2 class="ny-count__title" id="ny-count-title">零点之后，新岁启封</h2>

	{#if !ready}
		<p class="ny-count__loading" aria-hidden="true">正在对时…</p>
	{:else if ended}
		<div class="ny-count__done" role="status">
			<p class="ny-count__done-main">新岁已至</p>
			<p class="ny-count__done-sub">2027 元旦快乐 · 愿新岁清朗，所愿皆成。</p>
		</div>
	{:else}
		<p class="ny-count__lead">
			距离 <strong>2027 年元旦</strong> 还有
		</p>

		<p class="ny-sr-only">
			距离 2027 年 1 月 1 日 00:00（北京时间）还有 {days} 天 {hours} 小时 {minutes} 分 {seconds} 秒。
		</p>

		<div class="ny-count__grid" aria-hidden="true">
			{#each units as unit (unit.key)}
				<div class="ny-count__cell">
					<span class="ny-count__value">
						{#key unit.value}
							<span class="ny-count__num">{unit.value}</span>
						{/key}
					</span>
					<span class="ny-count__label">{unit.label}</span>
				</div>
			{/each}
		</div>
	{/if}

	<p class="ny-count__zone">
		目标时间
		<time datetime="2026-12-31T16:00:00Z">2027.01.01 00:00</time>
		· UTC+8 北京时间
	</p>
</section>

<style>
	.ny-count {
		position: relative;
		overflow: hidden;
		padding: clamp(2.75rem, 5.5vw, 5rem) clamp(1.25rem, 4vw, 3.5rem);
		border: 1px solid var(--ny-line);
		border-radius: var(--ny-radius);
		background:
			radial-gradient(70% 90% at 100% 0%, rgba(216, 195, 156, 0.07), transparent 60%),
			linear-gradient(160deg, #0b0c0f 0%, #08090b 100%);
		text-align: center;
	}

	.ny-count::before {
		content: "2027";
		position: absolute;
		right: clamp(0.75rem, 3vw, 2.5rem);
		bottom: -0.28em;
		font-size: clamp(7rem, 24vw, 20rem);
		font-weight: 200;
		line-height: 1;
		letter-spacing: -0.06em;
		color: rgba(244, 241, 235, 0.028);
		pointer-events: none;
		user-select: none;
	}

	.ny-count :global(.ny-overline) {
		justify-content: center;
	}

	.ny-count__title {
		margin: 0.9rem 0 0;
		font-size: clamp(1.75rem, 3.8vw, 3rem);
		font-weight: 500;
		line-height: 1.25;
		letter-spacing: 0.06em;
		color: var(--ny-ink);
	}

	.ny-count__lead {
		margin: 1.15rem 0 0;
		font-size: clamp(0.95rem, 1.3vw, 1.05rem);
		letter-spacing: 0.05em;
		color: var(--ny-ink-soft);
	}

	.ny-count__lead strong {
		font-weight: 600;
		color: var(--ny-gold);
	}

	.ny-count__loading {
		margin: clamp(1.75rem, 4vw, 2.75rem) 0 0;
		font-family: var(--m3e-font-mono-family, ui-monospace, Consolas, monospace);
		font-size: clamp(1.4rem, 4vw, 2.5rem);
		letter-spacing: 0.2em;
		color: var(--ny-muted);
	}

	.ny-count__grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: clamp(0.5rem, 1.4vw, 1rem);
		margin: clamp(1.5rem, 3vw, 2.25rem) auto 0;
		max-width: 60rem;
	}

	.ny-count__cell {
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.35rem;
		padding: clamp(0.95rem, 2.2vw, 1.7rem) 0.25rem clamp(0.8rem, 1.8vw, 1.25rem);
		border: 1px solid var(--ny-line);
		border-radius: var(--ny-radius-m);
		background: rgba(255, 255, 255, 0.03);
	}

	.ny-count__cell::after {
		content: "";
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(255, 255, 255, 0.07), transparent 45%);
		pointer-events: none;
	}

	.ny-count__value {
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: var(--m3e-font-mono-family, ui-monospace, Consolas, monospace);
		font-size: clamp(2.1rem, 7.2vw, 4.5rem);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.04em;
		font-variant-numeric: tabular-nums;
		color: var(--ny-ink);
	}

	.ny-count__num {
		display: inline-block;
		animation: ny-num-in 0.4s cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}

	.ny-count__label {
		font-size: clamp(0.68rem, 0.9vw, 0.78rem);
		line-height: 1;
		letter-spacing: 0.3em;
		padding-left: 0.3em;
		color: var(--ny-muted);
	}

	.ny-count__done {
		margin: clamp(1.5rem, 3vw, 2.25rem) auto 0;
		max-width: 42rem;
		padding: clamp(1.5rem, 4vw, 2.5rem);
		border: 1px solid rgba(224, 74, 63, 0.35);
		border-radius: var(--ny-radius-m);
		background:
			radial-gradient(80% 140% at 50% 0%, rgba(224, 74, 63, 0.18), transparent 70%),
			rgba(255, 255, 255, 0.02);
	}

	.ny-count__done-main {
		margin: 0 0 0.4rem;
		font-size: clamp(2rem, 5vw, 3.5rem);
		font-weight: 600;
		letter-spacing: 0.12em;
		color: var(--ny-ink);
	}

	.ny-count__done-sub {
		margin: 0;
		color: var(--ny-ink-soft);
		letter-spacing: 0.04em;
	}

	.ny-count__zone {
		margin: 1.35rem 0 0;
		font-family: var(--m3e-font-mono-family, ui-monospace, Consolas, monospace);
		font-size: 0.7rem;
		line-height: 1.6;
		letter-spacing: 0.08em;
		color: var(--ny-muted);
	}

	.ny-count__zone time {
		color: var(--ny-ink-soft);
	}

	@keyframes ny-num-in {
		from {
			opacity: 0.2;
			transform: translateY(-0.16em);
			filter: blur(2px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
			filter: blur(0);
		}
	}

	@media (max-width: 479px) {
		.ny-count__grid {
			gap: 0.4rem;
		}

		.ny-count__cell {
			border-radius: 0.75rem;
		}

		.ny-count__zone {
			font-size: 0.64rem;
		}
	}
</style>
