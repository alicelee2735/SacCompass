// Load local provider data, build the filters, and update results as choices change.
(function () {
  const filterForm = document.getElementById("directory-filters");
  const searchInput = document.getElementById("directory-search");
  const filterPanel = document.getElementById("filter-panel");
  const filtersToggle = document.getElementById("filters-toggle");
  const filtersDone = document.getElementById("filters-done");
  const languageToggle = document.getElementById("language-toggle");
  const resultsArea = document.getElementById("results-area");
  const resultsHeading = document.getElementById("results-heading");
  const resultsStatus = document.getElementById("results-status");
  const resultsError = document.getElementById("results-error");
  const emptyState = document.getElementById("empty-state");
  const resultsList = document.getElementById("provider-results");
  const activeFilters = document.getElementById("active-filters");
  const pagination = document.getElementById("pagination");
  const mapPanel = document.getElementById("map-panel");
  const countyNote = document.getElementById("county-note");
  const languageNote = document.getElementById("language-note");
  const relaxList = document.getElementById("relax-list");
  const mapNote = document.getElementById("map-note");
  const originalNote = document.getElementById("results-original-note");

  // Provider details stay in English; say so once above the list in other languages.
  if (originalNote && SacI18n.lang !== "en") {
    originalNote.hidden = false;
  }
  const languageOptions = document.querySelector("#language-filters .filter-options");
  const viewLinks = document.querySelectorAll(".view-toggle a[data-view]");

  // The checkbox groups, in the order the URL and the "Filtered by" chips use.
  const FILTER_GROUPS = ["kind", "service", "cost", "lang", "type", "county"];

  // Typed search words stay after the "#" in the address (directory.html?county=Yolo#q=lawyer).
  // Browsers never send that part to a server, so our web host does not see what people type.
  // An older ?q= link still works and is moved after the "#".
  function locationQuery() {
    const params = new URLSearchParams(window.location.search);
    const typed = new URLSearchParams(window.location.hash.slice(1)).get("q");
    if (typed !== null) {
      params.set("q", typed);
    }
    return params.toString();
  }

  let providers = [];
  let state = {
    filters: window.SacDirectory.readFilters(locationQuery()),
    page: window.SacDirectory.readPage(window.location.search),
    view: new URLSearchParams(window.location.search).get("view") === "map" ? "map" : "list"
  };
  let availableLanguages = [];
  let languageRows = [];
  let allLanguagesExpanded = false;

  function addFilterOption(container, group, value, label, count, extraClass) {
    const option = document.createElement("label");
    const checkbox = document.createElement("input");
    const text = document.createElement("span");

    option.className = "filter-option" + (extraClass ? " " + extraClass : "");
    checkbox.type = "checkbox";
    checkbox.name = group;
    checkbox.value = value;
    text.textContent = label + " (" + count + ")";
    option.append(checkbox, text);
    container.appendChild(option);
    return option;
  }

  function buildFilterOptions(counts) {
    const kindContainer = document.querySelector("#kind-filters .filter-options");
    const serviceContainers = {
      legal: document.querySelector("#service-filters .filter-options"),
      community: document.querySelector("#community-service-filters .filter-options")
    };
    const costContainer = document.querySelector("#cost-filters .filter-options");
    const typeContainer = document.querySelector("#type-filters .filter-options");
    const countyContainer = document.querySelector("#county-filters .filter-options");
    const languageCounts = Object.keys(counts.language).map(function (language) {
      return { name: language, count: counts.language[language] };
    }).sort(function (first, second) {
      return second.count - first.count || first.name.localeCompare(second.name);
    });

    // Legal help (n) and Community help (n).
    Object.keys(HELP_TYPE_LABELS).forEach(function (tag) {
      const count = counts.kind[tag];
      if (count > 0) {
        addFilterOption(kindContainer, "kind", tag, HELP_TYPE_LABELS[tag], count);
      }
    });

    // Legal service tags go under "Type of legal help", community tags under "Type of community help".
    // Each group lists only tags that some provider has, and is hidden when it has none.
    const tagsByKind = window.SacDirectory.serviceTagsByKind();
    Object.keys(serviceContainers).forEach(function (kind) {
      const container = serviceContainers[kind];
      tagsByKind[kind].forEach(function (tag) {
        const count = counts.service[tag];
        if (count > 0) {
          addFilterOption(container, "service", tag, SERVICE_LABELS[tag], count);
        }
      });
      container.closest("fieldset").hidden = container.childElementCount === 0;
    });

    Object.keys(COST_LABELS).forEach(function (tag) {
      const count = counts.cost[tag];
      if (count > 0) {
        addFilterOption(costContainer, "cost", tag, COST_LABELS[tag], count);
      }
    });

    languageCounts.forEach(function (language, index) {
      const row = addFilterOption(
        languageOptions,
        "lang",
        language.name,
        SacI18n.languageName(language.name),
        language.count,
        index >= 6 ? "language-extra" : ""
      );
      if (index >= 6) {
        row.hidden = true;
      }
      languageRows.push(row);
    });
    availableLanguages = languageCounts.map(function (language) {
      return language.name;
    });
    languageToggle.hidden = languageCounts.length <= 6;

    Object.keys(TYPE_LABELS).forEach(function (tag) {
      const count = counts.type[tag];
      if (count > 0) {
        addFilterOption(typeContainer, "type", tag, TYPE_LABELS[tag], count);
      }
    });

    Object.keys(COUNTY_LABELS).forEach(function (tag) {
      // All seven counties are listed, also those with 0, so nobody has to wonder if we forgot one.
      addFilterOption(countyContainer, "county", tag, COUNTY_LABELS[tag], counts.county[tag]);
    });
    updateLanguageToggle();
  }

  function updateLanguageToggle() {
    const hiddenCount = Math.max(0, languageRows.length - 6);
    languageToggle.setAttribute("aria-expanded", String(allLanguagesExpanded));
    languageToggle.textContent = allLanguagesExpanded
      ? UI_TEXT.showFewerLanguages
      : fillText(UI_TEXT.showAllLanguages, { count: hiddenCount });
    languageRows.forEach(function (row, index) {
      row.hidden = index >= 6 && !allLanguagesExpanded;
    });
  }

  function activeFilterCount() {
    return FILTER_GROUPS.reduce(function (total, group) {
      return total + state.filters[group].length;
    }, state.filters.q.trim() ? 1 : 0);
  }

  function urlForState(page, view) {
    const params = new URLSearchParams(window.SacDirectory.writeFilters(state.filters));
    if (view === "map") {
      params.set("view", "map");
    } else {
      params.delete("view");
    }

    params.delete("q");
    const typed = state.filters.q.trim();
    const hash = typed ? "#q=" + encodeURIComponent(typed) : "";
    const query = window.SacDirectory.writePage(params.toString(), page);
    // SacI18n.href keeps ?hl=zh-Hans on the URL when the page is in Chinese.
    return SacI18n.href(window.location.pathname + (query ? "?" + query : "")) + hash;
  }

  function saveCurrentQuery() {
    try {
      window.sessionStorage.setItem("sacDirectoryQuery", window.location.search + window.location.hash);
    } catch (error) {
      // The directory remains usable when session storage is unavailable.
    }
  }

  function updateUrl() {
    window.history.replaceState(null, "", urlForState(state.page, state.view));
    saveCurrentQuery();
  }

  function updateMobileControls() {
    const count = activeFilterCount();
    filtersToggle.textContent = count ? fillText(UI_TEXT.filtersWithCount, { count: count }) : UI_TEXT.filters;
  }

  function updateViewToggle() {
    viewLinks.forEach(function (link) {
      const view = link.dataset.view;
      if (view === state.view) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
      link.href = urlForState(state.page, view);
    });
  }

  function applyView() {
    mapPanel.hidden = state.view !== "map";
    if (state.view === "map") {
      window.SacDirectoryMap.show();
    } else {
      window.SacDirectoryMap.hide();
    }
    updateViewToggle();
  }

  function makeRemoveButton(group, value, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "text-button filter-remove";
    button.dataset.filterGroup = group;
    button.dataset.filterValue = value;
    button.textContent = label;
    // The visible chip shows the filter name; screen readers also hear "(remove)".
    button.appendChild(Object.assign(document.createElement("span"), {
      className: "visually-hidden",
      textContent: UI_TEXT.removeSuffix
    }));
    return button;
  }

  function updateActiveFilters() {
    activeFilters.replaceChildren();
    if (!activeFilterCount()) {
      activeFilters.hidden = true;
      return;
    }

    activeFilters.hidden = false;
    const prefix = document.createElement("span");
    prefix.className = "active-filters-label";
    prefix.textContent = UI_TEXT.filteredBy;
    activeFilters.appendChild(prefix);

    if (state.filters.q.trim()) {
      activeFilters.appendChild(makeRemoveButton("q", state.filters.q, fillText(UI_TEXT.searchChip, { query: state.filters.q })));
    }
    state.filters.kind.forEach(function (tag) {
      activeFilters.appendChild(makeRemoveButton("kind", tag, HELP_TYPE_LABELS[tag]));
    });
    state.filters.service.forEach(function (tag) {
      activeFilters.appendChild(makeRemoveButton("service", tag, SERVICE_LABELS[tag]));
    });
    state.filters.cost.forEach(function (tag) {
      activeFilters.appendChild(makeRemoveButton("cost", tag, COST_LABELS[tag]));
    });
    state.filters.lang.forEach(function (language) {
      activeFilters.appendChild(makeRemoveButton("lang", language, SacI18n.languageName(language)));
    });
    state.filters.type.forEach(function (tag) {
      activeFilters.appendChild(makeRemoveButton("type", tag, TYPE_LABELS[tag]));
    });
    state.filters.county.forEach(function (tag) {
      activeFilters.appendChild(makeRemoveButton("county", tag, COUNTY_LABELS[tag]));
    });

    const clearButton = document.createElement("button");
    clearButton.type = "button";
    clearButton.className = "text-button clear-filters";
    clearButton.textContent = UI_TEXT.clearAll;
    activeFilters.appendChild(clearButton);
  }

  // Names of the active filters, in the order they appear in the sidebar, for the count sentence.
  function activeFilterNames() {
    return [].concat(
      state.filters.kind.map(function (tag) { return HELP_TYPE_LABELS[tag]; }),
      state.filters.county.map(function (tag) { return COUNTY_LABELS[tag]; }),
      state.filters.service.map(function (tag) { return SERVICE_LABELS[tag]; }),
      state.filters.cost.map(function (tag) { return COST_LABELS[tag]; }),
      state.filters.lang.map(function (language) { return SacI18n.languageName(language); }),
      state.filters.type.map(function (tag) { return TYPE_LABELS[tag]; })
    ).filter(Boolean);
  }

  // A plain sentence, for example: Showing 1 to 10 of 34 providers matching "davis", filtered by: Spanish.
  // In Chinese: 第 1–10 家，共 34 家服务机构，搜索“davis”，筛选条件：西班牙语。
  function countSentence(page) {
    let sentence;
    if (page.total === 0) {
      sentence = UI_TEXT.countNone;
    } else if (page.pageCount > 1) {
      sentence = fillText(UI_TEXT.countPage, { from: page.from, to: page.to, total: page.total });
    } else {
      sentence = page.total === 1 ? UI_TEXT.countOne : fillText(UI_TEXT.countMany, { total: page.total });
    }
    const query = state.filters.q.trim();
    if (query) {
      sentence += fillText(UI_TEXT.countQuery, { query: query });
    }
    const names = activeFilterNames();
    if (names.length) {
      sentence += UI_TEXT.countFilters + names.join(UI_TEXT.listSeparator);
    }
    return sentence + UI_TEXT.sentenceEnd;
  }

  function createPaginationButton(label, page, disabled) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pagination-step";
    button.textContent = label;
    button.dataset.page = String(page);
    button.disabled = disabled;
    button.setAttribute("aria-disabled", String(disabled));
    return button;
  }

  function createPageLink(page, currentPage) {
    if (page === currentPage) {
      const current = document.createElement("span");
      current.className = "pagination-current";
      current.setAttribute("aria-current", "page");
      current.textContent = String(page);
      return current;
    }

    const link = document.createElement("a");
    link.href = urlForState(page, state.view);
    link.dataset.page = String(page);
    link.textContent = String(page);
    return link;
  }

  function pageNumbers(page, pageCount) {
    if (pageCount <= 7) {
      return Array.from({ length: pageCount }, function (_, index) {
        return index + 1;
      });
    }

    return Array.from(new Set([1, page - 1, page, page + 1, pageCount]))
      .filter(function (number) {
        return number >= 1 && number <= pageCount;
      })
      .sort(function (first, second) {
        return first - second;
      });
  }

  function renderPagination(page) {
    pagination.replaceChildren();
    pagination.hidden = page.pageCount <= 1;
    if (pagination.hidden) {
      return;
    }

    pagination.appendChild(createPaginationButton(UI_TEXT.previous, page.page - 1, page.page === 1));
    const numbers = pageNumbers(page.page, page.pageCount);
    numbers.forEach(function (number, index) {
      if (index > 0 && number - numbers[index - 1] > 1) {
        const gap = document.createElement("span");
        gap.className = "pagination-gap";
        gap.setAttribute("aria-hidden", "true");
        gap.textContent = "…";
        pagination.appendChild(gap);
      }
      pagination.appendChild(createPageLink(number, page.page));
    });
    pagination.appendChild(createPaginationButton(UI_TEXT.next, page.page + 1, page.page === page.pageCount));
  }

  // The active values of one filter group, in the reader's language.
  function groupNames(group) {
    const labels = { kind: HELP_TYPE_LABELS, service: SERVICE_LABELS, cost: COST_LABELS, type: TYPE_LABELS, county: COUNTY_LABELS };
    return state.filters[group].map(function (value) {
      return group === "lang" ? SacI18n.languageName(value) : labels[group][value];
    }).join(UI_TEXT.listSeparator);
  }

  // Nothing matches: offer the same search without one of the choices, with the number it would find.
  function renderRelaxations() {
    relaxList.replaceChildren();
    window.SacDirectory.relaxations(providers, state.filters).slice(0, 3).forEach(function (option) {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "text-button";
      button.textContent = fillText(UI_TEXT.searchWithout, {
        choice: option.key === "q" ? "“" + state.filters.q.trim() + "”" : groupNames(option.key),
        count: option.count
      });
      button.addEventListener("click", function () {
        state = window.SacDirectory.nextFilterState(state, option.filters);
        syncControls();
        updateUrl();
        renderResults(true);
        resultsHeading.focus();
      });
      item.appendChild(button);
      relaxList.appendChild(item);
    });
  }

  function link(text, href, external) {
    const node = document.createElement("a");
    node.href = href;
    node.textContent = text;
    if (external) {
      node.target = "_blank";
      node.rel = "noopener noreferrer";
      node.appendChild(Object.assign(document.createElement("span"), {
        className: "visually-hidden", textContent: UI_TEXT.opensInNewTab
      }));
    }
    return node;
  }

  // A chosen county without a legal office: say so, and point to offices that serve a wider area.
  function renderCountyNote() {
    const wantsLegal = !state.filters.kind.length || state.filters.kind.includes("legal");
    const emptyCounties = state.filters.county.filter(function (county) {
      return !providers.some(function (provider) {
        return provider.county === county && window.SacDirectory.helpTypeOf(provider) === "legal";
      });
    });
    countyNote.hidden = !(wantsLegal && emptyCounties.length);
    countyNote.replaceChildren();
    if (countyNote.hidden) {
      return;
    }

    const title = document.createElement("p");
    title.className = "provider-credential-title";
    title.textContent = t("directory.countyNoLegal", {
      county: emptyCounties.map(function (county) { return COUNTY_LABELS[county]; }).join(UI_TEXT.listSeparator)
    });
    countyNote.appendChild(title);

    const nearby = new Map();
    emptyCounties.forEach(function (county) {
      window.SacDirectory.wideLegalHelp(providers, county).forEach(function (provider) {
        nearby.set(provider.id, provider);
      });
    });
    if (nearby.size) {
      const intro = document.createElement("p");
      intro.textContent = t("directory.countyWider");
      const list = document.createElement("ul");
      nearby.forEach(function (provider) {
        const item = document.createElement("li");
        item.appendChild(link(provider.name, window.SacDirectory.rowModel(provider).href));
        list.appendChild(item);
      });
      countyNote.append(intro, list);
    }
    const more = document.createElement("p");
    more.append(
      link(t("directory.countySeeSacramento"), SacI18n.href("directory.html?kind=legal&county=Sacramento")),
      " · ",
      link(t("directory.countyStatewide"), SAC_CONFIG.LINKS.DOJ_ROSTER, true)
    );
    countyNote.appendChild(more);
  }

  // The map shows every match, the list shows one page. Say so, and count listings with no public address.
  function renderMapNote(matchingProviders) {
    const hiddenCount = matchingProviders.filter(function (provider) {
      return !Number.isFinite(provider.lat) || !Number.isFinite(provider.lng);
    }).length;
    mapNote.textContent = t("directory.mapNote") +
      (hiddenCount ? " " + t("directory.mapMissing", { count: hiddenCount }) : "");
  }

  function renderResults(updateMap) {
    const matchingProviders = window.SacDirectory.filterProviders(providers, state.filters);
    const page = window.SacDirectory.paginate(matchingProviders, state.page, SAC_CONFIG.PAGE_SIZE);
    const pageChanged = page.page !== state.page;
    state.page = page.page;

    if (pageChanged) {
      updateUrl();
    }

    resultsStatus.textContent = countSentence(page);
    resultsError.hidden = true;
    emptyState.hidden = matchingProviders.length > 0;
    // Offices with no language listed never match a language filter, so say that they exist.
    languageNote.hidden = matchingProviders.length > 0 || state.filters.lang.length === 0;
    resultsList.hidden = matchingProviders.length === 0;
    resultsList.replaceChildren();
    page.items.forEach(function (provider) {
      resultsList.appendChild(window.SacProviderRow.create(provider, 3));
    });
    if (!matchingProviders.length) {
      renderRelaxations();
    }
    renderCountyNote();
    renderMapNote(matchingProviders);
    updateActiveFilters();
    updateMobileControls();
    renderPagination(page);
    updateViewToggle();

    if (updateMap !== false) {
      window.SacDirectoryMap.setProviders(matchingProviders);
    }
  }

  function syncControls() {
    searchInput.value = state.filters.q;
    filterForm.querySelectorAll('input[type="checkbox"]').forEach(function (checkbox) {
      checkbox.checked = state.filters[checkbox.name].includes(checkbox.value);
    });
  }

  // A filter state with nothing chosen.
  function emptyFilters(query) {
    const filters = { q: query || "" };
    FILTER_GROUPS.forEach(function (group) {
      filters[group] = [];
    });
    return filters;
  }

  function setFiltersFromControls() {
    const nextFilters = emptyFilters(searchInput.value);
    FILTER_GROUPS.forEach(function (group) {
      nextFilters[group] = Array.from(filterForm.querySelectorAll(
        'input[name="' + group + '"]:checked'
      )).map(function (checkbox) {
        return checkbox.value;
      });
    });
    state = window.SacDirectory.nextFilterState(state, nextFilters);
    updateUrl();
    renderResults(true);
  }

  function clearAllFilters() {
    state = window.SacDirectory.nextFilterState(state, emptyFilters(""));
    syncControls();
    updateUrl();
    renderResults(true);
  }

  function focusSearch() {
    searchInput.focus();
  }

  function toggleFilterPanel(open) {
    filterPanel.classList.toggle("is-open", open);
    filtersToggle.setAttribute("aria-expanded", String(open));
  }

  function changePage(page) {
    state.page = page;
    updateUrl();
    renderResults(false);
    window.requestAnimationFrame(function () {
      resultsArea.scrollIntoView({ block: "start" });
      resultsHeading.focus({ preventScroll: true });
    });
  }

  filterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    setFiltersFromControls();
    // On a phone, Enter also closes the keyboard so the results are visible.
    searchInput.blur();
  });

  filterForm.addEventListener("input", function (event) {
    if (event.target === searchInput) {
      setFiltersFromControls();
    }
  });

  filterForm.addEventListener("change", function (event) {
    if (event.target.matches('input[type="checkbox"]')) {
      setFiltersFromControls();
    }
  });

  filtersToggle.addEventListener("click", function () {
    toggleFilterPanel(filtersToggle.getAttribute("aria-expanded") !== "true");
  });

  filtersDone.addEventListener("click", function () {
    toggleFilterPanel(false);
    filtersToggle.focus();
  });

  // Escape closes the open filter panel on small screens and returns focus to the Filters button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && filtersToggle.getAttribute("aria-expanded") === "true") {
      toggleFilterPanel(false);
      filtersToggle.focus();
    }
  });

  languageToggle.addEventListener("click", function () {
    allLanguagesExpanded = !allLanguagesExpanded;
    updateLanguageToggle();
  });

  viewLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const nextView = link.dataset.view;
      if (nextView === state.view) {
        return;
      }
      state.view = nextView;
      updateUrl();
      applyView();
    });
  });

  pagination.addEventListener("click", function (event) {
    const control = event.target.closest("[data-page]");
    if (!control || control.disabled || control.getAttribute("aria-disabled") === "true") {
      return;
    }
    event.preventDefault();
    changePage(Number(control.dataset.page));
  });

  activeFilters.addEventListener("click", function (event) {
    const target = event.target;
    if (target.matches(".clear-filters")) {
      clearAllFilters();
      focusSearch();
      return;
    }
    if (!target.matches(".filter-remove")) {
      return;
    }

    const removeIndex = Array.from(activeFilters.querySelectorAll(".filter-remove")).indexOf(target);
    const group = target.dataset.filterGroup;
    const nextFilters = emptyFilters(state.filters.q);
    FILTER_GROUPS.forEach(function (key) {
      nextFilters[key] = state.filters[key].slice();
    });
    if (group === "q") {
      nextFilters.q = "";
    } else {
      nextFilters[group] = nextFilters[group].filter(function (value) {
        return value !== target.dataset.filterValue;
      });
    }
    state = window.SacDirectory.nextFilterState(state, nextFilters);
    syncControls();
    updateUrl();
    renderResults(true);
    const remainingButtons = activeFilters.querySelectorAll(".filter-remove");
    if (remainingButtons.length) {
      remainingButtons[Math.min(removeIndex, remainingButtons.length - 1)].focus();
    } else {
      focusSearch();
    }
  });

  emptyState.addEventListener("click", function (event) {
    if (event.target.matches(".clear-filters")) {
      clearAllFilters();
      focusSearch();
    }
  });

  window.addEventListener("popstate", function () {
    state.filters = window.SacDirectory.readFilters(locationQuery(), availableLanguages);
    state.page = window.SacDirectory.readPage(window.location.search);
    state.view = new URLSearchParams(window.location.search).get("view") === "map" ? "map" : "list";
    saveCurrentQuery();
    syncControls();
    applyView();
    renderResults(true);
  });

  applyView();

  fetch("data/providers.json")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Provider data request failed with status " + response.status + ".");
      }
      return response.json();
    })
    .then(function (data) {
      const allProviders = Array.isArray(data.providers) ? data.providers : [];
      providers = window.SacDirectory.visibleProviders(allProviders, SAC_CONFIG);
      const counts = window.SacDirectory.facetCounts(providers);

      buildFilterOptions(counts);
      state.filters = window.SacDirectory.readFilters(locationQuery(), availableLanguages);
      syncControls();
      renderResults(true);
      updateUrl();
    })
    .catch(function () {
      resultsStatus.textContent = "";
      resultsError.hidden = false;
      activeFilters.hidden = true;
      emptyState.hidden = true;
      countyNote.hidden = true;
      resultsList.hidden = true;
      pagination.hidden = true;
    });
})();
