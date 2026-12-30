const AD_SELECTORS = [
  "ytd-ad-slot-renderer",
  "ytd-banner-promo-renderer",
  "ytd-in-feed-ad-layout-renderer",
  "ytd-display-ad-renderer",
  "#masthead-ad",
  "#player-ads",
  ".ytp-ad-module",
  ".ytp-ad-overlay-container"
];

function cleanYouTubeAds() {
  if (!location.hostname.includes("youtube")) return;

  for (const selector of AD_SELECTORS) {
    document.querySelectorAll(selector).forEach((el) => el.remove());
  }

  const skipButton = document.querySelector(
    ".ytp-skip-ad-button, .ytp-ad-skip-button-modern, .ytp-ad-skip-button"
  );
  if (skipButton) skipButton.click();

  const adShowing = document.querySelector(".ad-showing");
  const video = document.querySelector("video");
  if (adShowing && video && Number.isFinite(video.duration)) {
    video.muted = true;
    video.currentTime = video.duration;
  }
}

const observer = new MutationObserver(cleanYouTubeAds);
observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

cleanYouTubeAds();
