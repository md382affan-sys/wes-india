"use client";

import { useEffect } from "react";

export default function MediaEnhancer() {
  useEffect(() => {
    const roots = document.querySelectorAll(".originalContent");
    const cleanups = [];

    roots.forEach((root) => {
      root.querySelectorAll("a[data-elementor-lightbox-video]").forEach((link) => {
        const videoUrl = link.getAttribute("data-elementor-lightbox-video");
        if (!videoUrl) return;
        if (link.dataset.wesEnhanced === "true") return;
        link.dataset.wesEnhanced = "true";

        link.setAttribute("role", "button");
        link.setAttribute("tabindex", "0");
        link.setAttribute("aria-label", "Play video");

        if (!link.querySelector(".wesVideoPlay")) {
          const play = document.createElement("span");
          play.className = "wesVideoPlay";
          play.setAttribute("aria-hidden", "true");
          play.textContent = "▶";
          link.append(play);
        }

        const openVideo = (event) => {
          event.preventDefault();

          const modal = document.createElement("div");
          modal.className = "wesVideoModal";
          modal.setAttribute("role", "dialog");
          modal.setAttribute("aria-modal", "true");
          modal.setAttribute("aria-label", "Video player");

          const close = document.createElement("button");
          close.className = "wesVideoModalClose";
          close.type = "button";
          close.textContent = "Close";

          const frame = document.createElement("iframe");
          frame.src = videoUrl;
          frame.title = "WES video";
          frame.allow =
            "autoplay; fullscreen; picture-in-picture";
          frame.allowFullscreen = true;

          modal.append(close, frame);
          document.body.append(modal);
          close.focus();

          const closeModal = () => modal.remove();
          close.addEventListener("click", closeModal);
          modal.addEventListener("click", (clickEvent) => {
            if (clickEvent.target === modal) closeModal();
          });

          const handleEscape = (keyEvent) => {
            if (keyEvent.key === "Escape") closeModal();
          };
          document.addEventListener("keydown", handleEscape);
          cleanups.push(() => document.removeEventListener("keydown", handleEscape));
        };

        link.addEventListener("click", openVideo);
        link.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") openVideo(event);
        });
      });

      root.querySelectorAll(".faq-question").forEach((question) => {
        if (question.dataset.wesEnhanced === "true") return;
        question.dataset.wesEnhanced = "true";
        const item = question.closest(".faq-item");
        question.setAttribute("aria-expanded", item?.classList.contains("active") ? "true" : "false");

        const toggle = () => {
          if (!item) return;
          const active = item.classList.toggle("active");
          question.setAttribute("aria-expanded", active ? "true" : "false");
        };

        question.addEventListener("click", toggle);
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
