/* Student photos: filters and a progressively enhanced, keyboard-accessible lightbox. */
(() => {
  "use strict";

  function initializeShowcases() {
    document.querySelectorAll("[data-gallery-showcase]").forEach(showcase => {
      const track = showcase.querySelector("[data-gallery-strip]");
      if (!track || track.children.length < 2) return;
      const previous = showcase.querySelector("[data-gallery-strip-prev]");
      const next = showcase.querySelector("[data-gallery-strip-next]");
      const pause = showcase.querySelector("[data-gallery-strip-pause]");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      let paused = reduced.matches || !pause;
      let hovered = false;
      let visible = false;
      let lastInteraction = 0;
      const sync = () => {
        if (!pause) return;
        pause.textContent = paused ? "Chạy ảnh" : "Tạm dừng";
        pause.setAttribute("aria-pressed", String(paused));
        pause.setAttribute("aria-label", paused ? "Cho ảnh tự động chuyển" : "Tạm dừng ảnh tự động chuyển");
      };
      const move = direction => {
        const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
        const stride = track.children[1].offsetLeft - track.children[0].offsetLeft;
        if (maximum < 2 || stride <= 0) return;
        const wrap = direction > 0 ? track.scrollLeft >= maximum - 3 : track.scrollLeft <= 3;
        const target = wrap ? (direction > 0 ? 0 : maximum) : track.scrollLeft + direction * stride;
        track.scrollTo({ left: Math.max(0, Math.min(maximum, target)), behavior: reduced.matches || wrap ? "auto" : "smooth" });
      };
      const interacted = () => { lastInteraction = Date.now(); };
      previous?.addEventListener("click", () => { interacted(); move(-1); });
      next?.addEventListener("click", () => { interacted(); move(1); });
      pause?.addEventListener("click", () => { paused = !paused; interacted(); sync(); });
      track.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") hovered = true; });
      track.addEventListener("pointerleave", () => { hovered = false; });
      track.addEventListener("pointerdown", interacted, { passive: true });
      track.addEventListener("wheel", interacted, { passive: true });
      track.addEventListener("touchend", interacted, { passive: true });
      track.addEventListener("keydown", interacted);
      reduced.addEventListener?.("change", () => { if (reduced.matches) { paused = true; sync(); } });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => { visible = entries.some(entry => entry.isIntersecting); }, { threshold: 0.15 }).observe(track);
      } else {
        visible = true;
      }
      showcase.querySelectorAll("[data-gallery-strip-controls]").forEach(controls => { controls.hidden = false; });
      sync();
      window.setInterval(() => {
        if (!paused && !hovered && visible && !document.hidden && !track.contains(document.activeElement) &&
            Date.now() - lastInteraction > 6500) move(1);
      }, 4500);
    });
  }

  function initialize() {
    initializeShowcases();
    const galleries = [...document.querySelectorAll("[data-student-gallery]")];
    if (!galleries.length) return;

    const records = galleries.map(gallery => {
      const filters = [...gallery.querySelectorAll("[data-gallery-filter]")];
      const status = gallery.querySelector("[data-gallery-status]");
      const items = [...gallery.querySelectorAll("a[data-gallery-item]")].map(anchor => {
        const card = anchor.closest("[data-gallery-card]") || anchor;
        const thumbnail = anchor.querySelector("img");
        return {
          anchor,
          card,
          url: anchor.href,
          caption: anchor.dataset.caption || thumbnail?.alt || "Khoảnh khắc học sinh",
          alt: thumbnail?.alt || anchor.dataset.caption || "Ảnh học sinh",
          categories: (card.dataset.category || anchor.dataset.category || "").split(/[\s,]+/).filter(Boolean)
        };
      });
      const record = { gallery, items, visible: items };

      function applyFilter(button) {
        const category = button?.dataset.galleryFilter || "all";
        record.visible = items.filter(item => category === "all" || item.categories.includes(category));
        const visibleItems = new Set(record.visible);
        items.forEach(item => { item.card.hidden = !visibleItems.has(item); });
        filters.forEach(filter => {
          const selected = filter === button || (!button && filter.dataset.galleryFilter === "all");
          filter.setAttribute("aria-pressed", String(selected));
          filter.classList.toggle("is-active", selected);
        });
        if (status) {
          status.textContent = record.visible.length
            ? `Đang hiển thị ${record.visible.length} / ${items.length} ảnh.`
            : "Chưa có ảnh trong nhóm này.";
        }
      }

      filters.forEach(button => button.addEventListener("click", () => applyFilter(button)));
      gallery.querySelectorAll("[data-gallery-filters]").forEach(group => { group.hidden = false; });
      gallery.dataset.galleryReady = "true";
      applyFilter(filters.find(button => button.getAttribute("aria-pressed") === "true") ||
        filters.find(button => button.dataset.galleryFilter === "all"));
      return record;
    });

    // Older browsers retain ordinary full-image links and still get the filters.
    if (typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) return;

    const element = (tag, className, text) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    };
    const control = (className, label, text) => {
      const button = element("button", className, text);
      button.type = "button";
      button.setAttribute("aria-label", label);
      return button;
    };

    const dialog = element("dialog", "galleryLightbox");
    dialog.setAttribute("aria-label", "Xem ảnh album học sinh");
    const header = element("div", "galleryLightboxHeader");
    const title = element("span", "galleryLightboxTitle", "Khoảnh khắc học trò");
    const counter = element("span", "galleryLightboxCounter");
    counter.setAttribute("aria-live", "polite");
    counter.setAttribute("aria-atomic", "true");
    const close = control("galleryLightboxClose", "Đóng ảnh", "×");
    close.autofocus = true;
    header.append(title, counter, close);

    const stage = element("div", "galleryLightboxStage");
    const previous = control("galleryLightboxPrev", "Ảnh trước", "‹");
    const next = control("galleryLightboxNext", "Ảnh tiếp theo", "›");
    const image = element("img", "galleryLightboxImage");
    image.decoding = "async";
    image.draggable = false;
    image.hidden = true;
    stage.append(previous, image, next);

    const footer = element("div", "galleryLightboxFooter");
    const caption = element("p", "galleryLightboxCaption");
    caption.id = "studentGalleryLightboxCaption";
    dialog.setAttribute("aria-describedby", caption.id);
    const original = element("a", "galleryLightboxOpen", "Mở ảnh đầy đủ ↗");
    original.target = "_blank";
    original.rel = "noopener noreferrer";
    const loadStatus = element("p", "galleryLightboxStatus");
    loadStatus.setAttribute("role", "status");
    footer.append(caption, original, loadStatus);
    dialog.append(header, stage, footer);
    document.body.append(dialog);

    let activeRecord = null;
    let activeIndex = 0;
    let opener = null;
    let touch = null;
    let loadSequence = 0;

    function render() {
      const item = activeRecord?.visible[activeIndex];
      if (!item) return;
      const sequence = ++loadSequence;
      const total = activeRecord.visible.length;
      counter.textContent = `${activeIndex + 1} / ${total}`;
      counter.setAttribute("aria-label", `Ảnh ${activeIndex + 1} trên ${total}`);
      caption.textContent = item.caption;
      original.href = item.url;
      previous.disabled = next.disabled = total < 2;
      image.hidden = true;
      image.alt = item.alt;
      stage.setAttribute("aria-busy", "true");
      dialog.classList.add("is-loading");
      loadStatus.textContent = "Đang tải ảnh…";

      // Loading a separate Image avoids stale photos/captions during quick navigation.
      const pending = new Image();
      pending.decoding = "async";
      pending.onload = () => {
        if (sequence !== loadSequence || !dialog.open) return;
        image.src = item.url;
        image.hidden = false;
        stage.setAttribute("aria-busy", "false");
        dialog.classList.remove("is-loading");
        loadStatus.textContent = "";
      };
      pending.onerror = () => {
        if (sequence !== loadSequence || !dialog.open) return;
        stage.setAttribute("aria-busy", "false");
        dialog.classList.remove("is-loading");
        loadStatus.textContent = "Ảnh chưa tải được. Bạn có thể chọn “Mở ảnh đầy đủ” để thử lại.";
      };
      pending.src = item.url;
    }

    function move(direction) {
      const total = activeRecord?.visible.length || 0;
      if (total < 2) return;
      activeIndex = (activeIndex + direction + total) % total;
      render();
    }

    records.forEach(record => record.items.forEach(item => {
      item.anchor.addEventListener("click", event => {
        // Preserve new-tab, save-image and other normal browser link gestures.
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
            event.altKey || event.shiftKey || item.anchor.hasAttribute("download")) return;
        const index = record.visible.indexOf(item);
        if (index < 0) return;
        try {
          if (!dialog.open) dialog.showModal();
        } catch (_) {
          return;
        }
        event.preventDefault();
        activeRecord = record;
        activeIndex = index;
        opener = item.anchor;
        document.body.classList.add("gallery-viewing");
        render();
        close.focus({ preventScroll: true });
      });
    }));

    close.addEventListener("click", () => dialog.close());
    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));

    dialog.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      } else if ((event.key === "Home" || event.key === "End") && activeRecord?.visible.length) {
        event.preventDefault();
        activeIndex = event.key === "Home" ? 0 : activeRecord.visible.length - 1;
        render();
      }
      // Escape and focus trapping are supplied by the native modal dialog.
    });

    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });

    stage.addEventListener("touchstart", event => {
      touch = event.touches.length === 1 && !event.target.closest("button, a")
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY, time: Date.now() }
        : null;
    }, { passive: true });
    stage.addEventListener("touchmove", event => {
      if (event.touches.length > 1) touch = null;
    }, { passive: true });
    stage.addEventListener("touchend", event => {
      if (!touch || event.touches.length || event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touch.x;
      const dy = event.changedTouches[0].clientY - touch.y;
      const duration = Date.now() - touch.time;
      touch = null;
      if (duration < 900 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
        move(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    stage.addEventListener("touchcancel", () => { touch = null; }, { passive: true });

    dialog.addEventListener("close", () => {
      // A queued close event must not clear a dialog already reopened by the user.
      if (dialog.open) return;
      ++loadSequence;
      document.body.classList.remove("gallery-viewing");
      dialog.classList.remove("is-loading");
      stage.setAttribute("aria-busy", "false");
      image.hidden = true;
      image.removeAttribute("src");
      loadStatus.textContent = "";
      touch = null;
      if (opener?.isConnected && !opener.closest("[hidden]")) opener.focus({ preventScroll: true });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
