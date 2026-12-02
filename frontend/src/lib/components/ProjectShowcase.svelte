<script lang="ts">
  import {
    getProjectImages,
    projectTags,
    type ProjectMediaCompatible
  } from '$lib/data/project-media';

  export let project: ProjectMediaCompatible;
  export let index: number;
  export let total: number;
  export let onClose: () => void;
  export let onPrevious: () => void;
  export let onNext: () => void;

  let activeImageIndex = 0;
  let previousProject: ProjectMediaCompatible | undefined;

  // Reset the screenshot selection when previous/next switches the project.
  $: if (project !== previousProject) {
    previousProject = project;
    activeImageIndex = 0;
  }

  $: images = getProjectImages(project);
  $: activeImage = images[activeImageIndex] ?? images[0] ?? null;
  $: tags = projectTags(project);

  function goImage(direction: -1 | 1) {
    if (!images.length) return;
    activeImageIndex = (activeImageIndex + direction + images.length) % images.length;
  }
</script>

<div class="ps-overlay">
  <button class="ps-backdrop" type="button" aria-label="Close project details" on:click={onClose}></button>
  <section class="ps-dialog" role="dialog" aria-modal="true" aria-label={`Project details: ${project.name}`}>
    <header class="ps-header">
      <div class="ps-header-left"><span>SELECTED WORK</span><span class="ps-separator">/</span>
        <span>{String(index + 1).padStart(2, '0')} OF {String(total).padStart(2, '0')}</span></div>
      <button type="button" class="ps-close" on:click={onClose} aria-label="Close project details">✕</button>
    </header>

    <div class="ps-columns">
      <div class="ps-info">
        <div class="ps-info-main">
          {#if project.timeframe}<div class="ps-eyebrow">{project.timeframe}</div>{/if}
          <h2>{project.name}</h2>
          {#if tags.length}
            <div class="ps-chip-row">
              {#each tags as tag}<span>{tag}</span>{/each}
            </div>
          {/if}
          {#if project.project_description}
            <div class="ps-section">
              <h3>Project overview</h3>
              <p>{project.project_description}</p>
            </div>
          {/if}
          {#if project.techStack?.length}
            <div class="ps-section">
              <h3>Technology stack</h3>
              <div class="ps-chip-row">{#each project.techStack as tech}<span>{tech}</span>{/each}</div>
            </div>
          {/if}
          {#if project.contributions?.length}
            <div class="ps-section">
              <h3>My Role &amp; Contributions</h3>
              <ul>
                {#each project.contributions as contribution}
                  <li>{contribution}</li>
                {/each}
              </ul>
            </div>
          {/if}
          {#if project.github || project.demo}
            <div class="ps-section ps-links">
              {#if project.github}<a href={project.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>{/if}
              {#if project.demo}<a href={project.demo} target="_blank" rel="noopener noreferrer">Live demo ↗</a>{/if}
            </div>
          {/if}
        </div>
        <nav class="ps-project-navigation" aria-label="Navigate projects">
          <button type="button" on:click={onPrevious} disabled={index <= 0}>← Previous</button>
          <button type="button" on:click={onNext} disabled={index >= total - 1}>Next →</button>
        </nav>
      </div>

      <div class="ps-gallery">
        <div class="ps-gallery-label"><span>PROJECT GALLERY</span>
          <span>{images.length ? String(activeImageIndex + 1).padStart(2, '0') : '00'} / {String(images.length).padStart(2, '0')}</span></div>
        <div class="ps-image-stage">
          {#if activeImage}
            {#key activeImage.src}
              <img src={activeImage.src} alt={activeImage.alt} decoding="async" />
            {/key}
          {:else}
            <div class="ps-no-media"><span aria-hidden="true">▧</span>
              <strong>Gallery coming soon</strong>
              <p>Project screenshots will appear here.</p></div>
          {/if}
        </div>
        {#if activeImage}
          <div class="ps-gallery-caption">
            <p>{activeImage.caption}</p>
            <a href={activeImage.src} target="_blank" rel="noopener noreferrer">View full size ↗</a>
          </div>
        {/if}
        {#if images.length > 1}
          <div class="ps-gallery-controls">
            <button type="button" aria-label="Previous screenshot" on:click={() => goImage(-1)}>←</button>
            <div class="ps-thumbnails">
              {#each images as image, imageIndex}
                <button type="button" class:active={imageIndex === activeImageIndex}
                  aria-label={`View screenshot ${imageIndex + 1}: ${image.caption}`}
                  aria-pressed={imageIndex === activeImageIndex}
                  on:click={() => (activeImageIndex = imageIndex)}>
                  <img src={image.src} alt="" loading="lazy" />
                </button>
              {/each}
            </div>
            <button type="button" aria-label="Next screenshot" on:click={() => goImage(1)}>→</button>
          </div>
        {/if}
      </div>
    </div>
  </section>
</div>

<style>
  .ps-overlay { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center;
    padding: clamp(.5rem, 2vw, 1.25rem); }
  .ps-backdrop { position: absolute; inset: 0; border: 0; padding: 0; width: 100%; height: 100%;
    background: rgba(5, 7, 10, .89); backdrop-filter: blur(12px); cursor: default; }
  .ps-dialog { position: relative; display: flex; flex-direction: column; width: min(1280px, 100%);
    max-height: min(90dvh, 920px); min-height: min(680px, 85dvh); overflow: hidden;
    border: 1px solid rgba(245,236,220,.14); border-radius: 1.4rem; color: #f2eee8;
    background: #151a21; box-shadow: 0 28px 100px rgba(0,0,0,.6); }
  .ps-header { min-height: 64px; padding: .75rem clamp(1.2rem, 2.5vw, 2.2rem);
    border-bottom: 1px solid rgba(255,255,255,.08); display: flex; justify-content: space-between; align-items: center; }
  .ps-header-left { display: flex; gap: .65rem; align-items: center; color: #a8aeba;
    font-size: .7rem; font-weight: 700; letter-spacing: .17em; }
  .ps-separator { opacity: .5; }
  .ps-close { width: 40px; height: 40px; border: 1px solid rgba(255,255,255,.12);
    border-radius: .75rem; background: rgba(255,255,255,.035); color: #edece8;
    cursor: pointer; font-size: 1rem; }
  .ps-columns { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr);
    flex: 1; min-height: 0; }
  .ps-info { display: flex; flex-direction: column; min-height: 0; border-right: 1px solid rgba(255,255,255,.08); }
  .ps-info-main { min-height: 0; overflow-y: auto; padding: clamp(1.2rem, 3vw, 2.8rem);
    scrollbar-width: thin; scrollbar-color: #515966 transparent; flex: 1; }
  .ps-eyebrow { font-size: .72rem; font-weight: 700; letter-spacing: .15em; color: #b4a994;
    text-transform: uppercase; margin-bottom: 1.2rem; }
  .ps-info h2 { margin: 0; font-size: clamp(2rem, 4.2vw, 4rem); line-height: 1.04; font-weight: 600;
    overflow-wrap: anywhere; letter-spacing: -.05em; }
  .ps-chip-row { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1.3rem; }
  .ps-chip-row span { padding: .42rem .7rem; border: 1px solid rgba(233,224,209,.15);
    border-radius: 999px; color: #c9beac; font-size: .74rem; font-weight: 650;
    background: rgba(233,224,209,.05); }
  .ps-section { margin-top: 2rem; }
  .ps-section h3 { margin: 0 0 .8rem; color: #ece8df; font-size: .88rem; font-weight: 700; }
  .ps-section p, .ps-section li { color: #abb4c0; font-size: .94rem; line-height: 1.75; overflow-wrap: anywhere; }
  .ps-section p { margin: 0; white-space: pre-line; }
  .ps-section ul { margin: 0; padding-left: 1.25rem; display: grid; gap: .65rem; }
  .ps-section li::marker { color: #bdaf96; }
  .ps-links { display: flex; gap: 1rem; }
  .ps-links a { color: #e3d2b4; font-size: .9rem; text-decoration: underline; text-underline-offset: 3px; }
  .ps-project-navigation { display: flex; justify-content: space-between; padding: 1rem clamp(1.2rem, 3vw, 2.8rem);
    gap: 1rem; border-top: 1px solid rgba(255,255,255,.08); }
  .ps-project-navigation button, .ps-gallery-controls > button { padding: .65rem .9rem;
    border: 1px solid rgba(255,255,255,.12); border-radius: .7rem; background: rgba(255,255,255,.035);
    color: #edece8; font: inherit; font-size: .8rem; cursor: pointer; }
  .ps-project-navigation button:disabled { opacity: .32; cursor: not-allowed; }
  .ps-gallery { min-width: 0; min-height: 0; display: flex; flex-direction: column; padding: clamp(1rem, 2.5vw, 2rem);
    background: radial-gradient(ellipse at 50% 30%, #242b35 0%, #151a21 74%); }
  .ps-gallery-label { display: flex; justify-content: space-between; color: #a4acb8;
    letter-spacing: .15em; font-size: .68rem; font-weight: 700; margin-bottom: 1rem; }
  .ps-image-stage { min-height: 180px; flex: 1; display: grid; place-items: center; overflow: hidden;
    border: 1px solid rgba(255,255,255,.08); border-radius: 1rem;
    background: #10151c; }
  .ps-image-stage img { width: 100%; height: 100%; max-height: 54dvh; object-fit: contain; display: block; padding: .8rem; }
  .ps-no-media { display: flex; flex-direction: column; text-align: center; align-items: center;
    gap: .65rem; color: #a1aab5; padding: 2rem; }
  .ps-no-media > span { font-size: 2.5rem; opacity: .5; }
  .ps-no-media strong { color: #d0d7df; font-size: .95rem; }
  .ps-no-media p { font-size: .8rem; margin: 0; }
  .ps-gallery-caption { display: flex; justify-content: space-between; align-items: center;
    gap: 1rem; margin-top: .75rem; }
  .ps-gallery-caption p { margin: 0; color: #bbc2cb; font-size: .78rem; }
  .ps-gallery-caption a { color: #bfae94; font-size: .76rem; text-decoration: none; white-space: nowrap; }
  .ps-gallery-controls { display: flex; gap: .5rem; align-items: center; margin-top: 1rem; min-width: 0; }
  .ps-thumbnails { display: flex; overflow-x: auto; min-width: 0; flex: 1; gap: .55rem; padding: .2rem;
    scrollbar-width: thin; }
  .ps-thumbnails button { flex: 0 0 88px; width: 88px; height: 58px; border-radius: .6rem;
    overflow: hidden; border: 2px solid transparent; background: #11161d; padding: 0; cursor: pointer; }
  .ps-thumbnails button.active { border-color: #c6b69a; }
  .ps-thumbnails img { width: 100%; height: 100%; object-fit: contain; display: block; }
  button:focus-visible, a:focus-visible { outline: 2px solid #e3d2b4; outline-offset: 2px; }
  @media (max-width: 760px) {
    .ps-overlay { padding: .4rem; }
    .ps-dialog { max-height: calc(100dvh - .8rem); min-height: 0; height: calc(100dvh - .8rem);
      border-radius: 1rem; overflow-y: auto; }
    .ps-columns { display: flex; flex-direction: column; min-height: auto; }
    .ps-info { display: contents; }
    .ps-info-main { overflow: visible; padding: 1.4rem; flex: none; }
    .ps-info h2 { font-size: clamp(1.8rem, 8vw, 2.8rem); }
    .ps-gallery { order: 2; padding: 1rem; min-height: 320px; }
    .ps-image-stage { min-height: 230px; }
    .ps-image-stage img { max-height: 350px; }
    .ps-project-navigation { order: 3; }
    .ps-gallery-label { margin-bottom: .75rem; }
  }
  @media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto; } }
</style>
