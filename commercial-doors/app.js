(function () {
  var CALENDLY_URL = "https://calendly.com/info-rotrepair/service-visit";
  var EMAIL = "info.rotrepair@gmail.com";

  var doorTypes = {
    storefront: {
      label: "Storefront Aluminum / Glass",
      scope: "Inspect the aluminum storefront leaf, pivots or hinges, threshold, latch, and closer so the opening swings, seals, and latches."
    },
    hollow: {
      label: "Commercial Hollow Metal / Entry Door",
      scope: "Check the hollow-metal or commercial entry slab, frame, hinge pockets, closer reinforcement, and latch alignment."
    },
    panic: {
      label: "Panic Bar & Exit Device",
      scope: "Diagnose the exit device, strike, dogging, closer speed, and door alignment as one opening so the door can exit and relatch."
    },
    closer: {
      label: "Door Closer / Hinge / Pivot",
      scope: "Inspect closer body, arm, valves, hinges or pivots, and sag so the door closes at a controlled speed and meets the latch."
    },
    locks: {
      label: "Locks / Latches / Weatherstripping",
      scope: "Inspect the latch or lock, strike, weatherstripping, and threshold so the door secures and the weather seal stays intact."
    }
  };

  var symptoms = {
    slamming: {
      label: "Slamming",
      scope: "A slamming door usually points to closer speed, lost hydraulic control, or hinge bind. We measure close and latch speed on site."
    },
    dragging: {
      label: "Dragging",
      scope: "Dragging often comes from sag, worn pivots or hinges, a high threshold, or a shifted storefront leaf. Alignment is checked before parts are recommended."
    },
    latch: {
      label: "Won't latch",
      scope: "A door that will not latch is checked at the strike, latch bolt, closer latch speed, and hinge or pivot wear."
    },
    panic: {
      label: "Broken panic bar",
      scope: "A damaged or sticking panic bar is inspected with the chassis, touchpad, latch, and strike so exit and relatch both work."
    },
    leaking: {
      label: "Leaking closer",
      scope: "Oil on the closer body, arm, or door face usually means the closer can no longer control the swing. Replacement is confirmed after inspection."
    },
    security: {
      label: "Security / code issue",
      scope: "If the opening does not secure, we check latch engagement, strike alignment, closer function, and weather gaps that affect the lockup."
    }
  };

  var urgencies = {
    sameDay: {
      label: "Same-Day Priority",
      note: "Same-day priority is requested when the opening is unsafe, unsecured, or blocking business. Calendar availability is confirmed on Calendly."
    },
    nextDay: {
      label: "Next-Day",
      note: "Next-day dispatch is a strong fit when the door still works but needs prompt commercial repair."
    },
    routine: {
      label: "Routine Maintenance",
      note: "Routine maintenance covers adjustment, wear items, and planned hardware work after the on-site estimate."
    }
  };

  var areas = {
    iowa: {
      state: "Iowa",
      cities: ["Sioux City", "Sergeant Bluff"],
      blurb: "Home base coverage for commercial pedestrian doors in Sioux City and Sergeant Bluff. Fast dispatch for storefronts, offices, clinics, restaurants, warehouses, and churches."
    },
    nebraska: {
      state: "Nebraska",
      cities: ["South Sioux City"],
      blurb: "Commercial door, closer, panic bar, and hardware service for South Sioux City properties just across the river from Sioux City."
    },
    southDakota: {
      state: "South Dakota",
      cities: ["Dakota Dunes", "North Sioux City"],
      blurb: "Tri-state commercial coverage for Dakota Dunes and North Sioux City offices, retail, clinics, and facility entries."
    }
  };

  var state = {
    doorType: "",
    symptom: "",
    urgency: "",
    step: 1
  };

  var navToggle = document.querySelector(".nav-toggle");
  var siteNav = document.getElementById("site-nav");
  var finder = document.getElementById("issue-finder");
  var scopeCard = document.getElementById("scope-card");
  var copyStatus = document.getElementById("copy-status");

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function closeMenu() {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  function setStep(step) {
    state.step = step;
    qsa(".finder-panel").forEach(function (panel) {
      panel.hidden = Number(panel.getAttribute("data-step")) !== step;
    });
    qsa(".finder-steps li").forEach(function (item, index) {
      item.classList.toggle("is-active", index + 1 === step);
      item.classList.toggle("is-done", index + 1 < step);
    });
  }

  function selectChoice(group, value) {
    state[group] = value;
    qsa('[data-group="' + group + '"]').forEach(function (btn) {
      btn.classList.toggle("is-selected", btn.getAttribute("data-value") === value);
      btn.setAttribute("aria-pressed", btn.getAttribute("data-value") === value ? "true" : "false");
    });
  }

  function summaryText() {
    var door = doorTypes[state.doorType];
    var symptom = symptoms[state.symptom];
    var urgency = urgencies[state.urgency];
    if (!door || !symptom || !urgency) return "";
    return [
      "Right On Time Repair commercial door visit",
      "Door type: " + door.label,
      "Symptom: " + symptom.label,
      "Urgency: " + urgency.label,
      "Starting dispatch: $125. On-site estimate before repair work.",
      "Scope: " + door.scope + " " + symptom.scope,
      "Book: " + CALENDLY_URL,
      "Email: " + EMAIL
    ].join("\n");
  }

  function renderScope() {
    var door = doorTypes[state.doorType];
    var symptom = symptoms[state.symptom];
    var urgency = urgencies[state.urgency];
    if (!door || !symptom || !urgency || !scopeCard) return;

    qs("[data-scope-door]", scopeCard).textContent = door.label;
    qs("[data-scope-symptom]", scopeCard).textContent = symptom.label;
    qs("[data-scope-urgency]", scopeCard).textContent = urgency.label;
    qs("[data-scope-copy]", scopeCard).textContent = door.scope + " " + symptom.scope + " " + urgency.note;
    qs("[data-scope-summary]", scopeCard).textContent = summaryText();
    scopeCard.hidden = false;
    if (copyStatus) copyStatus.textContent = "";
    scopeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function copySummary() {
    var text = summaryText();
    if (!text) return;

    function done(ok) {
      if (copyStatus) {
        copyStatus.textContent = ok
          ? "Summary copied. Paste it into the Calendly notes field."
          : "Select the summary below and copy it into the Calendly notes.";
      }
      if (!ok) {
        var summaryEl = document.querySelector("[data-scope-summary]");
        if (summaryEl) {
          var range = document.createRange();
          range.selectNodeContents(summaryEl);
          var selection = window.getSelection();
          selection.removeAllRanges();
          selection.addRange(range);
        }
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("aria-hidden", "true");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    done(ok);
  }

  function showArea(key) {
    var area = areas[key];
    if (!area) return;
    qsa("[data-area]").forEach(function (btn) {
      var selected = btn.getAttribute("data-area") === key;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
    });
    qsa("[data-area-panel]").forEach(function (panel) {
      panel.hidden = panel.getAttribute("data-area-panel") !== key;
    });
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    qsa("a", siteNav).forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  if (finder) {
    finder.addEventListener("click", function (event) {
      var choice = event.target.closest("[data-group]");
      if (choice) {
        selectChoice(choice.getAttribute("data-group"), choice.getAttribute("data-value"));
        return;
      }

      var next = event.target.closest("[data-next]");
      if (next) {
        if (state.step === 1 && !state.doorType) return;
        if (state.step === 2 && !state.symptom) return;
        if (state.step === 3 && !state.urgency) return;
        if (state.step < 3) setStep(state.step + 1);
        else renderScope();
        return;
      }

      var back = event.target.closest("[data-back]");
      if (back && state.step > 1) setStep(state.step - 1);
    });
  }

  var copyBtn = document.getElementById("copy-summary");
  if (copyBtn) copyBtn.addEventListener("click", copySummary);

  qsa("[data-area]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showArea(btn.getAttribute("data-area"));
    });
  });

  setStep(1);
  showArea("iowa");
})();
