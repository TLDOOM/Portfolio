<script>
	import { onMount } from 'svelte';
	import mylogo from '$lib/assets/my_logo.png';
	import '../app.css';
	import '@fontsource-variable/manrope';
	import Silk from '$lib/components/Silk.svelte';

	const navItems = [
		{ id: 'home', label: 'Home' },
		{ id: 'about', label: 'About' },
		{ id: 'projects', label: 'Projects' },
		{ id: 'contact', label: 'Contact' }
	];

	let activeSection = 'home';
	let isMenuOpen = false;
	let scrollProgress = 0;
	let isHeaderHidden = false;

	onMount(() => {
		const sectionElements = navItems
			.map((item) => document.getElementById(item.id))
			.filter(Boolean);

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => b.intersectionRatio - a.intersectionRatio);

				if (visible[0]?.target?.id) {
					activeSection = visible[0].target.id;
				}
			},
			{
				rootMargin: '-20% 0px -55% 0px',
				threshold: [0.1, 0.25, 0.5, 0.75]
			}
		);

		sectionElements.forEach((section) => observer.observe(section));

		let lastDirectionChangeY = window.scrollY;
		const updateScrollProgress = () => {
			const root = document.documentElement;
			const maxScroll = root.scrollHeight - root.clientHeight;
			const y = window.scrollY;
			scrollProgress = maxScroll > 0 ? (root.scrollTop / maxScroll) * 100 : 0;

			// Show near the top; otherwise hide on downward scroll and reveal on upward scroll.
			// The threshold filters out tiny trackpad/touch scroll movements.
			if (y <= 72 || isMenuOpen) {
				isHeaderHidden = false;
				lastDirectionChangeY = y;
				return;
			}

			const delta = y - lastDirectionChangeY;
			if (Math.abs(delta) >= 8) {
				isHeaderHidden = delta > 0;
				lastDirectionChangeY = y;
			}
		};

		updateScrollProgress();
		window.addEventListener('scroll', updateScrollProgress, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', updateScrollProgress);
		};
	});

	function closeMenu() {
		isMenuOpen = false;
	}
</script>

<svelte:head>
	<meta name="theme-color" content="#07150d" />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>

<div class="scroll-track" aria-hidden="true">
	<div class="scroll-progress" style={`width: ${scrollProgress}%`}></div>
</div>

<div class="silk-background" aria-hidden="true">
	<Silk
		speed={6.5}
		scale={1.45}
		color="#18632e"
		noiseIntensity={2.75}
		rotation={2.2}
	/>
</div>

<header class="site-header" class:is-hidden={isHeaderHidden}>
	<a class="brand" href="#home" aria-label="Back to top" on:click={closeMenu}>
		<img src={mylogo} alt="Tracy Lansang logo" />
	</a>

	<nav class="desktop-nav" aria-label="Primary navigation">
		{#each navItems as item}
			<a
				href={`#${item.id}`}
				class:active={activeSection === item.id}
				aria-current={activeSection === item.id ? 'location' : undefined}
			>
				{item.label}
			</a>
		{/each}
	</nav>

	<button
		class="menu-button"
		type="button"
		aria-label="Toggle navigation"
		aria-expanded={isMenuOpen}
		on:click={() => (isMenuOpen = !isMenuOpen)}
	>
		<span></span>
		<span></span>
	</button>

	{#if isMenuOpen}
		<nav class="mobile-nav" aria-label="Mobile navigation">
			{#each navItems as item}
				<a
					href={`#${item.id}`}
					class:active={activeSection === item.id}
					on:click={closeMenu}
				>
					{item.label}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<main id="main-content">
	<slot />
</main>

<footer class="site-footer">
	<div>
		<p>© {new Date().getFullYear()} Tracy Lansang</p>
		<a href="#home">Back to top ↑</a>
	</div>
</footer>

<style>
	:global(:root) {
		font-family: 'Manrope Variable', sans-serif;
		color-scheme: dark;

		--page-width: 1180px;
		--page-gutter: 2rem;

		--bg: #07150d;
		--surface: #141922;
		--surface-2: #1a202a;
		--text: #f3efe8;
		--muted: #9aa3ae;
		--accent: #dfd0b8;
		--line: rgba(255, 255, 255, 0.1);

		background: var(--bg);
	}

	:global(html) {
		scroll-behavior: smooth;
		scroll-padding-top: 7rem;
		background: var(--bg);
	}

	:global(body) {
		margin: 0;
		min-width: 320px;
		min-height: 100vh;
		background: var(--bg);
		color: var(--text);
		font-family: 'Manrope Variable', sans-serif;
		-webkit-font-smoothing: antialiased;
	}

	:global(*) {
		box-sizing: border-box;
	}

	:global(::selection) {
		background: var(--accent);
		color: #11151b;
	}

	:global(a),
	:global(button) {
		-webkit-tap-highlight-color: transparent;
	}

	:global(a:focus-visible),
	:global(button:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 4px;
	}

	.skip-link {
		position: fixed;
		left: 1rem;
		top: -4rem;
		z-index: 100;
		padding: 0.75rem 1rem;
		border-radius: 0.7rem;
		background: var(--accent);
		color: #11151b;
		font-weight: 700;
		transition: top 160ms ease;
	}

	.skip-link:focus {
		top: 1rem;
	}

	.scroll-track {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: 2px;
		z-index: 60;
		background: transparent;
	}

	.scroll-progress {
		height: 100%;
		background: var(--accent);
		transition: width 80ms linear;
	}

	.silk-background {
		position: fixed;
		inset: 0;
		z-index: 0;
		width: 100%;
		height: 100svh;
		overflow: hidden;
		pointer-events: none;
	}

	.site-header {
		position: fixed;
		top: 1rem;
		left: 50%;
		z-index: 50;

		display: flex;
		width: min(var(--page-width), calc(100% - var(--page-gutter)));
		min-height: 4.25rem;
		transform: translate3d(-50%, 0, 0);
		align-items: center;
		justify-content: space-between;

		padding: 0.55rem 0.7rem 0.55rem 0.85rem;

		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 1.15rem;

		background: rgba(7, 20, 13, 0.58);
		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.035),
			0 14px 42px rgba(0, 0, 0, 0.2);

		backdrop-filter: blur(22px) saturate(125%);
		-webkit-backdrop-filter: blur(22px) saturate(125%);
		/* Animate position and fade; keep visibility until the upward slide completes. */
		transition:
			transform 420ms cubic-bezier(0.22, 1, 0.36, 1),
			opacity 280ms ease,
			visibility 0s linear 0s;
		will-change: transform, opacity;
	}

	.site-header.is-hidden,
	:global(body.portfolio-modal-open) .site-header {
		transform: translate3d(-50%, calc(-100% - 2rem), 0);
		opacity: 0;
		visibility: hidden;
		pointer-events: none;
		/* Hiding visibility immediately would cancel the slide animation. */
		transition-delay: 0ms, 0ms, 420ms;
	}

	.brand {
		display: grid;
		width: 3rem;
		height: 3rem;
		place-items: center;
		border-radius: 0.8rem;
		transition:
			background 180ms ease,
			transform 180ms ease;
	}

	.brand:hover {
		background: rgba(255, 255, 255, 0.05);
		transform: translateY(-1px);
	}

	.brand img {
		display: block;
		width: 2rem;
		height: 2rem;
		object-fit: contain;
	}

	.desktop-nav {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.desktop-nav a,
	.mobile-nav a {
		color: var(--muted);
		text-decoration: none;
		font-size: 0.88rem;
		font-weight: 650;
		letter-spacing: 0.01em;
		transition:
			color 180ms ease,
			background 180ms ease;
	}

	.desktop-nav a {
		padding: 0.68rem 0.9rem;
		border-radius: 0.75rem;
	}

	.desktop-nav a:hover,
	.desktop-nav a.active,
	.mobile-nav a:hover,
	.mobile-nav a.active {
		background: rgba(223, 208, 184, 0.1);
		color: var(--text);
	}

	.menu-button {
		display: none;
		width: 2.8rem;
		height: 2.8rem;
		border: 0;
		border-radius: 0.75rem;
		background: rgba(255, 255, 255, 0.05);
		cursor: pointer;
	}

	.menu-button span {
		display: block;
		width: 1.1rem;
		height: 1px;
		margin: 0.28rem auto;
		background: var(--text);
	}

	.mobile-nav {
		position: absolute;
		top: calc(100% + 0.55rem);
		left: 0;

		display: grid;
		width: 100%;
		gap: 0.35rem;

		padding: 0.6rem;
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 1rem;

		background: rgba(7, 20, 13, 0.88);
		box-shadow: 0 18px 50px rgba(0, 0, 0, 0.3);

		backdrop-filter: blur(22px) saturate(125%);
		-webkit-backdrop-filter: blur(22px) saturate(125%);
	}

	.mobile-nav a {
		padding: 0.9rem 1rem;
		border-radius: 0.75rem;
	}

	main {
		position: relative;
		z-index: 1;
	}

	/* A modal is rendered inside <main>; raise its stacking context above the header. */
	:global(body.portfolio-modal-open) main {
		z-index: 80;
	}

	.site-footer {
		position: relative;
		z-index: 1;
		padding: 0 1rem 2rem;
	}

	.site-footer > div {
		display: flex;
		width: min(var(--page-width), 100%);
		margin: 0 auto;
		align-items: center;
		justify-content: space-between;

		padding-top: 1.5rem;
		border-top: 1px solid var(--line);

		color: var(--muted);
		font-size: 0.82rem;
	}

	.site-footer p {
		margin: 0;
	}

	.site-footer a {
		color: var(--text);
		text-decoration: none;
	}

	@media (max-width: 680px) {
		:global(:root) {
			--page-gutter: 1.25rem;
		}

		.site-header {
			top: 0.65rem;
		}

		.desktop-nav {
			display: none;
		}

		.menu-button {
			display: block;
		}

		.site-footer > div {
			align-items: flex-start;
			gap: 1rem;
			flex-direction: column;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		:global(html) {
			scroll-behavior: auto;
		}

		:global(*),
		:global(*::before),
		:global(*::after) {
			scroll-behavior: auto !important;
			transition-duration: 0.01ms !important;
			animation-duration: 0.01ms !important;
			animation-iteration-count: 1 !important;
		}
	}
</style>
