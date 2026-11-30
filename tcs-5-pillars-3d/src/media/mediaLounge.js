import { sfx } from '../audio/sfx.js';
import { mountCanvasVideoPlayer } from './videoPlayer.js';
import { mountInfographicSlideshow } from './slideshow.js';

export function openMediaLoungeModal(meta, roleDisplay, openModalFn, closeModalFn, onLearned) {
  let activeTab = 'video';
  let cleanupVideo = null;

  function renderLounge() {
    if (cleanupVideo) { cleanupVideo(); cleanupVideo = null; }
    openModalFn(`Media Lounge — Pillar ${meta.id}: ${meta.name}`, `
      <div class="media-tabs">
        <button id="tabVid" class="btn btn-sm ${activeTab === 'video' ? 'btn-primary' : ''}">🎬 Animated Video</button>
        <button id="tabSlides" class="btn btn-sm ${activeTab === 'slides' ? 'btn-primary' : ''}">📊 Interactive Slideshow</button>
      </div>
      <div id="mediaStage"></div>
    `);

    document.getElementById('tabVid').onclick = () => { sfx.click(); activeTab = 'video'; renderLounge(); };
    document.getElementById('tabSlides').onclick = () => { sfx.click(); activeTab = 'slides'; renderLounge(); };

    const stage = document.getElementById('mediaStage');
    if (activeTab === 'video') {
      cleanupVideo = mountCanvasVideoPlayer(stage, meta, () => {
        activeTab = 'slides';
        renderLounge();
      }, roleDisplay);
    } else {
      mountInfographicSlideshow(stage, meta, roleDisplay, () => {
        closeModalFn();
        onLearned();
      });
    }
  }

  renderLounge();
}
