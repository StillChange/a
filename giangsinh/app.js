(function () {
  const cfg = window.GIANGSINH_CONFIG;
  const root = document.getElementById("gs-app");
  if (!cfg || !root) return;

  const slug = (root.getAttribute("data-booklet") || "").toLowerCase();
  const booklet = cfg.booklets[slug];
  if (!booklet) {
    root.innerHTML = '<div class="gs-card"><p>Không tìm thấy thông tin quyển sách.</p></div>';
    return;
  }

  // 8 quyển kể trọn câu chuyện Giáng Sinh, đúng thứ tự như trên bìa sách
  const CHAPTERS = {
    c1p1: ["Thiên sứ báo tin cho Ma-ri", "Lu-ca 1:26–38"],
    c1p2: ["Đường đến Bết-lê-hem", "Lu-ca 2:1–5"],
    c2p1: ["Bết-lê-hem không còn chỗ trọ", "Lu-ca 2:4–7"],
    c2p2: ["Hài Nhi trong máng cỏ", "Lu-ca 2:7"],
    c3p1: ["Những người chăn chiên", "Lu-ca 2:8"],
    c3p2: ["Các thiên sứ ca ngợi", "Lu-ca 2:13–14"],
    c4p1: ["Các nhà thông thái theo ngôi sao", "Ma-thi-ơ 2:1–11"],
    c4p2: ["Giáng Sinh hôm nay", "Giăng 3:16"]
  };
  const chapter = CHAPTERS[slug];

  const DIFFICULTY = ["Quá dễ", "Hơi dễ", "Vừa sức", "Hơi khó", "Quá khó"];
  const RULES = [
    "Đọc là hiểu ngay",
    "Đọc kỹ mới hiểu",
    "Hơi khó hiểu"
  ];
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const STAR_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.6 1.1 6.5L12 17.5l-5.8 3.1 1.1-6.5L2.6 9.5l6.5-.9z"/></svg>';

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", getComputedStyle(root).getPropertyValue("--night").trim() || "#101a2e");

  // layout: "wrap" (tự xuống dòng), "scale" (thang 5 mức, các ô bằng nhau), "col" (xếp dọc)
  function renderChoiceGroup(name, type, options, layout, labelId) {
    const cls = layout === "col" ? "gs-pills-col" : layout === "scale" ? "gs-pills gs-pills-scale" : "gs-pills";
    return (
      '<div class="' + cls + '" role="radiogroup" aria-labelledby="' + labelId + '">' +
      options
        .map(function (opt) {
          return (
            '<label class="gs-opt">' +
            '<input type="' + type + '" name="' + esc(name) + '" value="' + esc(opt) + '">' +
            "<span>" + esc(opt) + "</span>" +
            "</label>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function renderRatings() {
    return booklet.games
      .map(function (game, idx) {
        let starsHtml = "";
        for (let s = 1; s <= 5; s++) {
          starsHtml +=
            '<button type="button" class="gs-star-btn" data-game="' +
            idx +
            '" data-star="' +
            s +
            '" aria-label="' +
            esc(game) +
            " " +
            s +
            ' sao" aria-pressed="false">' + STAR_SVG + "</button>";
        }
        return (
          '<div class="gs-rate-game">' +
          '<p class="gs-rate-name">' + esc(game) + "</p>" +
          '<div class="gs-stars" role="group" aria-label="Chấm sao ' + esc(game) + '">' +
          starsHtml +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  const bonusThankYou = cfg.bonusUrl
    ? '<a class="gs-btn" href="' +
      esc(cfg.bonusUrl) +
      '" target="_blank" rel="noopener noreferrer">' +
      esc(cfg.bonusButtonText || "Tải 10 màn thưởng miễn phí") +
      "</a>"
    : "";

  root.innerHTML =
    '<header class="gs-hero">' +
      '<p class="gs-eyebrow">QUÀ SUY NGẪM GIÁNG SINH</p>' +
      "<h1><span>CHÚC MỪNG</span> <span>GIÁNG SINH!!</span></h1>" +
      '<p class="gs-code">' + esc(booklet.code) + "</p>" +
      (chapter ? '<p class="gs-chapter">' + (Object.keys(CHAPTERS).indexOf(slug) + 1) + "/8 · " + esc(chapter[0]) + " <span>(" + esc(chapter[1]) + ")</span></p>" : "") +
    "</header>" +

    '<form id="gs-form" class="gs-paper" novalidate>' +
      '<input class="gs-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +

      '<section class="gs-card" id="sec-rating">' +
        '<span class="gs-q-title"><b class="gs-num">1</b> Bạn chấm mấy sao cho từng game? <span class="gs-req">*</span></span>' +
        renderRatings() +
      "</section>" +

      '<section class="gs-card">' +
        '<span class="gs-q-title" id="gs-t-difficulty"><b class="gs-num">2</b> Bạn thấy độ khó thế nào?</span>' +
        renderChoiceGroup("difficulty", "radio", DIFFICULTY, "scale", "gs-t-difficulty") +
      "</section>" +

      '<section class="gs-card">' +
        '<span class="gs-q-title" id="gs-t-rules_clarity"><b class="gs-num">3</b> Bạn thấy luật chơi có dễ hiểu không?</span>' +
        renderChoiceGroup("rules_clarity", "radio", RULES, "col", "gs-t-rules_clarity") +
        '<div class="gs-expand" id="gs-rules-expand">' +
          '<textarea class="gs-textarea" id="gs-rules-note" name="rules_note" aria-label="Phần nào khó hiểu?" placeholder="Phần nào làm bạn thấy rối? Kể mình nghe nhé, để người chơi sau dễ hiểu hơn!"></textarea>' +
        "</div>" +
      "</section>" +

      '<section class="gs-card">' +
        '<label class="gs-q-title" for="gs-completed"><b class="gs-num">4</b> Bạn giải được khoảng bao nhiêu màn?</label>' +
        '<div class="gs-num-row">' +
          '<input class="gs-input gs-input-num" id="gs-completed" name="completed" type="number" inputmode="numeric" min="0" max="200">' +
          '<span class="gs-num-unit">màn</span>' +
        "</div>" +
      "</section>" +

      '<section class="gs-card">' +
        '<label class="gs-q-title" for="gs-age"><b class="gs-num">5</b> Bạn bao nhiêu tuổi?</label>' +
        '<div class="gs-num-row">' +
          '<input class="gs-input gs-input-num" id="gs-age" name="age_group" type="number" inputmode="numeric" min="4" max="100">' +
          '<span class="gs-num-unit">tuổi</span>' +
        "</div>" +
      "</section>" +

      '<section class="gs-card">' +
        '<label class="gs-q-title" for="gs-message"><b class="gs-num">6</b> Bạn muốn nhắn gì cho mình không?</label>' +
        '<textarea class="gs-textarea" id="gs-message" name="message" placeholder="Bất kỳ điều gì, hoặc bỏ qua cũng được nhé!"></textarea>' +
      "</section>" +

      '<div id="gs-error" class="gs-error" role="alert"></div>' +

      '<div class="gs-submit-wrap">' +
        '<button type="submit" id="gs-submit" class="gs-btn">Gửi đánh giá</button>' +
      "</div>" +
    "</form>" +

    '<section id="gs-thanks" class="gs-thanks" aria-live="polite">' +
      '<div class="gs-thanks-icon" aria-hidden="true"></div>' +
      "<h2>Cảm ơn bạn rất nhiều!</h2>" +
      "<p>Chúc bạn một mùa Giáng Sinh thật vui và ấm áp!</p>" +
      bonusThankYou +
      '<div class="gs-soon">' +
        "<h3>Bạn thích những câu đố này?</h3>" +
        '<img src="../covers.webp" width="1152" height="760" loading="lazy" alt="Bìa 5 cấp độ của bộ sách Đấu Trường Logic trong hộp quà">' +
        '<p class="gs-soon-num">15 quyển · 5 cấp độ · 12 game</p>' +
        "<p>Mình đang làm trọn bộ Đấu Trường Logic, dự kiến năm 2027.</p>" +
        (cfg.zaloUrl ? '<a class="gs-btn" href="' + esc(cfg.zaloUrl) + '" target="_blank" rel="noopener noreferrer">Vào nhóm Zalo để nhận tin</a>' : "") +
      "</div>" +
    "</section>";

  const form = document.getElementById("gs-form");
  const errorBox = document.getElementById("gs-error");
  const submitBtn = document.getElementById("gs-submit");
  const thanksBox = document.getElementById("gs-thanks");
  const rulesExpand = document.getElementById("gs-rules-expand");
  const rulesNote = document.getElementById("gs-rules-note");
  const messageBox = document.getElementById("gs-message");
  const submitWrap = form.querySelector(".gs-submit-wrap");

  const gameStars = [0, 0, 0];

  const submissionId =
    "gs-" +
    slug +
    "-" +
    Date.now().toString(36) +
    "-" +
    Math.random().toString(36).slice(2, 8);

  let isSubmitting = false;
  let isSubmitted = false;
  let hasAnonymousInput = false;
  let lastDraftSignature = "";
  let draftTimer = null;

  function updateStarsUI(gameIdx) {
    const val = gameStars[gameIdx];
    const btns = form.querySelectorAll('.gs-star-btn[data-game="' + gameIdx + '"]');
    btns.forEach(function (btn) {
      const s = Number(btn.getAttribute("data-star"));
      const active = s <= val;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(s === val));
    });
  }

  function getCheckedValue(name) {
    const el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }

  function buildPayload(isFinal) {
    const ratings = {
      "Nối Mạch": "",
      "Phân Hình": "",
      "Cắm Trại": "",
      "Xây Cầu": "",
      "Chuỗi Số": "",
      "Đặt Sao": "",
      "Bậc Số": ""
    };

    booklet.games.forEach(function (game, idx) {
      if (gameStars[idx] > 0) {
        ratings[game] = String(gameStars[idx]);
      }
    });

    const rulesChoice = getCheckedValue("rules_clarity");
    const extraRulesNote = rulesChoice === "Hơi khó hiểu" ? (rulesNote.value || "").trim() : "";
    const message = (messageBox.value || "").trim();

    return {
      submissionId: submissionId,
      status: isFinal ? "Đã gửi" : "Nháp",
      bookletCode: booklet.code,
      bookletSlug: slug,
      website: (form.querySelector('input[name="website"]').value || "").trim(),
      whoPlayed: "",
      ageGroup: (document.getElementById("gs-age").value || "").trim(),
      completed: (document.getElementById("gs-completed").value || "").trim(),
      ratings: ratings,
      difficulty: getCheckedValue("difficulty"),
      rulesClarity: rulesChoice,
      favoriteGame: "",
      buyIntent: "",
      fairPrice: "",
      feedback: [extraRulesNote && "Luật khó hiểu: " + extraRulesNote, message && "Lời nhắn: " + message].filter(Boolean).join(" | "),
      contact: "",
      thanksName: "",
      consent: ""
    };
  }

  function sendDraft(useBeacon) {
    if (!cfg.endpointUrl || isSubmitted || isSubmitting || !hasAnonymousInput) return;
    if (typeof navigator !== "undefined" && navigator.onLine === false) return;

    const payload = buildPayload(false);
    const sig = JSON.stringify(payload);
    if (sig === lastDraftSignature) return;
    lastDraftSignature = sig;

    if (useBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      try {
        const blob = new Blob([sig], { type: "text/plain;charset=utf-8" });
        navigator.sendBeacon(cfg.endpointUrl, blob);
        return;
      } catch (e) {
        // fall through to fetch
      }
    }

    fetch(cfg.endpointUrl, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: sig
    }).catch(function () {});
  }

  function scheduleDraftSave() {
    if (isSubmitted || isSubmitting) return;
    hasAnonymousInput = true;
    clearTimeout(draftTimer);
    draftTimer = setTimeout(function () {
      sendDraft(false);
    }, 2500);
  }

  form.addEventListener("click", function (e) {
    const btn = e.target.closest(".gs-star-btn");
    if (!btn) return;
    const gameIdx = Number(btn.getAttribute("data-game"));
    const starVal = Number(btn.getAttribute("data-star"));
    gameStars[gameIdx] = gameStars[gameIdx] === starVal ? 0 : starVal;
    updateStarsUI(gameIdx);
    clearError();
    scheduleDraftSave();
  });

  form.addEventListener("change", function (e) {
    const target = e.target;
    if (!target) return;

    if (target.name === "rules_clarity") {
      const show = target.value === "Hơi khó hiểu";
      rulesExpand.classList.toggle("is-visible", show);
      if (show) rulesNote.focus();
    }

    scheduleDraftSave();
  });

  form.addEventListener("input", function (e) {
    const target = e.target;
    if (!target) return;
    if (target.id === "gs-age" || target.id === "gs-completed" || target.id === "gs-rules-note" || target.id === "gs-message") {
      scheduleDraftSave();
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      clearTimeout(draftTimer);
      sendDraft(true);
    }
  });

  window.addEventListener("pagehide", function () {
    clearTimeout(draftTimer);
    sendDraft(true);
  });

  function showError(msg, focusEl) {
    // Đặt lời nhắc ngay tại câu cần sửa (nếu có), để người dùng nhìn thấy sau khi trang cuộn tới đó
    if (focusEl) focusEl.appendChild(errorBox);
    else form.insertBefore(errorBox, submitWrap);
    errorBox.textContent = msg;
    errorBox.classList.add("is-visible");
    if (focusEl && focusEl.scrollIntoView) {
      focusEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function clearError() {
    errorBox.textContent = "";
    errorBox.classList.remove("is-visible");
  }

  function showSuccess() {
    isSubmitted = true;
    clearTimeout(draftTimer);
    form.style.display = "none";
    thanksBox.classList.add("is-visible");
    thanksBox.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (isSubmitting || isSubmitted) return;
    clearError();

    const ratedStarCount = gameStars.filter(function (v) { return v > 0; }).length;
    if (ratedStarCount === 0) {
      showError(
        "Vui lòng chấm sao cho ít nhất 1 game trước khi gửi nhé.",
        document.getElementById("sec-rating")
      );
      return;
    }

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      showError("Điện thoại đang mất mạng. Vui lòng bật lại kết nối rồi bấm Gửi đánh giá nhé.");
      return;
    }

    if (!cfg.endpointUrl) {
      showError("Biểu mẫu đang được kết nối với bảng tổng hợp. Vui lòng thử lại sau ít phút.");
      return;
    }

    clearTimeout(draftTimer);
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi...";

    const payload = buildPayload(true);
    const body = JSON.stringify(payload);

    try {
      const res = await fetch(cfg.endpointUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: body,
        redirect: "follow"
      });

      if (!res.ok) {
        throw new Error("HTTP " + res.status);
      }

      const data = await res.json().catch(function () {
        return { ok: true };
      });

      if (data && data.ok === false) {
        throw new Error(data.error || "Server error");
      }

      showSuccess();
    } catch (err) {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Gửi đánh giá";
        showError("Mạng yếu hoặc bị ngắt. Vui lòng bấm Gửi đánh giá lại giúp mình nhé.");
        return;
      }

      try {
        await fetch(cfg.endpointUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: body
        });
        showSuccess();
      } catch (fallbackErr) {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Gửi đánh giá";
        showError("Mạng đang chập chờn. Câu trả lời của bạn vẫn còn nguyên — bấm Gửi đánh giá lại giúp mình nhé.");
      }
    }
  });
})();
