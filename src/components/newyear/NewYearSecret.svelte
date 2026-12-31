<script lang="ts">
	/**
	 * 2027 新年彩蛋 · 第一颗星火
	 * 页面里一颗不显眼的小星星，连点三次后打开全屏的隐藏祝福。
	 * 只监听自身按钮，不会干扰其他交互。
	 */
	import { onDestroy } from "svelte";

	let clicks = $state(0);
	let spark = $state(0);
	let hint = $state("");
	let dialog = $state<HTMLDialogElement | null>(null);
	let resetTimer: ReturnType<typeof setTimeout> | undefined;
	let previousOverflow = "";

	const skyStars = Array.from({ length: 42 }, (_, index) => {
		const a = Math.sin(index * 12.9898 + 9.71) * 43758.5453;
		const b = Math.sin(index * 78.233 + 3.17) * 12543.123;
		const fx = (value: number) => value - Math.floor(value);
		return {
			x: +(2 + fx(a) * 96).toFixed(2),
			y: +(3 + fx(b) * 92).toFixed(2),
			size: +(1 + fx(a * 3) * 2.2).toFixed(2),
			duration: +(3.5 + fx(b * 3) * 5).toFixed(2),
			delay: +(fx(a * 5) * 6).toFixed(2),
			opacity: +(0.3 + fx(b * 5) * 0.6).toFixed(2),
		};
	});

	const rays = Array.from({ length: 18 }, (_, index) => ({
		angle: index * 20,
		length: index % 3 === 0 ? 84 : index % 2 === 0 ? 66 : 76,
	}));

	function hit() {
		clicks += 1;
		spark += 1;
		hint =
			clicks === 1
				? "星火轻轻闪了一下。"
				: clicks === 2
					? "再靠近一点，它还差一次。"
					: "第一颗星火，亮了。";
		clearTimeout(resetTimer);
		resetTimer = setTimeout(() => {
			clicks = 0;
			hint = "";
		}, 2600);
		if (clicks >= 3) {
			clicks = 0;
			hint = "";
			openSecret();
		}
	}

	function openSecret() {
		if (!dialog) return;
		previousOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = "hidden";
		dialog.showModal();
	}

	function closeSecret() {
		dialog?.close();
	}

	function onClose() {
		document.documentElement.style.overflow = previousOverflow;
		hint = "";
	}

	function onDialogClick(event: MouseEvent) {
		if (event.target === dialog) dialog?.close();
	}

	onDestroy(() => {
		clearTimeout(resetTimer);
		if (typeof document === "undefined") return;
		if (dialog?.open) dialog.close();
		if (document.documentElement.style.overflow === "hidden") {
			document.documentElement.style.overflow = previousOverflow;
		}
	});
</script>

<div class="ny-secret">
	<button
		type="button"
		class="ny-secret__trigger"
		aria-label="点亮 2027 的第一颗星火"
		title="第一颗星火"
		onclick={hit}
	>
		{#key spark}
			<svg class="ny-secret__star" viewBox="0 0 24 24" aria-hidden="true">
				<path
					d="M12 1.2c.7 6.2 2.4 9.1 9.3 10.8-6.9 1.7-8.6 4.6-9.3 10.8-.7-6.2-2.4-9.1-9.3-10.8C9.6 10.3 11.3 7.4 12 1.2Z"
				/>
			</svg>
		{/key}
	</button>
	<p class="ny-sr-only" aria-live="polite">{hint}</p>
</div>

<dialog
	bind:this={dialog}
	class="ny-secret__dialog"
	aria-labelledby="ny-secret-title"
	onclose={onClose}
	onclick={onDialogClick}
>
	<div class="ny-secret__sky" aria-hidden="true">
		<div class="ny-secret__stars">
			{#each skyStars as star}
				<i
					style={`left:${star.x}%;top:${star.y}%;width:${star.size}px;height:${star.size}px;--ny-star-op:${star.opacity};--ny-tw:${star.duration}s;--ny-delay:-${star.delay}s`}
				></i>
			{/each}
		</div>

		<span class="ny-secret__ring"></span>
		<span class="ny-secret__ring ny-secret__ring--late"></span>

		<svg class="ny-secret__burst ny-secret__burst--gold" viewBox="0 0 200 200">
			{#each rays as ray}
				<line
					x1="100"
					y1="100"
					x2="100"
					y2={100 - ray.length}
					transform={`rotate(${ray.angle} 100 100)`}
				/>
				<circle cx="100" cy={100 - ray.length} r="1.3" transform={`rotate(${ray.angle} 100 100)`} />
			{/each}
		</svg>
		<svg class="ny-secret__burst ny-secret__burst--red" viewBox="0 0 200 200">
			{#each rays.slice(0, 14) as ray}
				<line
					x1="100"
					y1="100"
					x2="100"
					y2={100 - ray.length}
					transform={`rotate(${ray.angle + 8} 100 100)`}
				/>
			{/each}
		</svg>
	</div>

	<div class="ny-secret__inner">
		<p class="ny-secret__kicker">YOU FOUND THE FIRST STAR</p>
		<h2 class="ny-secret__title" id="ny-secret-title">
			你找到了 <span>2027</span> 的第一颗星
		</h2>
		<p class="ny-secret__quote">
			不必追赶所有的光，<br />
			你本身就是一颗正在发亮的星。
		</p>
		<p class="ny-secret__sign">— 新岁启封 · 隐藏祝福</p>
		<button type="button" class="ny-btn ny-btn--primary ny-secret__close" onclick={closeSecret}>
			收下这份星火
		</button>
	</div>
</dialog>

<style>
	.ny-secret {
		display: inline-flex;
		align-items: center;
		justify-content: center;
	}

	.ny-secret__trigger {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.4rem;
		height: 2.4rem;
		padding: 0;
		border: 1px solid transparent;
		border-radius: 999px;
		background: transparent;
		color: var(--ny-gold);
		opacity: 0.55;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
		transition:
			opacity 0.25s ease,
			background-color 0.25s ease,
			transform 0.25s ease;
	}

	.ny-secret__trigger:hover {
		opacity: 1;
		background: rgba(216, 195, 156, 0.1);
	}

	.ny-secret__trigger:active {
		transform: scale(0.9);
	}

	.ny-secret__trigger:focus-visible {
		opacity: 1;
		outline: 2px solid var(--ny-gold);
		outline-offset: 3px;
	}

	.ny-secret__star {
		width: 1.05rem;
		height: 1.05rem;
		fill: currentColor;
		animation: ny-secret-spark 0.7s ease-out both;
	}

	.ny-secret__dialog {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100dvh;
		max-width: none;
		max-height: none;
		margin: 0;
		padding: 0;
		overflow: hidden;
		border: 0;
		background:
			radial-gradient(80% 60% at 50% 30%, rgba(224, 74, 63, 0.18), transparent 70%),
			radial-gradient(70% 60% at 50% 110%, rgba(216, 195, 156, 0.14), transparent 70%),
			#050607;
		color: var(--ny-ink);
	}

	.ny-secret__dialog[open] {
		display: flex;
	}

	.ny-secret__dialog::backdrop {
		background: #050607;
	}

	.ny-secret__sky {
		position: absolute;
		inset: 0;
		z-index: 0;
		overflow: hidden;
		pointer-events: none;
	}

	.ny-secret__stars {
		position: absolute;
		inset: 0;
	}

	.ny-secret__stars i {
		position: absolute;
		display: block;
		border-radius: 50%;
		background: #fff;
		opacity: var(--ny-star-op, 0.5);
		box-shadow: 0 0 6px rgba(255, 255, 255, 0.55);
		animation: ny-twinkle var(--ny-tw, 5s) ease-in-out var(--ny-delay, 0s) infinite alternate;
	}

	.ny-secret__stars i:nth-child(5n) {
		background: var(--ny-gold);
		box-shadow: 0 0 7px rgba(216, 195, 156, 0.6);
	}

	.ny-secret__ring {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 20rem;
		height: 20rem;
		margin: -10rem;
		border: 1px solid rgba(216, 195, 156, 0.35);
		border-radius: 50%;
		opacity: 0;
		animation: ny-secret-ring 5.5s ease-out infinite;
	}

	.ny-secret__ring--late {
		animation-delay: 2.75s;
	}

	.ny-secret__burst {
		position: absolute;
		width: clamp(10rem, 26vw, 24rem);
		height: auto;
		opacity: 0;
		color: var(--ny-gold);
		fill: currentColor;
		stroke: currentColor;
		transform-origin: center;
		animation: ny-secret-burst 6s ease-out infinite;
	}

	.ny-secret__burst line {
		stroke-width: 0.9;
		stroke-linecap: round;
	}

	.ny-secret__burst circle {
		stroke: none;
	}

	.ny-secret__burst--gold {
		top: 8%;
		right: 7%;
		animation-delay: 0.4s;
	}

	.ny-secret__burst--red {
		bottom: 9%;
		left: 5%;
		width: clamp(7rem, 18vw, 15rem);
		color: var(--ny-red);
		animation-delay: 2.9s;
	}

	.ny-secret__inner {
		position: relative;
		z-index: 2;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
		max-width: 40rem;
		margin: auto;
		padding: clamp(1.5rem, 4vw, 3rem);
		text-align: center;
	}

	.ny-secret__kicker {
		margin: 0;
		font-family: var(--m3e-font-mono-family, ui-monospace, Consolas, monospace);
		font-size: clamp(0.66rem, 1.2vw, 0.8rem);
		letter-spacing: 0.3em;
		color: var(--ny-gold);
	}

	.ny-secret__title {
		margin: 0.25rem 0 0;
		font-size: clamp(1.5rem, 3.4vw, 2.6rem);
		font-weight: 500;
		line-height: 1.35;
		letter-spacing: 0.04em;
		text-wrap: balance;
	}

	.ny-secret__title span {
		color: var(--ny-gold);
		font-variant-numeric: tabular-nums;
	}

	.ny-secret__quote {
		margin: 0.4rem 0 0;
		font-size: clamp(1.25rem, 3vw, 2.05rem);
		font-weight: 400;
		line-height: 1.75;
		letter-spacing: 0.04em;
		color: var(--ny-ink);
	}

	.ny-secret__sign {
		margin: 0 0 0.5rem;
		font-size: 0.8125rem;
		letter-spacing: 0.14em;
		color: var(--ny-muted);
	}

	@keyframes ny-secret-spark {
		0% {
			transform: scale(0.6) rotate(-30deg);
			opacity: 0.4;
		}
		55% {
			transform: scale(1.55) rotate(10deg);
			opacity: 1;
		}
		100% {
			transform: scale(1) rotate(0deg);
			opacity: 1;
		}
	}

	@keyframes ny-secret-ring {
		0% {
			transform: scale(0.25);
			opacity: 0.75;
		}
		100% {
			transform: scale(1.4);
			opacity: 0;
		}
	}

	@keyframes ny-secret-burst {
		0% {
			transform: scale(0.6);
			opacity: 0;
		}
		8% {
			opacity: 0.75;
		}
		30% {
			transform: scale(1.05);
			opacity: 0.25;
		}
		45% {
			transform: scale(1.12);
			opacity: 0;
		}
		100% {
			opacity: 0;
			transform: scale(0.6);
		}
	}

	@keyframes ny-twinkle {
		from {
			transform: scale(0.8);
			opacity: var(--ny-star-op, 0.4);
		}
		to {
			transform: scale(1.25);
			opacity: 1;
		}
	}

	@media (max-width: 480px) {
		.ny-secret__burst--red {
			display: none;
		}

		.ny-secret__quote br {
			display: none;
		}
	}
</style>
