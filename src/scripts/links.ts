import { searchFor } from "./search";

async function copy(url: string) {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = url;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
    }
  }
}

class LinkDirectory extends HTMLElement {
  controller?: AbortController;
  connectedCallback() {
    const signal = (this.controller = new AbortController()).signal;
    const input = this.querySelector("input")!;
    const groups = [...this.querySelectorAll("section")];
    const filters = [...this.querySelectorAll<HTMLButtonElement>(".filters button")];
    const deck = [...this.querySelectorAll<HTMLButtonElement>(".deck button")];
    const empty = this.querySelector<HTMLElement>(".empty")!;
    let group = -1;
    const render = () => {
      const matches = searchFor(input.value);
      groups.forEach((section, i) => {
        const active = group === -1 || group === i;
        deck[i].setAttribute("aria-pressed", String(group === i));
        const rows = [...section.querySelectorAll<HTMLElement>(".link-row")];
        rows.forEach(
          (row) =>
            (row.hidden = !matches(
              section.getAttribute("aria-label") + " " + row.querySelector("a")!.textContent,
            )),
        );
        section.hidden = !active || rows.every((row) => row.hidden);
      });
      filters.forEach((b, i) => b.setAttribute("aria-pressed", String(group === i - 1)));
      empty.hidden = groups.some((section) => !section.hidden);
    };
    const clearAnchor = () => {
      if (location.hash.startsWith("#link-"))
        history.replaceState(history.state, "", location.pathname + location.search);
    };
    const reset = () => {
      input.value = "";
      group = -1;
      render();
    };
    deck.forEach(
      (b, i) =>
        (b.onclick = () => {
          clearAnchor();
          input.value = "";
          group = group === i ? -1 : i;
          render();
        }),
    );
    filters.forEach(
      (b, i) =>
        (b.onclick = () => {
          clearAnchor();
          group = i - 1;
          render();
        }),
    );
    input.oninput = () => {
      clearAnchor();
      render();
    };
    empty.querySelector("button")!.onclick = () => {
      reset();
      input.focus();
    };
    this.querySelectorAll<HTMLButtonElement>(".copy-link").forEach((btn) => {
      let timer: number;
      btn.onclick = async () => {
        const url = btn.dataset.share!;
        if (!(await copy(url))) {
          window.prompt("Copy this link", url);
          return;
        }
        const status = btn.querySelector("span")!;
        status.textContent = "Copied";
        btn.classList.add("done");
        btn.focus({ preventScroll: true });
        clearTimeout(timer);
        timer = window.setTimeout(() => {
          btn.classList.remove("done");
          status.textContent = "Copy link";
        }, 2200);
      };
    });
    const reveal = () => {
      const row = document.getElementById(location.hash.slice(1));
      if (!row?.classList.contains("link-row")) return;
      reset();
      requestAnimationFrame(() => row.scrollIntoView({ block: "center" }));
    };
    document.addEventListener(
      "click",
      (event) => {
        if (!(event.target instanceof Element)) return;
        const link = event.target.closest("a");
        if (link?.pathname === location.pathname && link.hash.startsWith("#link-")) reset();
      },
      { signal, capture: true },
    );
    window.addEventListener("popstate", reveal, { signal });
    window.addEventListener("hashchange", reveal, { signal });
    document.addEventListener("astro:page-load", reveal, { signal });
    reveal();
  }
  disconnectedCallback() {
    this.controller?.abort();
  }
}
customElements.define("link-directory", LinkDirectory);
