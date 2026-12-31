<script lang="ts">
	/**
	 * 新年祝福互动 · 新岁签
	 * 点按按钮会随机抽取一条不重复的祝福并打开模态对话框：
	 * 「再抽一张」「复制祝福」都真实可用，粒子光点由 DOM + CSS 动画组成。
	 */
	import { onDestroy } from "svelte";
	import { newYearBlessings } from "./data";

	type Particle = {
		dx: number;
		dy: number;
		delay: number;
		size: number;
		color: string;
	};

	let current = $state(0);
	let burst = $state(0);
	let dialog = $state<HTMLDialogElement | null>(null);
	let copied = $state<"idle" | "copied" | "failed">("idle");
	let particles = $state<Particle[]>([]);
	let copyTimer: ReturnType<typeof setTimeout> | undefined;
	let previousOverflow = "";

	function makeParticles(): Particle[] {
		return Array.from({ length: 22 }, () => {
			const angle = Math.random() * Math.PI * 2;
			const distance = 55 + Math.random() * 150;
			return {
				dx: Math.round(Math.cos(angle) * distance),
				dy: Math.round(Math.sin(angle) * distance * 0.82),
				delay: Math.round(Math.random() * 140),
				size: +(2 + Math.random() * 3).toFixed(1),
				color: Math.random() < 0.32 ? "var(--ny-red)" : "var(--ny-gold)",
			};
		});
	}

	function pick() {
		const total = newYearBlessings.length;
		if (total > 1) {
			let next = Math.floor(Math.random() * total);
			// 避免连续抽到同一条祝福
			if (next === current) next = (next + 1 + Math.floor(Math.random() * (total - 1))) % total;
			current = next;
		}
		burst += 1;
		particles = makeParticles();
		copied = "idle";
	}

	function open() {
		pick();
		if (!dialog) return;
		previousOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = "hidden";
		dialog.showModal();
	}

	function close() {
		dialog?.close();
	}

	function onClose() {
		document.documentElement.style.overflow = previousOverflow;
		clearTimeout(copyTimer);
		copied = "idle";
	}

	function onDialogClick(event: MouseEvent) {
		if (event.target === dialog) dialog?.close();
	}

	async function copy() {
		const blessing = newYearBlessings[current] ?? "";
		if (!blessing) return;

		const text = `${blessing}\n—— 2027 · 新岁启封`;
		let ok = false;

		try {
			if (navigator.clipboard?.writeText) {
				await navigator.clipboard.writeText(text);
				ok = true;
			}
		} catch {
			ok = false;
		}

		if (!ok) {
			// 老浏览器 / 非安全上下文的兜底：临时 textarea + execCommand
			const area = document.createElement("textarea");
			area.value = text;
			area.setAttribute("readonly", "");
			area.style.position = "fixed";
			area.style.top = "-1000px";
			area.style.opacity = "0";
			(dialog ?? document.body).appendChild(area);
			area.select();
			try {
				ok = document.execCommand("copy");
			} catch {
				ok = false;
			}
			area.remove();
		}

		copied = ok ? "copied" : "failed";
		clearTimeout(copyTimer);
		copyTimer = setTimeout(() => {
			copied = "idle";
		}, 2400);
	}

	onDestroy(() => {
		clearTimeout(copyTimer);
		if (typeof document === "undefined") return;
		if (dialog?.open) dialog.close();
		if (document.documentElement.style.overflow === "hidden") {
			document.documentElement.style.overflow = previousOverflow;
		}
	});
</script>

<section class="ny-blessing" id="ny-blessing" aria-labelledby="ny-blessing-title">
	<div class="ny-blessing__aura" aria-hidden="true"></div>
	<p class="ny-overline">03 / BLESSING</p>
	<h2 class="ny-blessing__title" id="ny-blessing-title">抽一句，写给 2027 的你</h2>
	<p class="ny-blessing__desc">
		十六句新岁签，随机落在你手里。<br />
		喜欢就复制带走，不喜欢就再抽一张。
	</p>
	<button type="button" class="ny-btn ny-btn--red ny-blessing__cta" onclick={open}>
		<span class="ny-blessing__cta-star" aria-hidden="true">✦</span>
		领取我的新年祝福
	</button>
	<p class="ny-blessing__hint">每一次抽取，都是只属于此刻的随机。</p>
</section>

<dialog
	bind:this={dialog}
	class="ny-blessing__dialog"
	aria-labelledby="ny-blessing-dialog-title"
	onclose={onClose}
	onclick={onDialogClick}
>
	<div class="ny-blessing__modal">
		<div class="ny-blessing__fx" aria-hidden="true">
			{#key burst}
				{#each particles as particle}
					<span
						style={`--dx:${particle.dx}px;--dy:${particle.dy}px;--delay:${particle.delay}ms;--size:${particle.size}px;--pcolor:${particle.color}`}
					></span>
				{/each}
			{/key}
		</div>

		<button type="button" class="ny-blessing__close" aria-label="关闭祝福弹窗" onclick={close}>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				<path d="M6 6l12 12M18 6L6 18" />
			</svg>
		</button>

		<div class="ny-blessing__content">
			<p class="ny-blessing__modal-overline">NEW YEAR SIGN · 2027</p>
			<h3 class="ny-blessing__modal-title" id="ny-blessing-dialog-title">你的新岁签</h3>

			{#key burst}
				<blockquote class="ny-blessing__quote">{newYearBlessings[current]}</blockquote>
				<p class="ny-blessing__sign">— 2027 · 新岁启封</p>
			{/key}

			<div class="ny-blessing__actions">
				<button type="button" class="ny-btn ny-btn--ghost" onclick={pick}>再抽一张</button>
				<button type="button" class="ny-btn ny-btn--primary" onclick={copy}>
					{copied === "copied" ? "已复制 ✓" : "复制祝福"}
				</button>
			</div>

			<p class="ny-blessing__copy-state" aria-live="polite">
				{copied === "copied"
					? "祝福已复制到剪贴板"
					: copied === "failed"
						? "复制失败，请手动选择文字复制"
						: ""}
			</p>
		</div>
	</div>
</dialog>

<style>
	.ny-blessing {
		position: relative;
		overflow: hidden;
		padding: clamp(2.75rem, 5.5vw, 5rem) clamp(1.25rem, 4vw, 3.5rem);
		border: 1px solid var(--ny-line);
		border-radius: var(--ny-radius);
		background:
			radial-gradient(70% 90% at 50% 0%, rgba(224, 74, 63, 0.1), transparent 62%),
			linear-gradient(170deg, #0c0d10 0%, #08090b 100%);
		text-align: center;
	}

	.ny-blessing__aura {
		position: absolute;
		top: -40%;
		left: 50%;
		width: 38rem;
		height: 38rem;
		transform: translateX(-50%);
		border-radius: 50%;
		background: radial-gradient(circle, rgba(216, 195, 156, 0.1), transparent 65%);
		pointer-events: none;
	}

	.ny-blessing :global(.ny-overline) {
		justify-content: center;
	}

	.ny-blessing__title {
		margin: 0.9rem 0 0;
		font-size: clamp(1.75rem, 3.8vw, 3rem);
		font-weight: 500;
		line-height: 1.25;
		letter-spacing: 0.06em;
		color: var(--ny-ink);
	}

	.ny-blessing__desc {
		margin: 1.15rem auto 0;
		max-width: 30rem;
		font-size: clamp(0.95rem, 1.3vw, 1.05rem);
		line-height: 1.9;
		letter-spacing: 0.03em;
		color: var(--ny-ink-soft);
	}

	.ny-blessing__cta {
		margin-top: 1.5rem;
		min-height: 3.25rem;
		padding: 0 1.8rem;
		font-size: 1rem;
	}

	.ny-blessing__cta-star {
		display: inline-block;
		animation: ny-blessing-star 3.2s ease-in-out infinite;
	}

	.ny-blessing__hint {
		margin: 1rem 0 0;
		font-size: 0.75rem;
		letter-spacing: 0.1em;
		color: var(--ny-muted);
	}

	/* ---------- dialog ---------- */
	.ny-blessing__dialog {
		position: fixed;
		inset: 0;
		width: min(92vw, 34rem);
		max-width: none;
		max-height: 92dvh;
		margin: auto;
		padding: 0;
		overflow: auto;
		border: 0;
		border-radius: var(--ny-radius);
		background: transparent;
		color: var(--ny-ink);
	}

	.ny-blessing__dialog::backdrop {
		background: rgba(4, 5, 7, 0.78);
		backdrop-filter: blur(8px);
	}

	.ny-blessing__dialog[open] {
		animation: ny-dialog-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.ny-blessing__modal {
		position: relative;
		overflow: hidden;
		padding: clamp(1.75rem, 5vw, 2.75rem);
		border: 1px solid var(--ny-line-strong);
		border-radius: var(--ny-radius);
		background:
			radial-gradient(90% 70% at 50% 0%, rgba(216, 195, 156, 0.08), transparent 60%),
			linear-gradient(155deg, #101216 0%, #08090b 75%);
		box-shadow: 0 30px 90px rgba(0, 0, 0, 0.55);
		text-align: center;
	}

	.ny-blessing__fx {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}

	.ny-blessing__fx span {
		position: absolute;
		top: 42%;
		left: 50%;
		width: var(--size);
		height: var(--size);
		border-radius: 50%;
		background: var(--pcolor);
		box-shadow: 0 0 8px var(--pcolor);
		opacity: 0;
		animation: ny-particle 0.95s ease-out var(--delay) both;
	}

	.ny-blessing__close {
		position: absolute;
		top: 0.85rem;
		right: 0.85rem;
		z-index: 2;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.25rem;
		height: 2.25rem;
		padding: 0;
		border: 1px solid var(--ny-line);
		border-radius: 999px;
		background: rgba(255, 255, 255, 0.03);
		color: var(--ny-ink-soft);
		cursor: pointer;
		transition:
			background-color 0.2s ease,
			color 0.2s ease;
	}

	.ny-blessing__close:hover {
		background: rgba(255, 255, 255, 0.1);
		color: var(--ny-ink);
	}

	.ny-blessing__close:focus-visible {
		outline: 2px solid var(--ny-gold);
		outline-offset: 2px;
	}

	.ny-blessing__close svg {
		width: 0.95rem;
		height: 0.95rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
	}

	.ny-blessing__content {
		position: relative;
		z-index: 1;
	}

	.ny-blessing__modal-overline {
		margin: 0;
		font-family: var(--m3e-font-mono-family, ui-monospace, Consolas, monospace);
		font-size: 0.66rem;
		letter-spacing: 0.26em;
		color: var(--ny-gold);
	}

	.ny-blessing__modal-title {
		margin: 0.65rem 0 0;
		font-size: 1rem;
		font-weight: 500;
		letter-spacing: 0.2em;
		color: var(--ny-ink-soft);
	}

	.ny-blessing__quote {
		margin: 1.15rem auto 0.75rem;
		max-width: 26rem;
		padding: 0;
		border: 0;
		font-size: clamp(1.2rem, 2.6vw, 1.65rem);
		font-weight: 400;
		line-height: 1.9;
		letter-spacing: 0.03em;
		color: var(--ny-ink);
		text-wrap: pretty;
		animation: ny-quote-in 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) both;
	}

	.ny-blessing__quote::before {
		content: "“";
		display: block;
		height: 0.5em;
		margin-bottom: 0.15em;
		font-family: Georgia, "Times New Roman", serif;
		font-size: 2.6em;
		line-height: 0.7;
		color: var(--ny-gold);
		opacity: 0.65;
	}

	.ny-blessing__sign {
		margin: 0;
		font-size: 0.78rem;
		letter-spacing: 0.14em;
		color: var(--ny-muted);
	}

	.ny-blessing__actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.7rem;
		margin-top: 1.6rem;
	}

	.ny-blessing__copy-state {
		min-height: 1.25rem;
		margin: 0.7rem 0 0;
		font-size: 0.75rem;
		letter-spacing: 0.05em;
		color: var(--ny-gold);
	}

	@keyframes ny-dialog-in {
		from {
			opacity: 0;
			transform: translateY(0.75rem) scale(0.97);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}

	@keyframes ny-quote-in {
		from {
			opacity: 0;
			transform: translateY(0.4rem);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes ny-particle {
		0% {
			transform: translate(-50%, -50%) scale(1);
			opacity: 1;
		}
		100% {
			transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0.2);
			opacity: 0;
		}
	}

	@keyframes ny-blessing-star {
		50% {
			transform: rotate(20deg) scale(1.18);
			opacity: 0.7;
		}
	}

	@media (max-width: 480px) {
		.ny-blessing__desc br {
			display: none;
		}

		.ny-blessing__actions {
			flex-direction: column;
		}

		.ny-blessing__actions :global(.ny-btn) {
			width: 100%;
		}
	}
</style>
