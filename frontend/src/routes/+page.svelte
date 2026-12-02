<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { onDestroy } from 'svelte';
	import Scene from './Scene.svelte';
	import { projects, type Project } from '$lib/data/projects';
	import { techStack, type Tech } from '$lib/data/technologies';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import ProjectShowcase from '$lib/components/ProjectShowcase.svelte';
	import gitlogo from '$lib/assets/github.png';
	import linklogo from '$lib/assets/linkedin.png';
	import me from '$lib/assets/me.jpg';
	import hidden from '$lib/assets/hidden.jpg';
	import pyCert from '$lib/assets/Py_Cert.jpg';
	import pmiCert from '$lib/assets/PMI_Cert.jpg';
	import ccna from '$lib/assets/CCNA.jpg';
	import devnet from '$lib/assets/Devnet.jpg';
	import juniorCyber from '$lib/assets/JuniorCyber.jpg';

	const certifications = [
		{ name: 'Cisco DevNet Associate', image: devnet },
		{ name: 'Python Certification', image: pyCert },
		{ name: 'Cisco CCNA', image: ccna },
		{ name: 'PMI Certification', image: pmiCert },
		{ name: 'CompTIA Junior Cybersecurity Analyst', image: juniorCyber }
	];

	const interests = [
		'Web Development',
		'Software Engineering',
		'Computer Science Education',
		'Full-Stack Development'
	];

	let selectedTech: Tech | null = null;
	let selectedProject: Project | null = null;
	let selectedProjectIndex = 0;
	let showCertGallery = false;
	let currentCertIndex = 0;
	let touchStartX = 0;
	let profileAlternate = false;
	let hoverTimeout: ReturnType<typeof setTimeout> | undefined;

	let originalBodyOverflow: string | null = null;

	function lockBody() {
		if (typeof document === 'undefined') return;
		if (originalBodyOverflow === null) originalBodyOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		document.body.classList.add('portfolio-modal-open');
	}

	function unlockBody() {
		if (typeof document === 'undefined') return;
		document.body.style.overflow = originalBodyOverflow ?? '';
		originalBodyOverflow = null;
		document.body.classList.remove('portfolio-modal-open');
	}

	// Prevent a stuck scroll lock if this route ever unmounts while a modal is open.
	onDestroy(unlockBody);

	function openTech(tech: Tech) {
		selectedTech = tech;
		lockBody();
	}

	function closeTech() {
		selectedTech = null;
		unlockBody();
	}

	function openProject(project: Project, index: number) {
		selectedProject = project;
		selectedProjectIndex = index;
		lockBody();
	}

	function closeProject() {
		selectedProject = null;
		unlockBody();
	}

	function projectItems() {
		return projects;
	}

	function navigateProject(direction: 'next' | 'prev') {
		const items = projectItems();
		const nextIndex = direction === 'next' ? selectedProjectIndex + 1 : selectedProjectIndex - 1;
		if (nextIndex >= 0 && nextIndex < items.length) {
			selectedProjectIndex = nextIndex;
			selectedProject = items[nextIndex];
		}
	}

	function splitProjectTypes(projectType: string) {
		return projectType
			.split('|')
			.map((type) => type.trim())
			.filter(Boolean);
	}

	function openCertGallery(index = 0) {
		currentCertIndex = index;
		showCertGallery = true;
		lockBody();
	}

	function closeCertGallery() {
		showCertGallery = false;
		unlockBody();
	}

	function nextCert() {
		currentCertIndex = (currentCertIndex + 1) % certifications.length;
	}

	function prevCert() {
		currentCertIndex = (currentCertIndex - 1 + certifications.length) % certifications.length;
	}

	function handleTouchStart(event: TouchEvent) {
		touchStartX = event.changedTouches[0].screenX;
	}

	function handleTouchEnd(event: TouchEvent) {
		const delta = event.changedTouches[0].screenX - touchStartX;
		if (Math.abs(delta) < 50) return;
		delta < 0 ? nextCert() : prevCert();
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			if (selectedProject) closeProject();
			else if (selectedTech) closeTech();
			else if (showCertGallery) closeCertGallery();
			return;
		}

		if (selectedProject) {
			if (event.key === 'ArrowLeft') navigateProject('prev');
			if (event.key === 'ArrowRight') navigateProject('next');
		} else if (showCertGallery) {
			if (event.key === 'ArrowLeft') prevCert();
			if (event.key === 'ArrowRight') nextCert();
		}
	}

	function handleProfileEnter() {
		hoverTimeout = setTimeout(() => (profileAlternate = true), 5000);
	}

	function handleProfileLeave() {
		if (hoverTimeout) clearTimeout(hoverTimeout);
		profileAlternate = false;
	}
</script>

<svelte:window on:keydown={handleKeydown} />


<svelte:head>
	<title>Tracy Lansang — Software Engineer</title>
	<meta
		name="description"
		content="Portfolio of Tracy Lansang, an aspiring software engineer interested in full-stack development, computer science education, and building practical software experiences."
	/>
</svelte:head>

<section id="home" class="hero section-shell" aria-labelledby="hero-title">
	<div class="hero-grid">
		<div class="hero-copy">
			<p class="eyebrow">Software Engineer</p>
			<h1 id="hero-title">
				<span>Tracy</span>
				<strong>Lansang.</strong>
			</h1>
			<p class="hero-lede">
				I build full-stack software and interactive web experiences while continuously expanding the
				technical range I can bring to a problem.
			</p>
			<div class="hero-actions" aria-label="Portfolio shortcuts">
				<a class="primary-action" href="#projects">Explore my work <span>↘</span></a>
				<a class="secondary-action" href="#about">About me</a>
			</div>
			<div class="hero-meta">
				<span>Current focus</span>
				<p>Full-stack development · Software engineering · CS education</p>
			</div>
		</div>

		<div class="scene-wrap">
			<div class="scene-glow"></div>
			<div class="scene-frame" aria-label="Interactive 3D composition">
				<Scene />
			</div>
			<p class="scene-note"><span></span> Interactive scene</p>
		</div>
	</div>

	
</section>

<section id="about" class="section-shell content-section" aria-labelledby="about-title">
	<div class="section-heading split-heading">
		<div>
			<p class="eyebrow">01 · About</p>
			<h2 id="about-title">Learning broadly now, with teaching as the long-term goal.</h2>
		</div>
		<p class="section-sidecopy">
			I am Tracy Lansang, an aspiring software engineer. My goal in life is to learn and accumulate
			experience as much as possible, as the end goal of my journey is to be able to teach Computer
			Science at a university level.
		</p>
	</div>

	<div class="about-grid">
		<button
			type="button"
			class="profile-card"
			on:mouseenter={handleProfileEnter}
			on:mouseleave={handleProfileLeave}
			on:click={() => (profileAlternate = !profileAlternate)}
			aria-label="Toggle profile image easter egg"
		>
			<div class="profile-image-wrap">
				<img src={profileAlternate ? hidden : me} alt="Tracy Lansang" />
			</div>
			
		</button>

		<div class="about-details">
			<div class="about-statement">
				<p class="kicker">What I’m drawn to</p>
				<p>
					The overlap between web development, software engineering, full-stack systems, and the
					kind of understanding that can eventually be taught to somebody else.
				</p>
			</div>

			<ul class="interest-list" aria-label="Areas of interest">
				{#each interests as interest, index}
					<li><span>0{index + 1}</span>{interest}</li>
				{/each}
			</ul>
		</div>
	</div>

	<div class="tech-block">
		<div class="mini-heading">
			<div>
				<p class="eyebrow">Working stack</p>
				<h3>Tools I’m currently building with.</h3>
			</div>
			<p>Select a technology to see how I use it.</p>
		</div>

		<div class="tech-grid">
			{#each techStack as tech}
				<button class="tech-card" type="button" on:click={() => openTech(tech)}>
					<div class="tech-icon">
						{#if tech.icon}<img src={tech.icon} alt="" />{:else}<span aria-hidden="true">⌘</span>{/if}
					</div>
					<div>
						<span>0{tech.id}</span>
						<h4>{tech.name}</h4>
					</div>
					<i aria-hidden="true">↗</i>
				</button>
			{/each}
		</div>
	</div>

	<div class="credentials-block">
		<div class="mini-heading">
			<div>
				<p class="eyebrow">Credentials</p>
				<h3>Certifications and continued learning.</h3>
			</div>
			<p>Open any certificate for the full gallery. Use arrow keys or swipe to move through it.</p>
		</div>

		<div class="credential-grid">
			{#each certifications as cert, index}
				<button type="button" class="credential-card" on:click={() => openCertGallery(index)}>
					<div class="credential-thumb">
						<img src={cert.image} alt={`${cert.name} certificate preview`} />
					</div>
					<div class="credential-copy">
						<span>{String(index + 1).padStart(2, '0')}</span>
						<h4>{cert.name}</h4>
					</div>
				</button>
			{/each}
		</div>
	</div>
</section>

<section id="projects" class="section-shell content-section projects-section" aria-labelledby="projects-title">
	<div class="section-heading split-heading">
		<div>
			<p class="eyebrow">02 · Projects</p>
			<h2 id="projects-title">Current work, without hiding the details behind another page.</h2>
		</div>
		<p class="section-sidecopy">
			Explore projects built across different tools and disciplines. Select a project for the
			full description, tech stack, screenshots, and available links.
		</p>
	</div>

	{#if projects.length === 0}
		<div class="empty-state">Project showcases are coming soon. I am preparing screenshots and write-ups.</div>
	{:else}
		<div class="project-grid">
			{#each projects as project, index}
  		<ProjectCard {project} {index} onOpen={() => openProject(project, index)} />
	{/each}
		</div>
	{/if}


</section>

<section id="contact" class="section-shell contact-section" aria-labelledby="contact-title">
	<div class="contact-panel">
		<div class="contact-copy">
			<p class="eyebrow">03 · Contact</p>
			<h2 id="contact-title">Have an inquiry or something worth building together?</h2>
			<p>Feel free to get in touch. Email is the fastest way to reach me.</p>
			<div class="contact-actions">
				<a class="primary-action" href="mailto:tjlansang123@gmail.com">Send me an email <span>↗</span></a>
				<a class="secondary-action" href="tel:+639159735829">Call</a>
			</div>
		</div>

		<div class="contact-details">
			<div>
				<span>Email</span>
				<a href="mailto:tjlansang123@gmail.com">tjlansang123@gmail.com</a>
			</div>
			<div>
				<span>Phone</span>
				<a href="tel:+639159735829">0915 973 5829</a>
			</div>
			<div class="social-row">
				<a href="https://github.com/TLDOOM" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
					<img src={gitlogo} alt="" />
					<span>GitHub</span>
				</a>
				<a href="https://www.linkedin.com/in/tracy-lansang-315673297/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
					<img src={linklogo} alt="" />
					<span>LinkedIn</span>
				</a>
			</div>
		</div>
	</div>
</section>

{#if selectedTech}
	<div class="modal-backdrop" transition:fade={{ duration: 160 }} on:click={closeTech} role="presentation">
		<div class="detail-modal compact-modal" transition:fly={{ y: 24, duration: 220 }} on:click|stopPropagation role="dialog" aria-modal="true" aria-labelledby="tech-modal-title">
			<button class="modal-close" type="button" on:click={closeTech} aria-label="Close technology details">✕</button>
			<div class="modal-icon">{#if selectedTech.icon}<img src={selectedTech.icon} alt="" />{:else}<span aria-hidden="true">⌘</span>{/if}</div>
			<p class="eyebrow">Technology</p>
			<h2 id="tech-modal-title">{selectedTech.name}</h2>
			<p>{selectedTech.description}</p>
		</div>
	</div>
{/if}

{#if selectedProject}
  <ProjectShowcase
    project={selectedProject}
    index={selectedProjectIndex}
    total={projects.length}
    onClose={closeProject}
    onPrevious={() => navigateProject('prev')}
    onNext={() => navigateProject('next')}
  />
{/if}

{#if showCertGallery}
	<div class="modal-backdrop gallery-backdrop" transition:fade={{ duration: 160 }} on:click={closeCertGallery} role="presentation">
		<div class="gallery-modal" on:click|stopPropagation on:touchstart={handleTouchStart} on:touchend={handleTouchEnd} role="dialog" aria-modal="true" aria-label="Certification gallery">
			<button class="modal-close" type="button" on:click={closeCertGallery} aria-label="Close certification gallery">✕</button>
			<button class="gallery-nav previous" type="button" on:click={prevCert} aria-label="Previous certificate">←</button>
			<div class="gallery-stage">
				{#key currentCertIndex}
					<img transition:fade={{ duration: 120 }} src={certifications[currentCertIndex].image} alt={certifications[currentCertIndex].name} />
				{/key}
				<div>
					<strong>{certifications[currentCertIndex].name}</strong>
					<span>{currentCertIndex + 1} / {certifications.length}</span>
				</div>
			</div>
			<button class="gallery-nav next" type="button" on:click={nextCert} aria-label="Next certificate">→</button>
		</div>
	</div>
{/if}

<style>
	.section-shell {
		width: min(1180px, calc(100% - 2rem));
		margin: 0 auto;
	}

	.hero {
		position: relative;
		display: grid;
		min-height: 100svh;
		align-items: center;
		padding: 8.5rem 0 5rem;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 0.95fr) minmax(430px, 1.05fr);
		align-items: center;
		gap: clamp(2rem, 5vw, 6rem);
	}

	.eyebrow {
		margin: 0 0 1.35rem;
		color: var(--accent);
		font-size: 0.72rem;
		font-weight: 760;
		letter-spacing: 0.16em;
		text-transform: uppercase;
	}

	h1,
	h2,
	h3,
	h4,
	p {
		text-wrap: pretty;
	}

	h1 {
		margin: 0;
		font-size: clamp(4.2rem, 9vw, 8.7rem);
		font-weight: 550;
		letter-spacing: -0.07em;
		line-height: 0.84;
	}

	h1 span,
	h1 strong {
		display: block;
	}

	h1 strong {
		margin-left: clamp(0rem, 4vw, 3rem);
		color: var(--accent);
		font-weight: 780;
	}

	.hero-lede {
		max-width: 38rem;
		margin: 2.2rem 0 0;
		color: #c0c7d0;
		font-size: clamp(1.03rem, 1.6vw, 1.26rem);
		line-height: 1.75;
	}

	.hero-actions,
	.contact-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2rem;
	}

	.primary-action,
	.secondary-action {
		display: inline-flex;
		min-height: 3.15rem;
		align-items: center;
		justify-content: center;
		border: 1px solid transparent;
		border-radius: 0.9rem;
		padding: 0.7rem 1.1rem;
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 760;
		transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
	}

	.primary-action {
		gap: 1rem;
		background: var(--accent);
		color: #11151b;
	}

	.secondary-action {
		border-color: var(--line);
		background: rgba(255, 255, 255, 0.025);
		color: var(--text);
	}

	.primary-action:hover,
	.secondary-action:hover {
		transform: translateY(-2px);
	}

	.secondary-action:hover {
		border-color: rgba(223, 208, 184, 0.35);
		background: rgba(223, 208, 184, 0.06);
	}

	.hero-meta {
		display: flex;
		max-width: 38rem;
		align-items: baseline;
		gap: 1.1rem;
		margin-top: 2.8rem;
		padding-top: 1.1rem;
		border-top: 1px solid var(--line);
	}

	.hero-meta span,
	.contact-details span,
	.modal-index span {
		color: #737c87;
		font-size: 0.68rem;
		font-weight: 760;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.hero-meta p {
		margin: 0;
		color: #b7bec7;
		font-size: 0.82rem;
	}

	.scene-wrap {
		position: relative;
		height: min(66vh, 650px);
		min-height: 470px;
		
	}

	.scene-frame {
		position: absolute;
		inset: 0;
		overflow: hidden;
		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: clamp(1.5rem, 3vw, 2.5rem);
		box-shadow: 0 30px 10px rgba(0, 0, 0, 0.1);
		background: rgba(15, 20, 24, 0.1);
		backdrop-filter: blur(24px) saturate(120%);
		-webkit-backdrop-filter: blur(18px) saturate(120%);
	}

	.scene-glow {
		position: absolute;
		inset: 15% 0 0 15%;
		border-radius: 50%;
		background: rgba(223, 208, 184, 0.12);
		filter: blur(180px);
	}

	.scene-note {
		position: absolute;
		right: 1.2rem;
		bottom: -2.1rem;
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin: 0;
		color: #737c87;
		font-size: 0.72rem;
	}

	.scene-note span {
		width: 0.42rem;
		height: 0.42rem;
		border-radius: 50%;
		background: var(--accent);
		box-shadow: 0 0 0 0.24rem rgba(223, 208, 184, 0.08);
	}



	.content-section {
		padding: clamp(6rem, 10vw, 9.5rem) 0;
	}

	.section-heading {
		margin-bottom: clamp(3.4rem, 7vw, 6rem);
	}

	.split-heading {
		display: grid;
		grid-template-columns: minmax(0, 1.2fr) minmax(260px, 0.55fr);
		gap: clamp(2rem, 6vw, 6rem);
		align-items: end;
	}

	.section-heading h2,
	.contact-copy h2 {
		max-width: 800px;
		margin: 0;
		font-size: clamp(2.7rem, 5.6vw, 5.4rem);
		font-weight: 560;
		letter-spacing: -0.055em;
		line-height: 1;
	}

	.section-sidecopy {
		margin: 0 0 0.3rem;
		color: var(--muted);
		font-size: 0.98rem;
		line-height: 1.8;
	}

	.about-grid {
		display: grid;
		grid-template-columns: minmax(300px, 0.75fr) minmax(0, 1.25fr);
		gap: clamp(2rem, 6vw, 6rem);
		align-items: start;
	}

	.profile-card {
		appearance: none;
		width: 100%;
		padding: 0;
		border: 0x solid var(--line);
		border-radius: 1.6rem;
		overflow: hidden;
		background: var(--surface);
		color: inherit;
		cursor: pointer;
		text-align: left;
		transition: transform 180ms ease, border-color 180ms ease;
	}

	.profile-card:hover {
		transform: translateY(-4px);
		border-color: rgba(223, 208, 184, 0.3);
	}

	.profile-image-wrap {
		aspect-ratio: 1 / 1;
		overflow: hidden;
		background: linear-gradient(145deg, #202733, #151a22);
	}

	.profile-image-wrap img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 500ms ease;
	}

	.profile-card:hover img {
		transform: scale(1.025);
	}


	.about-details {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 3rem;
		padding: clamp(1rem, 2vw, 2rem) 0;
	}

	.about-statement .kicker {
		margin: 0 0 1rem;
		color: #6f7884;
		font-size: 0.72rem;
		font-weight: 760;
		letter-spacing: 0.12em;
		text-transform: uppercase;
	}

	.about-statement > p:last-child {
		max-width: 650px;
		margin: 0;
		font-size: clamp(1.45rem, 2.8vw, 2.4rem);
		font-weight: 500;
		letter-spacing: -0.035em;
		line-height: 1.25;
	}

	.interest-list {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid var(--line);
	}

	.interest-list li {
		display: grid;
		grid-template-columns: 3rem 1fr;
		gap: 1rem;
		align-items: center;
		padding: 1rem 0;
		border-bottom: 1px solid var(--line);
		font-size: clamp(1rem, 1.8vw, 1.25rem);
	}

	.interest-list span {
		color: #626b76;
		font-size: 0.68rem;
		font-weight: 760;
	}

	.tech-block,
	.credentials-block,
	.future-block {
		margin-top: clamp(6rem, 10vw, 9rem);
		padding-top: 2rem;
		border-top: 1px solid var(--line);
	}

	.mini-heading {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(240px, 0.45fr);
		gap: 2rem;
		align-items: end;
		margin-bottom: 2rem;
	}

	.mini-heading h3,
	.future-heading h3 {
		margin: 0;
		font-size: clamp(2rem, 4vw, 3.7rem);
		font-weight: 560;
		letter-spacing: -0.045em;
	}

	.mini-heading > p {
		margin: 0;
		color: var(--muted);
		font-size: 0.86rem;
		line-height: 1.7;
	}

	.tech-grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 0.75rem;
	}

	.tech-card {
		position: relative;
		display: flex;
		min-width: 0;
		min-height: 220px;
		flex-direction: column;
		justify-content: space-between;
		align-items: flex-start;
		padding: 1.2rem;
		border: 1px solid var(--line);
		border-radius: 1.2rem;
		background: rgba(255, 255, 255, 0.022);
		color: inherit;
		cursor: pointer;
		text-align: left;
		transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
	}

	.tech-card:hover {
		transform: translateY(-4px);
		border-color: rgba(223, 208, 184, 0.3);
		background: rgba(223, 208, 184, 0.045);
	}

	.tech-icon {
		display: grid;
		width: 3.4rem;
		height: 3.4rem;
		place-items: center;
		border-radius: 0.85rem;
		background: rgba(255, 255, 255, 0.06);
	}

	.tech-icon img {
		width: 2.15rem;
		height: 2.15rem;
		object-fit: contain;
	}

	.tech-card span,
	.credential-copy span,
	.project-topline span,
	.future-list > button > span {
		color: #626b76;
		font-size: 0.66rem;
		font-weight: 760;
		letter-spacing: 0.1em;
	}

	.tech-card h4 {
		margin: 0.3rem 0 0;
		font-size: 1.15rem;
		font-weight: 650;
	}

	.tech-card > i,
	.project-topline i,
	.future-list > button > i {
		position: absolute;
		top: 1.1rem;
		right: 1.1rem;
		color: #68717d;
		font-style: normal;
		font-size: 0.9rem;
	}

	.credential-grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 0.75rem;
	}

	.credential-card {
		overflow: hidden;
		padding: 0;
		border: 1px solid var(--line);
		border-radius: 1.2rem;
		background: rgba(255, 255, 255, 0.022);
		color: inherit;
		cursor: pointer;
		text-align: left;
		transition: transform 180ms ease, border-color 180ms ease;
	}

	.credential-card:hover {
		transform: translateY(-4px);
		border-color: rgba(223, 208, 184, 0.3);
	}

	.credential-thumb {
		aspect-ratio: 4 / 3;
		overflow: hidden;
		background: #191e26;
	}

	.credential-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		filter: saturate(0.75) brightness(0.88);
		transition: transform 260ms ease, filter 260ms ease;
	}

	.credential-card:hover img {
		transform: scale(1.03);
		filter: none;
	}

	.credential-copy {
		padding: 1rem;
	}

	.credential-copy h4 {
		margin: 0.45rem 0 0;
		font-size: 0.9rem;
		font-weight: 650;
		line-height: 1.35;
	}

	.projects-section {
		padding-top: clamp(7rem, 12vw, 11rem);
	}

	.project-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.project-card {
		position: relative;
		display: flex;
		min-height: 360px;
		flex-direction: column;
		justify-content: space-between;
		padding: clamp(1.5rem, 3vw, 2.2rem);
		border: 1px solid var(--line);
		border-radius: 1.5rem;
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0.012));
		color: inherit;
		cursor: pointer;
		text-align: left;
		transition: transform 200ms ease, border-color 200ms ease, background 200ms ease;
	}

	.project-card:hover {
		transform: translateY(-5px);
		border-color: rgba(223, 208, 184, 0.3);
		background: linear-gradient(145deg, rgba(223, 208, 184, 0.065), rgba(255, 255, 255, 0.015));
	}

	.project-topline {
		position: relative;
		display: flex;
		justify-content: space-between;
	}

	.project-topline i {
		top: 0;
		right: 0;
	}

	.project-card-copy {
		margin-top: auto;
		padding: 4rem 0 2rem;
	}

	.project-card h3 {
		margin: 0 0 1rem;
		font-size: clamp(1.8rem, 3vw, 3rem);
		font-weight: 580;
		letter-spacing: -0.045em;
		line-height: 1.05;
	}

	.project-preview {
		width: 100%;
		max-height: 245px;
		aspect-ratio: 16 / 9;
		object-fit: cover;
		border-radius: 0.9rem;
		margin-bottom: 1.5rem;
	}

	.project-timeframe {
		display: block;
		margin: 0.55rem 0 1rem;
		color: var(--muted);
		font-size: 0.8rem;
		letter-spacing: 0.02em;
	}

	.project-detail-section {
		margin: 1.75rem 0;
	}

	.project-detail-section h3 {
		margin: 0 0 0.9rem;
		font-size: 0.95rem;
		font-weight: 650;
	}

	.project-contributions {
		margin: 0;
		padding-left: 1.25rem;
		color: var(--muted);
		line-height: 1.75;
	}

	.project-contributions li + li {
		margin-top: 0.55rem;
	}

	.project-gallery {
		display: grid;
		gap: 1rem;
		margin-block: 1.5rem 2rem;
	}

	.project-gallery img {
		width: 100%;
		border-radius: 0.9rem;
		height: auto;
	}

	.project-external-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		margin-bottom: 1.5rem;
	}

	.project-external-links a { color: var(--accent); text-decoration: underline; }

	.project-card-copy p {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 3;
		margin: 0;
		color: var(--muted);
		font-size: 0.9rem;
		line-height: 1.7;
	}

	.tag-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.tag-row span,
	.future-tags em {
		padding: 0.42rem 0.65rem;
		border: 1px solid rgba(223, 208, 184, 0.14);
		border-radius: 999px;
		background: rgba(223, 208, 184, 0.055);
		color: #c8bdab;
		font-size: 0.7rem;
		font-style: normal;
		font-weight: 700;
	}

	.empty-state,
	.future-empty {
		padding: 2rem;
		border: 1px dashed var(--line);
		border-radius: 1rem;
		color: var(--muted);
	}

	.future-heading {
		margin-bottom: 1.5rem;
	}

	.future-list {
		border-top: 1px solid var(--line);
	}

	.future-list button {
		position: relative;
		display: grid;
		width: 100%;
		grid-template-columns: 3.2rem minmax(180px, 1fr) minmax(180px, auto) 2rem;
		gap: 1rem;
		align-items: center;
		padding: 1.15rem 0;
		border: 0;
		border-bottom: 1px solid var(--line);
		background: transparent;
		color: inherit;
		cursor: pointer;
		text-align: left;
		transition: padding 180ms ease, background 180ms ease;
	}

	.future-list button:hover {
		padding-left: 0.75rem;
		padding-right: 0.75rem;
		background: rgba(255, 255, 255, 0.02);
	}

	.future-list strong {
		font-size: 1rem;
		font-weight: 650;
	}

	.future-tags {
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-end;
		gap: 0.35rem;
	}

	.future-list > button > i {
		position: static;
		justify-self: end;
	}

	.contact-section {
		padding: clamp(5rem, 10vw, 9rem) 0 clamp(7rem, 12vw, 11rem);
	}

	.contact-panel {
		display: grid;
		grid-template-columns: minmax(0, 1.25fr) minmax(300px, 0.55fr);
		gap: clamp(3rem, 8vw, 8rem);
		padding: clamp(2rem, 5vw, 4.5rem);
		border: 1px solid var(--line);
		border-radius: 2rem;
		background: linear-gradient(145deg, rgba(223, 208, 184, 0.07), rgba(255, 255, 255, 0.018));
	}

	.contact-copy h2 {
		font-size: clamp(2.8rem, 5.5vw, 5.2rem);
	}

	.contact-copy > p:not(.eyebrow) {
		max-width: 600px;
		margin: 1.5rem 0 0;
		color: var(--muted);
		line-height: 1.75;
	}

	.contact-details {
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		gap: 1.3rem;
	}

	.contact-details > div:not(.social-row) {
		display: grid;
		gap: 0.35rem;
	}

	.contact-details a {
		color: var(--text);
		text-decoration: none;
		font-size: 0.92rem;
	}

	.social-row {
		display: flex;
		gap: 0.55rem;
		margin-top: 0.75rem;
	}

	.social-row a {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.65rem 0.8rem;
		border: 1px solid var(--line);
		border-radius: 0.7rem;
		background: rgba(255, 255, 255, 0.025);
		transition: border-color 180ms ease, background 180ms ease;
	}

	.social-row a:hover {
		border-color: rgba(223, 208, 184, 0.3);
		background: rgba(223, 208, 184, 0.06);
	}

	.social-row img {
		width: 1.1rem;
		height: 1.1rem;
		object-fit: contain;
	}

	.social-row span {
		color: var(--text);
		font-size: 0.74rem;
		letter-spacing: 0;
		text-transform: none;
	}

	.modal-backdrop {
		position: fixed;
		inset: 0;
		z-index: 100;
		display: grid;
		place-items: center;
		padding: 1rem;
		background: rgba(5, 7, 10, 0.84);
		backdrop-filter: blur(16px);
	}

	.detail-modal {
		position: relative;
		width: min(760px, 100%);
		max-height: min(84vh, 760px);
		overflow: auto;
		padding: clamp(1.6rem, 4vw, 3rem);
		border: 1px solid rgba(255, 255, 255, 0.12);
		border-radius: 1.6rem;
		background: #141922;
		box-shadow: 0 30px 100px rgba(0, 0, 0, 0.55);
	}

	.compact-modal {
		width: min(560px, 100%);
	}

	.modal-close {
		position: absolute;
		top: 1rem;
		right: 1rem;
		display: grid;
		width: 2.5rem;
		height: 2.5rem;
		place-items: center;
		border: 1px solid var(--line);
		border-radius: 0.7rem;
		background: rgba(255, 255, 255, 0.04);
		color: var(--text);
		cursor: pointer;
	}

	.modal-icon {
		display: grid;
		width: 4.5rem;
		height: 4.5rem;
		place-items: center;
		margin-bottom: 2rem;
		border-radius: 1rem;
		background: rgba(255, 255, 255, 0.06);
	}

	.modal-icon img {
		width: 2.8rem;
		height: 2.8rem;
		object-fit: contain;
	}

	.detail-modal h2 {
		margin: 0;
		padding-right: 3rem;
		font-size: clamp(2.2rem, 5vw, 4.2rem);
		font-weight: 580;
		letter-spacing: -0.05em;
		line-height: 1;
	}

	.detail-modal > p:not(.eyebrow) {
		margin: 1.5rem 0 0;
		color: #c1c7cf;
		font-size: 1rem;
		line-height: 1.8;
	}

	.modal-index {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin: 0 3.5rem 2.5rem 0;
		padding-bottom: 1rem;
		border-bottom: 1px solid var(--line);
	}

	.modal-index strong {
		color: #7d8692;
		font-size: 0.72rem;
		font-weight: 650;
	}

	.modal-tags {
		margin-top: 1.4rem;
	}

	.project-description {
		white-space: pre-line;
	}

	.modal-nav {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 3rem;
		padding-top: 1.2rem;
		border-top: 1px solid var(--line);
	}

	.modal-nav button,
	.gallery-nav {
		border: 1px solid var(--line);
		border-radius: 0.75rem;
		background: rgba(255, 255, 255, 0.04);
		color: var(--text);
		cursor: pointer;
		font: inherit;
		font-size: 0.8rem;
		font-weight: 700;
	}

	.modal-nav button {
		padding: 0.75rem 0.9rem;
	}

	.modal-nav button:disabled {
		opacity: 0.28;
		cursor: default;
	}

	.gallery-modal {
		position: relative;
		display: grid;
		width: min(1080px, 100%);
		grid-template-columns: auto minmax(0, 1fr) auto;
		gap: 1rem;
		align-items: center;
	}

	.gallery-stage {
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: 1.4rem;
		background: #11151b;
	}

	.gallery-stage img {
		display: block;
		width: 100%;
		max-height: 72vh;
		object-fit: contain;
		background: #0c0f13;
	}

	.gallery-stage > div {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		padding: 1rem 1.2rem;
	}

	.gallery-stage strong {
		font-size: 0.9rem;
	}

	.gallery-stage span {
		color: var(--muted);
		font-size: 0.72rem;
	}

	.gallery-backdrop .modal-close {
		z-index: 2;
		top: -3rem;
		right: 0;
	}

	.gallery-nav {
		width: 3rem;
		height: 3rem;
		font-size: 1rem;
	}

	@media (max-width: 980px) {
		.hero-grid,
		.about-grid,
		.contact-panel {
			grid-template-columns: 1fr;
		}

		.hero {
			padding-top: 7.5rem;
		}

		.hero-copy {
			max-width: 720px;
		}

		.scene-wrap {
			height: min(62vh, 580px);
			min-height: 420px;
		}

		.split-heading,
		.mini-heading {
			grid-template-columns: 1fr;
			align-items: start;
		}

		.section-sidecopy,
		.mini-heading > p {
			max-width: 650px;
		}

		.profile-card {
			max-width: 520px;
		}

		.tech-grid,
		.credential-grid {
			grid-template-columns: repeat(3, 1fr);
		}

		.contact-details {
			padding-top: 1rem;
			border-top: 1px solid var(--line);
		}
	}

	@media (max-width: 700px) {
		.hero {
			padding: 7rem 0 5rem;
		}

		h1 {
			font-size: clamp(3.65rem, 20vw, 6rem);
		}

		h1 strong {
			margin-left: 0;
		}

		.hero-meta {
			align-items: flex-start;
			flex-direction: column;
			gap: 0.5rem;
		}

		.scene-wrap {
			height: 54vh;
			min-height: 360px;
		}

		.content-section {
			padding: 5.5rem 0;
		}

		.section-heading h2,
		.contact-copy h2 {
			font-size: clamp(2.5rem, 12vw, 4.3rem);
		}

		.tech-grid,
		.credential-grid,
		.project-grid {
			grid-template-columns: 1fr;
		}

		.tech-card {
			min-height: 150px;
		}

		.credential-card {
			display: grid;
			grid-template-columns: 120px 1fr;
		}

		.credential-thumb {
			aspect-ratio: auto;
			height: 100%;
			min-height: 105px;
		}

		.project-card {
			min-height: 310px;
		}

		.future-list button {
			grid-template-columns: 2.2rem 1fr 1.3rem;
		}

		.future-tags {
			display: none;
		}

		.contact-panel {
			padding: 1.5rem;
			border-radius: 1.4rem;
		}

		.contact-actions {
			align-items: stretch;
			flex-direction: column;
		}

		.gallery-modal {
			grid-template-columns: 1fr;
		}

		.gallery-nav {
			position: absolute;
			z-index: 2;
			top: 50%;
			transform: translateY(-50%);
			background: rgba(13, 16, 21, 0.82);
		}

		.gallery-nav.previous {
			left: 0.5rem;
		}

		.gallery-nav.next {
			right: 0.5rem;
		}

		.gallery-backdrop .modal-close {
			top: 0.6rem;
			right: 0.6rem;
		}
	}

	@media (max-width: 440px) {
		.section-shell {
			width: min(100% - 1.15rem, 1180px);
		}

		.primary-action,
		.secondary-action {
			width: 100%;
		}

		.profile-caption,
		.gallery-stage > div {
			align-items: flex-start;
			flex-direction: column;
		}

		.social-row {
			flex-direction: column;
		}
	}
</style>
