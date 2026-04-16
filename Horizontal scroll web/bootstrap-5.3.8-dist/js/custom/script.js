document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("scrollSection");
  const track = document.getElementById("track");

  const updatePosition = () => {
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top;
    const sectionHeight = rect.height;
    const viewportHeight = window.innerHeight;

    const scrollDist = sectionHeight - viewportHeight;
    const scrolled = -sectionTop;

    let progress = scrolled / scrollDist;
    progress = Math.max(0, Math.min(1, progress));

    const trackWidth = track.scrollWidth;
    const maxTrans = trackWidth - window.innerWidth + window.innerWidth * 0.1;

    const translateX = -(progress * maxTrans);

    track.style.transform = `translate3d(${translateX}px, 0, 0)`;
  };

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updatePosition();
        ticking = false;
      });
      ticking = true;
    }
  });

  window.addEventListener("resize", updatePosition);
  updatePosition();
});
