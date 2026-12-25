// These pure helpers keep URL and provider filtering rules separate from the page.
(function () {
  const helpTypeTags = new Set(Object.keys(HELP_TYPE_LABELS));
  const serviceTags = new Set(Object.keys(SERVICE_LABELS));
  const costTags = new Set(Object.keys(COST_LABELS));
  const typeTags = new Set(Object.keys(TYPE_LABELS));
  const countyTags = new Set(Object.keys(COUNTY_LABELS));

  // "legal" or "community". A provider without a helpType counts as legal help,
  // because the directory started as a list of immigration legal help.
  function helpTypeOf(provider) {
    return provider && provider.helpType === "community" ? "community" : "legal";
  }

  // The English name of a service tag of either kind, so English searches work on the Chinese page.
  function englishServiceLabel(tag) {
    const key = ["service." + tag, "communityService." + tag].find(function (candidate) {
      return SacI18n.has(candidate);
    });
    return key ? SacI18n.t(key, null, "en") : "";
  }

  function valuesFor(filters, key) {
    return Array.isArray(filters[key]) ? filters[key] : [];
  }

  function readFilters(searchString, knownLanguages) {
    const params = new URLSearchParams(searchString);
    const languages = knownLanguages ? new Set(knownLanguages) : null;

    function readValues(key, allowedValues) {
      return Array.from(new Set(params.getAll(key))).filter(function (value) {
        return value !== "" && (!allowedValues || allowedValues.has(value));
      });
    }

    return {
      q: params.get("q") || "",
      kind: readValues("kind", helpTypeTags),
      service: readValues("service", serviceTags),
      cost: readValues("cost", costTags),
      lang: readValues("lang", languages),
      type: readValues("type", typeTags),
      county: readValues("county", countyTags)
    };
  }

  function writeFilters(filters) {
    const params = new URLSearchParams();
    const query = typeof filters.q === "string" ? filters.q.trim() : "";

    if (query) {
      params.set("q", query);
    }

    [
      ["kind", helpTypeTags],
      ["service", serviceTags],
      ["cost", costTags],
      ["lang", null],
      ["type", typeTags],
      ["county", countyTags]
    ].forEach(function (entry) {
      const key = entry[0];
      const allowedValues = entry[1];
      Array.from(new Set(valuesFor(filters, key))).forEach(function (value) {
        if (typeof value === "string" && value !== "" && (!allowedValues || allowedValues.has(value))) {
          params.append(key, value);
        }
      });
    });

    return params.toString().replace(/\+/g, "%20");
  }

  function readPage(searchString) {
    const value = new URLSearchParams(searchString).get("page");
    const page = Number(value);
    return value !== null && Number.isSafeInteger(page) && page > 0 ? page : 1;
  }

  function writePage(searchString, page) {
    const params = new URLSearchParams(searchString);
    const validPage = Number.isSafeInteger(Number(page)) && Number(page) > 0 ? Number(page) : 1;

    if (validPage > 1) {
      params.set("page", String(validPage));
    } else {
      params.delete("page");
    }

    return params.toString().replace(/\+/g, "%20");
  }

  function paginate(items, page, pageSize) {
    const allItems = Array.isArray(items) ? items : [];
    const total = allItems.length;
    const size = Number.isSafeInteger(Number(pageSize)) && Number(pageSize) > 0
      ? Number(pageSize)
      : Math.max(1, total);
    const pageCount = Math.ceil(total / size);
    const requestedPage = Number.isSafeInteger(Number(page)) ? Number(page) : 1;
    const lastPage = Math.max(1, pageCount);
    const currentPage = Math.min(lastPage, Math.max(1, requestedPage));
    const from = total ? (currentPage - 1) * size + 1 : 0;
    const to = total ? Math.min(currentPage * size, total) : 0;

    return {
      items: allItems.slice(from ? from - 1 : 0, to),
      page: currentPage,
      pageCount: pageCount,
      from: from,
      to: to,
      total: total
    };
  }

  function nextFilterState(state, filters) {
    return {
      filters: filters,
      page: 1,
      view: state.view === "map" ? "map" : "list"
    };
  }

  function groupByLocation(providers) {
    const grouped = new Map();

    providers.forEach(function (provider) {
      if (!Number.isFinite(provider.lat) || !Number.isFinite(provider.lng)) {
        return;
      }

      const key = provider.lat.toFixed(5) + "," + provider.lng.toFixed(5);
      if (!grouped.has(key)) {
        grouped.set(key, { lat: provider.lat, lng: provider.lng, providers: [] });
      }
      grouped.get(key).providers.push(provider);
    });

    return Array.from(grouped.values());
  }

  function hostnameOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./i, "");
    } catch (error) {
      return "";
    }
  }

  // "916-492-2591" becomes "tel:+19164922591", so a tap starts the call.
  function phoneLink(phone) {
    const digits = typeof phone === "string" ? phone.replace(/\D/g, "") : "";
    return digits.length === 10 ? "tel:+1" + digits : "";
  }

  // Opens directions in the phone's map app or in Google Maps. Nothing is sent until someone taps it.
  function directionsLink(provider) {
    const address = typeof provider.address === "string" ? provider.address.trim() : "";
    return address ? "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(address) : "";
  }

  // "Sacramento" or "Woodland, Yolo County". The county is left out when it repeats the city name.
  function placeName(provider) {
    const county = COUNTY_LABELS[provider.county] || provider.state;
    return [provider.city, provider.city === provider.county ? "" : county].filter(Boolean).join(", ");
  }

  // A credential already says what kind of office it is, except for nonprofits with their own lawyers.
  function typeLabelFor(provider) {
    const needed = !provider.providerType ||
      (provider.providerType === "licensed_attorney" && provider.importedType === "NGO");
    return needed ? (TYPE_LABELS[provider.importedType] || "") : "";
  }

  function formatDate(isoString) {
    if (typeof isoString !== "string" || !isoString.trim()) {
      return "";
    }

    const value = isoString.trim();
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return "";
    }
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (dateOnly) {
      const year = Number(dateOnly[1]);
      const month = Number(dateOnly[2]);
      const day = Number(dateOnly[3]);
      const parsedDate = new Date(0);
      parsedDate.setUTCHours(0, 0, 0, 0);
      parsedDate.setUTCFullYear(year, month - 1, day);
      if (parsedDate.getUTCFullYear() !== year ||
          parsedDate.getUTCMonth() !== month - 1 ||
          parsedDate.getUTCDate() !== day) {
        return "";
      }
    }

    // "Mar 3, 2026" in English, "2026年3月3日" in Chinese.
    return SacI18n.fullDate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
  }

  function missingFields(provider) {
    const fields = [
      "providerType",
      "lastVerified",
      "sourceUrl",
      "website",
      "phone",
      "address",
      "description",
      "eligibility",
      "cost",
      "services",
      "languages"
    ];

    return fields.filter(function (field) {
      const value = provider[field];
      return value === null ||
        value === undefined ||
        (typeof value === "string" && value.trim() === "") ||
        (Array.isArray(value) && value.length === 0);
    });
  }

  function readinessSummary(providers) {
    const allProviders = Array.isArray(providers) ? providers : [];
    const reviewed = allProviders.filter(function (provider) {
      return provider.reviewed === true;
    }).length;
    const readyToPublish = allProviders.filter(function (provider) {
      return provider.reviewed === true && missingFields(provider).length === 0;
    }).length;

    return {
      total: allProviders.length,
      reviewed: reviewed,
      unreviewed: allProviders.length - reviewed,
      readyToPublish: readyToPublish
    };
  }

  function visibleProviders(providers, config) {
    return providers.filter(function (provider) {
      return config.SHOW_UNREVIEWED || provider.reviewed === true;
    });
  }

  // ---------- Search ----------
  // The everyday words live in search-words.js. The steps for a search such as "free lawer spanish":
  //   1. Split it into terms, keeping known phrases ("green card") together.
  //   2. A term matches a provider when it is in the name, city, county, services or languages,
  //      or when search-words.js says the word stands for one of the provider's tags.
  //   3. A term nobody matches is compared with known words, allowing a small typo ("lawer").
  //   4. A provider must match every term.
  const words = typeof SEARCH_WORDS === "undefined" ? [] : SEARCH_WORDS;
  const skipWords = new Set((typeof SEARCH_SKIP_WORDS === "undefined" ? [] : SEARCH_SKIP_WORDS).map(plain));
  const phraseMap = new Map();
  let longestPhrase = 1;
  let longestHanPhrase = 1;

  // Lower case, without accents: "Ciudadanía" becomes "ciudadania".
  function plain(value) {
    return String(value || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  }

  function isHan(text) {
    return /[\u3400-\u9fff]/.test(text);
  }

  words.forEach(function (entry) {
    entry.words.forEach(function (word) {
      const key = plain(word);
      phraseMap.set(key, (phraseMap.get(key) || []).concat(entry.find));
      longestPhrase = Math.max(longestPhrase, key.split(" ").length);
      if (isHan(key)) {
        longestHanPhrase = Math.max(longestHanPhrase, key.length);
      }
    });
  });

  // Chinese has no spaces, so take the longest known word at each position.
  function hanTerms(text) {
    const terms = [];
    let rest = "";
    let position = 0;
    while (position < text.length) {
      let found = "";
      for (let size = Math.min(longestHanPhrase, text.length - position); size > 0 && !found; size -= 1) {
        const part = text.slice(position, position + size);
        if (phraseMap.has(part) || skipWords.has(part)) {
          found = part;
        }
      }
      if (found) {
        if (rest) {
          terms.push(rest);
          rest = "";
        }
        if (!skipWords.has(found) || phraseMap.has(found)) {
          terms.push(found);
        }
        position += found.length;
      } else {
        rest += text[position];
        position += 1;
      }
    }
    return rest ? terms.concat(rest) : terms;
  }

  function searchTerms(query) {
    const tokens = plain(query).split(/[\s,.;:!?¿¡"“”()/，。、；：！？（）]+/).filter(Boolean);
    const terms = [];
    let index = 0;
    while (index < tokens.length) {
      if (isHan(tokens[index])) {
        terms.push.apply(terms, phraseMap.has(tokens[index]) ? [tokens[index]] : hanTerms(tokens[index]));
        index += 1;
        continue;
      }
      let used = 1;
      let term = tokens[index];
      for (let size = Math.min(longestPhrase, tokens.length - index); size > 1; size -= 1) {
        const phrase = tokens.slice(index, index + size).join(" ");
        if (phraseMap.has(phrase)) {
          term = phrase;
          used = size;
          break;
        }
      }
      if (used > 1 || phraseMap.has(term) || !skipWords.has(term)) {
        terms.push(term);
      }
      index += used;
    }
    return terms;
  }

  // The number of letters to add, remove, change or swap to turn one word into the other.
  function typoDistance(first, second) {
    const rows = [];
    for (let i = 0; i <= first.length; i += 1) {
      rows[i] = [i];
      for (let j = 1; j <= second.length; j += 1) {
        if (i === 0) {
          rows[0][j] = j;
          continue;
        }
        const change = first[i - 1] === second[j - 1] ? 0 : 1;
        rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + change);
        if (i > 1 && j > 1 && first[i - 1] === second[j - 2] && first[i - 2] === second[j - 1]) {
          rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
        }
      }
    }
    return rows[first.length][second.length];
  }

  // Short words must be exact; 5 to 7 letters allow one typo; longer words allow two.
  function typosAllowed(word) {
    return word.length < 5 ? 0 : word.length < 8 ? 1 : 2;
  }

  // Everything the search box looks at for one provider, in English and in the reader's language.
  function searchText(provider) {
    const services = Array.isArray(provider.services) ? provider.services : [];
    const languages = Array.isArray(provider.languages) ? provider.languages : [];
    return [
      provider.name,
      provider.city,
      COUNTY_LABELS[provider.county],
      SacI18n.has("county." + provider.county) ? SacI18n.t("county." + provider.county, null, "en") : ""
    ].concat(
      services.map(function (tag) { return SERVICE_LABELS[tag]; }),
      services.map(englishServiceLabel),
      languages,
      languages.map(function (language) { return SacI18n.languageName(language); })
    ).map(plain).filter(Boolean).join(" | ");
  }

  function matchesFind(provider, find) {
    return (find.kind || []).includes(helpTypeOf(provider)) ||
      (find.service || []).some(function (tag) { return (provider.services || []).includes(tag); }) ||
      // Cost is only trusted for reviewed providers, like the cost filter.
      (provider.reviewed === true && (find.cost || []).includes(provider.cost)) ||
      (find.lang || []).some(function (language) { return (provider.languages || []).includes(language); }) ||
      (find.county || []).includes(provider.county);
  }

  // What a term stands for: an exact known word, or the start of one ("depor" while typing "deportation").
  function meaningsOf(term) {
    if (phraseMap.has(term)) {
      return phraseMap.get(term).slice();
    }
    if (term.length < 4 || isHan(term)) {
      return [];
    }
    const found = [];
    phraseMap.forEach(function (finds, word) {
      if (word.startsWith(term)) {
        found.push.apply(found, finds);
      }
    });
    return found;
  }

  // Returns a function that says whether one provider matches the whole search.
  function searchMatcher(query, providers) {
    const wholeQuery = plain(query);
    const texts = new Map(providers.map(function (provider) {
      return [provider, searchText(provider)];
    }));
    const tests = searchTerms(query).map(function (term) {
      const meanings = meaningsOf(term);
      let spellings = [term];
      const known = meanings.length || providers.some(function (provider) {
        return texts.get(provider).includes(term);
      });

      if (!known && typosAllowed(term) && !isHan(term)) {
        let best = typosAllowed(term);
        const closest = new Set();
        const compare = function (word) {
          if (word.length < 4 || Math.abs(word.length - term.length) > best) {
            return;
          }
          const distance = typoDistance(term, word);
          if (distance < best) {
            closest.clear();
            best = distance;
          }
          if (distance === best) {
            closest.add(word);
          }
        };
        phraseMap.forEach(function (finds, word) { compare(word); });
        texts.forEach(function (text) { text.split(/[^\p{L}\p{N}]+/u).forEach(compare); });
        spellings = closest.size ? Array.from(closest) : [term];
        spellings.forEach(function (word) {
          if (phraseMap.has(word)) {
            meanings.push.apply(meanings, phraseMap.get(word));
          }
        });
      }

      return function (provider) {
        return spellings.some(function (word) { return texts.get(provider).includes(word); }) ||
          meanings.some(function (find) { return matchesFind(provider, find); });
      };
    });

    return function (provider) {
      return texts.get(provider).includes(wholeQuery) || tests.every(function (test) {
        return test(provider);
      });
    };
  }

  function filterProviders(providers, filters) {
    const query = typeof filters.q === "string" ? filters.q.trim() : "";
    const matchesSearch = query ? searchMatcher(query, providers) : null;
    const kinds = valuesFor(filters, "kind").filter(function (tag) {
      return helpTypeTags.has(tag);
    });
    const services = valuesFor(filters, "service").filter(function (tag) {
      return serviceTags.has(tag);
    });
    const costs = valuesFor(filters, "cost").filter(function (tag) {
      return costTags.has(tag);
    });
    const languages = valuesFor(filters, "lang");
    const types = valuesFor(filters, "type").filter(function (tag) {
      return typeTags.has(tag);
    });
    const counties = valuesFor(filters, "county").filter(function (tag) {
      return countyTags.has(tag);
    });

    return providers.filter(function (provider) {
      const providerServices = Array.isArray(provider.services) ? provider.services : [];
      const providerLanguages = Array.isArray(provider.languages) ? provider.languages : [];

      if (matchesSearch && !matchesSearch(provider)) {
        return false;
      }

      // Both kinds ticked (or neither) shows everything.
      if (kinds.length && !kinds.includes(helpTypeOf(provider))) {
        return false;
      }

      if (services.length && !services.some(function (tag) {
        return providerServices.includes(tag);
      })) {
        return false;
      }

      // Imported cost data is unverified, so the cost filter only matches reviewed providers.
      if (costs.length && !(provider.reviewed === true && costs.includes(provider.cost))) {
        return false;
      }

      if (languages.length && !languages.some(function (language) {
        return providerLanguages.includes(language);
      })) {
        return false;
      }

      if (types.length && !types.includes(provider.importedType)) {
        return false;
      }

      if (counties.length && !counties.includes(provider.county)) {
        return false;
      }

      return true;
    }).sort(function (first, second) {
      return first.name.localeCompare(second.name);
    });
  }

  function facetCounts(providers) {
    const counts = {
      kind: {},
      service: {},
      cost: {},
      language: {},
      type: {},
      county: {}
    };

    Object.keys(HELP_TYPE_LABELS).forEach(function (tag) {
      counts.kind[tag] = 0;
    });
    Object.keys(SERVICE_LABELS).forEach(function (tag) {
      counts.service[tag] = 0;
    });
    Object.keys(COST_LABELS).forEach(function (tag) {
      counts.cost[tag] = 0;
    });
    Object.keys(TYPE_LABELS).forEach(function (tag) {
      counts.type[tag] = 0;
    });
    Object.keys(COUNTY_LABELS).forEach(function (tag) {
      counts.county[tag] = 0;
    });

    providers.forEach(function (provider) {
      counts.kind[helpTypeOf(provider)] += 1;
      (Array.isArray(provider.services) ? provider.services : []).forEach(function (tag) {
        if (serviceTags.has(tag)) {
          counts.service[tag] += 1;
        }
      });
      // Count cost only for reviewed providers, to match the cost filter above.
      if (provider.reviewed === true && costTags.has(provider.cost)) {
        counts.cost[provider.cost] += 1;
      }
      if (typeTags.has(provider.importedType)) {
        counts.type[provider.importedType] += 1;
      }
      if (countyTags.has(provider.county)) {
        counts.county[provider.county] += 1;
      }
      (Array.isArray(provider.languages) ? provider.languages : []).forEach(function (language) {
        counts.language[language] = (counts.language[language] || 0) + 1;
      });
    });

    return counts;
  }

  function checkedDate(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    const formatted = SacI18n.fullDate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
    return fillText(UI_TEXT.lastChecked, { date: formatted });
  }

  // "December 2026" (or "2026年12月" in Chinese) from "2026-12-06"; empty when the date is missing or invalid.
  function monthYear(value) {
    if (!formatDate(value)) {
      return "";
    }
    const date = new Date(value.trim());
    return SacI18n.monthYear(date.getUTCFullYear(), date.getUTCMonth() + 1);
  }

  // The status line under each provider: a reviewed tag with its month, or the unreviewed note.
  function reviewLine(provider) {
    if (provider.reviewed !== true) {
      return REVIEW_LABELS.unreviewed;
    }
    const month = monthYear(provider.lastVerified);
    return month ? fillText(REVIEW_LABELS.reviewedOn, { date: month }) : REVIEW_LABELS.reviewed;
  }

  function rowModel(provider) {
    const services = (Array.isArray(provider.services) ? provider.services : [])
      .filter(function (tag) {
        return serviceTags.has(tag);
      })
      .map(function (tag) {
        return SERVICE_LABELS[tag];
      });
    // Language names in the reader's language (English names stay in providers.json).
    const languages = (Array.isArray(provider.languages) ? provider.languages : []).map(function (language) {
      return SacI18n.languageName(language);
    });
    const separator = UI_TEXT.listSeparator;
    const languageSummary = languages.slice(0, 4).join(separator);
    const languageMore = languages.length > 4 ? fillText(UI_TEXT.moreLanguages, { count: languages.length - 4 }) : "";
    const locationParts = [provider.city, COUNTY_LABELS[provider.county] || provider.state].filter(Boolean);

    const helpType = helpTypeOf(provider);
    const description = typeof provider.description === "string" ? provider.description.trim() : "";

    return {
      name: provider.name,
      // "legal" or "community", and its tag text ("Legal help" or "Community help").
      helpType: helpType,
      helpTypeLabel: HELP_TYPE_LABELS[helpType] || "",
      // Provider descriptions are written in English in providers.json.
      description: description,
      href: SacI18n.href("provider.html?id=" + encodeURIComponent(provider.id)),
      locationLine: UI_TEXT.officePrefix + locationParts.join(", "),
      servicesLine: services.join(" · "),
      typeLine: TYPE_LABELS[provider.importedType] || "",
      credentialLine: CREDENTIAL_LABELS[provider.providerType] || "",
      costLabel: COST_LABELS[provider.cost] || UI_TEXT.costNotListed,
      languagesLine: languages.length ? languageSummary + languageMore : "",
      checkedLine: provider.lastVerified
        ? checkedDate(provider.lastVerified)
        : provider.reviewed === true
          ? UI_TEXT.checkDateNotRecorded
          : "",
      unreviewed: provider.reviewed !== true,
      reviewNote: provider.reviewNote,
      // Fields for the redesigned result row.
      metaLine: [
        typeLabelFor(provider),
        CREDENTIAL_LABELS[provider.providerType] || "",
        placeName(provider)
      ].filter(Boolean).join(" \u00b7 "),
      servicesList: services.join(separator),
      // Community rows say "Services"; legal rows say "Helps with".
      servicesLabel: helpType === "community" ? UI_TEXT.services : UI_TEXT.helpsWith,
      languagesList: languages.join(separator),
      websiteUrl: typeof provider.website === "string" ? provider.website.trim() : "",
      websiteHost: hostnameOf(provider.website),
      phone: typeof provider.phone === "string" ? provider.phone.trim() : "",
      phoneUrl: phoneLink(provider.phone),
      directionsUrl: directionsLink(provider),
      // Imported cost data is unverified: only reviewed providers show a cost.
      shownCost: provider.reviewed === true ? (COST_LABELS[provider.cost] || "") : "",
      reviewLine: reviewLine(provider)
    };
  }

  // When a county has no legal office listed: the offices elsewhere that say they serve that county
  // or a wider area ("across California"). Private law firms are left out, so this never looks like an ad.
  function wideLegalHelp(providers, county) {
    return providers.filter(function (provider) {
      const area = typeof provider.serviceAreaNote === "string" ? provider.serviceAreaNote : "";
      return helpTypeOf(provider) === "legal" && provider.importedType !== "Law Firm" &&
        provider.county !== county &&
        (new RegExp("\\b" + county + "\\b").test(area) || /across (Northern )?California/.test(area));
    });
  }

  // Ways to get results when nothing matches: each one drops a single choice.
  // Returns the choices that would bring back at least one provider, most results first.
  function relaxations(providers, filters) {
    const options = [];
    ["q", "kind", "service", "cost", "lang", "type", "county"].forEach(function (key) {
      const active = key === "q" ? String(filters.q || "").trim() : valuesFor(filters, key).length;
      if (!active) {
        return;
      }
      const looser = Object.assign({}, filters);
      looser[key] = key === "q" ? "" : [];
      const count = filterProviders(providers, looser).length;
      if (count) {
        options.push({ key: key, count: count, filters: looser });
      }
    });
    return options.sort(function (first, second) {
      return second.count - first.count;
    });
  }

  // Service tags split by kind of help, in dictionary order: { legal: [...], community: [...] }.
  function serviceTagsByKind() {
    return {
      legal: Object.keys(LEGAL_SERVICE_LABELS),
      community: Object.keys(COMMUNITY_SERVICE_LABELS)
    };
  }

  window.SacDirectory = Object.freeze({
    helpTypeOf: helpTypeOf,
    serviceTagsByKind: serviceTagsByKind,
    visibleProviders: visibleProviders,
    readFilters: readFilters,
    writeFilters: writeFilters,
    readPage: readPage,
    writePage: writePage,
    paginate: paginate,
    nextFilterState: nextFilterState,
    groupByLocation: groupByLocation,
    hostnameOf: hostnameOf,
    phoneLink: phoneLink,
    directionsLink: directionsLink,
    wideLegalHelp: wideLegalHelp,
    relaxations: relaxations,
    formatDate: formatDate,
    monthYear: monthYear,
    missingFields: missingFields,
    readinessSummary: readinessSummary,
    filterProviders: filterProviders,
    facetCounts: facetCounts,
    rowModel: rowModel
  });
})();
