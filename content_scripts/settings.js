(() => {
  const settings = globalThis.lib.settings;

  function setting(title, description, storageKey, iconName, defaultSetting = false, clickEvent) {
    let current = settings.get(storageKey, defaultSetting);
    const descriptionID = `setting-${title.replaceAll(" ", "-").toLowerCase()}-description`;

    const wrapper = document.createElement("div");
    wrapper.classList.add("ds-settings-page__section");

    const pageSection = document.createElement("div");
    pageSection.classList.add("ds-settings-page__section--inline");

    const titleHeader = document.createElement("titleHeader");
    titleHeader.classList.add("ds-settings-page__section-title");
    const icon = globalThis.lib.icon(iconName, ["ds-settings-page__section-icon"]);
    titleHeader.append(icon);
    titleHeader.append(title);
    pageSection.append(titleHeader);

    const button = document.createElement("button");
    button.classList.add("toggle");
    button.type = "button";
    button.role = "switch";
    button.ariaChecked = current;
    button.ariaLabel = title;
    button.setAttribute("aria-describedby", descriptionID);
    const knob = document.createElement("span");
    knob.classList.add("knob");
    button.append(knob);
    button.addEventListener("click", e => {
      e.currentTarget.ariaChecked = current = lib.settings.set(storageKey, !current);
      // optional extra click event
      clickEvent && clickEvent(current);
    });
    pageSection.append(button);

    wrapper.append(pageSection);

    const desc = document.createElement("p");
    desc.classList.add("ds-settings-page__section-description");
    desc.id = descriptionID;
    desc.append(description);

    wrapper.append(desc);
    return wrapper;
  }

  function addSettingsCard(container, settings) {
    const card = document.createElement("div");
    card.classList.add("_card_r57s4_1");
    const body = document.createElement("div");
    body.classList.add("_body_r57s4_43", "ds-settings-page__card-body");

    const header = document.createElement("div");
    header.classList.add("ds-settings-page__section");
    const headerTitle = document.createElement("titleheader");
    headerTitle.append(globalThis.lib.icon("fuerte", ["ds-settings-page__section-icon"]));
    headerTitle.append("Dreaming UI Enhancement Extension Settings");
    headerTitle.classList.add("ds-settings-page__section-title");
    header.append(headerTitle);

    body.append(header);
    settings.forEach(s => body.append(s));
    card.append(body);
    container.append(card);
  }

  async function update() {
    const container = document.querySelector(".ds-settings-page__content");
    if (container.getAttribute("data-enhanced")) {
      return;
    }
    const autoplay = setting(
      "Autoplay Next Video",
      "Autoplay the next video after the current one ends.",
      "autoplay",
      "menuSeries",
      true
    );
    const collapseSidebar = setting(
      "Collapse Sidebar",
      "Collapse the left sidebar to make more room for playing videos.",
      "collapse_sidebar",
      "arrowBack2",
      false,
      globalThis.lib.setCollapseSidebar
    );
    addSettingsCard(container, [autoplay, collapseSidebar]);
    container.setAttribute("data-enhanced", true);
  }

  globalThis.settings = { update };
})()
