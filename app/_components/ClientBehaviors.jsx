"use client";

import { useEffect } from "react";

export default function ClientBehaviors({ children }) {
  useEffect(() => {
    const root = document;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups = [];
    const listen = (element, type, callback, options) => {
      if (!element) return;
      element.addEventListener(type, callback, options);
      cleanups.push(() => element.removeEventListener(type, callback, options));
    };

    const revealItems = [...root.querySelectorAll("[data-reveal]")];
    if (revealItems.length) {
      if (reduceMotion || !("IntersectionObserver" in window)) {
        revealItems.forEach((item) => item.classList.add("is-visible"));
      } else {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
        revealItems.forEach((item) => observer.observe(item));
        cleanups.push(() => observer.disconnect());
      }
    }

    const copyText = async (text, button, idleLabel = "Copy") => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const area = document.createElement("textarea");
          area.value = text;
          area.setAttribute("readonly", "");
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          area.remove();
        }
        button.textContent = "Copied";
        button.classList.add("is-copied");
      } catch {
        button.textContent = "Press Ctrl+C";
      }
      window.setTimeout(() => {
        button.textContent = idleLabel;
        button.classList.remove("is-copied");
      }, 1600);
    };

    root.querySelectorAll(".data-table, .compare-table").forEach((table) => {
      const headers = [...table.querySelectorAll("thead th")].map((cell) => cell.textContent.trim());
      table.querySelectorAll("tbody td").forEach((cell) => {
        const index = [...cell.parentElement.children].indexOf(cell);
        if (headers[index]) cell.setAttribute("data-label", headers[index]);
      });
    });

    root.querySelectorAll(".code-block").forEach((block) => {
      const pre = block.querySelector("pre");
      if (!pre) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "code-copy";
      button.textContent = "Copy";
      listen(button, "click", () => copyText(pre.innerText, button));
      block.appendChild(button);
      cleanups.push(() => button.remove());
    });

    const terminal = root.querySelector("[data-terminal]");
    if (terminal) {
      const tabs = [...terminal.querySelectorAll(".term-tab")];
      const panes = [...terminal.querySelectorAll(".term-pane")];
      const activateTab = (tab) => {
        tabs.forEach((item) => {
          const active = item === tab;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
          item.tabIndex = active ? 0 : -1;
        });
        panes.forEach((pane) => { pane.hidden = pane.id !== tab.getAttribute("aria-controls"); });
      };
      tabs.forEach((tab, index) => {
        listen(tab, "click", () => activateTab(tab));
        listen(tab, "keydown", (event) => {
          if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
          event.preventDefault();
          const next = event.key === "ArrowRight" ? (index + 1) % tabs.length : (index - 1 + tabs.length) % tabs.length;
          tabs[next].focus();
          activateTab(tabs[next]);
        });
      });
      const runButton = terminal.querySelector("[data-term-run]");
      listen(runButton, "click", () => {
        const bash = tabs.find((tab) => tab.getAttribute("aria-controls") === "pane-bash");
        if (bash) activateTab(bash);
        const body = terminal.querySelector("#term-bash");
        if (!body) return;
        body.classList.remove("is-running");
        void body.offsetWidth;
        body.classList.add("is-running");
        runButton.disabled = true;
        runButton.textContent = "Running…";
        window.setTimeout(() => {
          runButton.disabled = false;
          runButton.textContent = "▶ Run again";
        }, body.querySelectorAll(".line").length * 160 + 700);
      });
      listen(terminal.querySelector("[data-term-copy]"), "click", (event) => {
        const activePane = panes.find((pane) => !pane.hidden);
        const pre = activePane?.querySelector("pre");
        if (pre) copyText(pre.innerText, event.currentTarget);
      });
    }

    const calculator = root.querySelector("[data-calc]");
    if (calculator) {
      const boxes = [...calculator.querySelectorAll("input[data-price]")];
      const update = () => {
        const monthly = boxes.reduce((sum, box) => sum + (box.checked ? Number(box.dataset.price) : 0), 0);
        const annual = monthly * 12;
        const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
        const monthlyOut = calculator.querySelector("[data-calc-monthly]");
        const annualOut = calculator.querySelector("[data-calc-annual]");
        const savingsOut = calculator.querySelector("[data-calc-savings]");
        if (monthlyOut) monthlyOut.textContent = `$${monthly.toFixed(2)}/mo`;
        if (annualOut) annualOut.textContent = `${money.format(annual)}/yr`;
        if (savingsOut) savingsOut.textContent = money.format(Math.max(0, annual - 12));
      };
      boxes.forEach((box) => listen(box, "change", update));
      update();
    }

    const grid = root.querySelector("[data-post-grid]");
    if (grid) {
      const cards = [...root.querySelectorAll("[data-post-card]")];
      const filters = [...root.querySelectorAll("[data-blog-filter]")];
      const search = root.querySelector("[data-blog-search]");
      const count = root.querySelector("[data-blog-count]");
      const empty = root.querySelector("[data-blog-empty]");
      let activeFilter = "all";
      const applyFilters = () => {
        const query = (search?.value || "").trim().toLowerCase();
        let visible = 0;
        cards.forEach((card) => {
          const matches = (activeFilter === "all" || card.dataset.category === activeFilter)
            && (!query || (card.dataset.search || card.textContent).toLowerCase().includes(query));
          card.hidden = !matches;
          if (matches) visible += 1;
        });
        if (count) count.textContent = `${visible} ${visible === 1 ? "article" : "articles"}`;
        if (empty) empty.hidden = visible !== 0;
      };
      filters.forEach((button) => listen(button, "click", () => {
        activeFilter = button.dataset.blogFilter || "all";
        filters.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        applyFilters();
      }));
      listen(search, "input", applyFilters);
      applyFilters();
    }

    root.querySelectorAll("form[data-lead-form]").forEach((form) => {
      listen(form, "submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const success = document.getElementById(form.dataset.success);
        const button = form.querySelector("button[type='submit']");
        button.disabled = true;
        button.textContent = "Sending…";
        window.setTimeout(() => {
          form.reset();
          form.hidden = true;
          if (success) {
            success.hidden = false;
            const heading = success.querySelector("h2, h3");
            heading?.setAttribute("tabindex", "-1");
            heading?.focus({ preventScroll: true });
            success.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
          }
          button.disabled = false;
          button.textContent = "Preview form submission";
        }, 650);
      });
    });

    root.querySelectorAll("form[data-newsletter]:not([data-react-newsletter])").forEach((form) => {
      listen(form, "submit", (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const note = form.parentElement.querySelector("[data-newsletter-note]") || form.querySelector("[data-newsletter-note]");
        if (note) {
          note.textContent = "Demo only: nothing was submitted and you were not subscribed.";
          note.classList.add("is-success");
        }
        form.reset();
      });
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return children;
}
