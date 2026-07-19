const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cards = [...document.querySelectorAll(".link-card")];
const glow = document.querySelector(".cursor-glow");
const toast = document.querySelector(".toast");

document.querySelector("[data-year]").textContent = new Date().getFullYear();

if (window.gsap && !reduceMotion) {
  const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

  intro
    .from(".topbar", { y: -24, opacity: 0, duration: 0.75 })
    .from(".profile-picture-wrap", { scale: 0.65, opacity: 0, rotation: -12, duration: 0.9 }, "-=0.35")
    .from(".profile .eyebrow, .profile h1, .profile .handle, .profile .bio", {
      y: 18,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
    }, "-=0.55")
    .from(".metrics", { y: 15, opacity: 0, duration: 0.6 }, "-=0.35")
    .from(cards, { y: 34, opacity: 0, duration: 0.72, stagger: 0.09 }, "-=0.35")
    .from(".statement", { y: 18, opacity: 0, duration: 0.6 }, "-=0.2")
    .from("footer", { opacity: 0, duration: 0.5 }, "-=0.25");

  gsap.to(".orbit-one", { rotation: 360, duration: 16, repeat: -1, ease: "none" });
  gsap.to(".orbit-two", { rotation: -360, duration: 20, repeat: -1, ease: "none" });
  gsap.to(".status-dot", { scale: 1.22, repeat: -1, yoyo: true, duration: 1.1, ease: "sine.inOut" });

  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (event) => {
      gsap.to(glow, { x: event.clientX, y: event.clientY, opacity: 1, duration: 0.7, ease: "power2.out" });
    });

    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        gsap.to(card, { x: x * 0.018, y: y * 0.055, duration: 0.35, ease: "power2.out" });
      });
      card.addEventListener("pointerleave", () => {
        gsap.to(card, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, .45)" });
      });
    });
  }
}

document.querySelector("[data-share]").addEventListener("click", async () => {
  const shareData = {
    title: "Grupo Vorp",
    text: "Conheça o ecossistema Grupo Vorp.",
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    await navigator.clipboard.writeText(window.location.href);
    showToast("Link copiado!");
  } catch (error) {
    if (error.name !== "AbortError") showToast("Não foi possível compartilhar");
  }
});

function showToast(message) {
  toast.textContent = message;
  if (window.gsap && !reduceMotion) {
    gsap.killTweensOf(toast);
    gsap.timeline()
      .to(toast, { y: 0, opacity: 1, duration: 0.3, ease: "power2.out" })
      .to(toast, { y: 15, opacity: 0, duration: 0.25, delay: 1.6, ease: "power2.in" });
  } else {
    toast.style.opacity = "1";
    setTimeout(() => { toast.style.opacity = "0"; }, 1800);
  }
}
