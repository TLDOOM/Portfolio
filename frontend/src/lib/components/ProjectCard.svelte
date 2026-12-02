<script lang="ts">
  import {
    getProjectCover,
    projectTags,
    type ProjectMediaCompatible
  } from '$lib/data/project-media';

  export let project: ProjectMediaCompatible;
  export let index: number;
  export let onOpen: () => void;

  $: cover = getProjectCover(project);
  $: tags = projectTags(project);
</script>

<button class="ps-card" type="button" on:click={onOpen} aria-label={`View details for ${project.name}`}>
  <div class="ps-card-head">
    <span>{String(index + 1).padStart(2, '0')}</span>
    <span class="ps-arrow" aria-hidden="true">↗</span>
  </div>

  <div class="ps-card-media">
    {#if cover}
      <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
    {:else}
      <div class="ps-media-fallback" aria-hidden="true">
        <span>PROJECT PREVIEW</span>
        <div class="ps-placeholder-lines"><i></i><i></i><i></i></div>
        <small>Gallery coming soon</small>
      </div>
    {/if}
  </div>

  <div class="ps-card-content">
    <h3>{project.name}</h3>
    {#if project.project_description}
      <p>{project.project_description}</p>
    {/if}
    <div class="ps-card-tags">
      {#each (project.techStack?.length ? project.techStack : tags).slice(0, 4) as tag}
        <span>{tag}</span>
      {/each}
    </div>
  </div>
</button>

<style>
  .ps-card { display: flex; flex-direction: column; gap: 0; width: 100%; min-width: 0;
    padding: clamp(1rem, 2.2vw, 1.6rem); text-align: left; color: #f1eee8;
    border: 1px solid rgba(236, 232, 223, .13); border-radius: 1.5rem;
    background: linear-gradient(155deg, #171c23, #10151b); cursor: pointer;
    transition: transform 260ms ease, border-color 260ms ease, box-shadow 260ms ease;
  }
  .ps-card:hover { transform: translateY(-4px); border-color: rgba(238, 220, 184, .3);
    box-shadow: 0 20px 45px rgba(0,0,0,.26); }
  .ps-card:focus-visible { outline: 2px solid #e4d1b5; outline-offset: 4px; }
  .ps-card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.2rem;
    color: #9ba2aa; font-size: .72rem; font-weight: 700; letter-spacing: .17em; }
  .ps-arrow { font-size: 1.25rem; letter-spacing: 0; transition: transform 260ms ease; }
  .ps-card:hover .ps-arrow { transform: translate(3px, -3px); }
  .ps-card-media { aspect-ratio: 16 / 9; width: 100%; display: grid; place-items: center;
    overflow: hidden; border: 1px solid rgba(255,255,255,.07); border-radius: 1rem;
    background: radial-gradient(circle at 50% 8%, #29303a, #11161d 72%); }
  .ps-card-media img { width: 100%; height: 100%; object-fit: contain; display: block; padding: .6rem;
    transition: transform 420ms ease; }
  .ps-card:hover .ps-card-media img { transform: scale(1.025); }
  .ps-media-fallback { display: flex; flex-direction: column; justify-content: center; align-items: center;
    gap: .7rem; width: 75%; color: #83909d; font-size: .7rem; letter-spacing: .14em; }
  .ps-placeholder-lines { width: 100%; display: grid; gap: .5rem; opacity: .26; }
  .ps-placeholder-lines i { height: .48rem; width: 100%; background: #8c969e; border-radius: 1rem; }
  .ps-placeholder-lines i:nth-child(2) { width: 75%; }
  .ps-placeholder-lines i:nth-child(3) { width: 44%; }
  .ps-media-fallback small { font-size: .65rem; letter-spacing: .02em; }
  .ps-card-content { padding: 1.4rem .15rem .2rem; }
  .ps-card h3 { margin: 0; font-size: clamp(1.5rem, 2.5vw, 2.45rem); line-height: 1.1;
    letter-spacing: -.045em; font-weight: 600; overflow-wrap: anywhere; }
  .ps-card p { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    margin: .8rem 0 1.25rem; color: #aeb5be; line-height: 1.65; font-size: .9rem; }
  .ps-card-tags { display: flex; flex-wrap: wrap; gap: .4rem; margin-top: 1rem; }
  .ps-card-tags span { border: 1px solid rgba(230,220,202,.13); border-radius: 999px; padding: .35rem .6rem;
    color: #c8bdab; background: rgba(242,229,202,.04); font-size: .68rem; font-weight: 650; }
  @media (prefers-reduced-motion: reduce) {
    .ps-card, .ps-card-media img, .ps-arrow { transition: none; }
    .ps-card:hover, .ps-card:hover .ps-card-media img, .ps-card:hover .ps-arrow { transform: none; }
  }
</style>
