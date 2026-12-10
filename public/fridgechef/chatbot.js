(() => {
  "use strict";

  const WELCOME_MESSAGE = "Hi! Welcome to FridgeChef. How can I help you today?";

  const QUICK_PROMPTS = [
    "What can I cook today?",
    "Reduce food waste",
    "Quick budget meals",
    "Spinach & paneer ideas"
  ];

  // The assistant answers through the site's own backend (RAG pipeline):
  // question -> embedding -> vector search over FridgeChef recipes -> AI answer.
  const CHAT_ENDPOINT = "/api/rag-chat";
  const CHAT_STORAGE_KEY = "fridgechef_chat_v1";
  const FRIDGE_STORAGE_KEYS = {
    INGREDIENTS: "fridgechef_ingredients_v1",
    PROFILE: "fridgechef_profile_v1"
  };
  const MAX_SAVED_MESSAGES = 60;

  const BOT_AVATAR_SVG = `<img src="/fridgechef/assets/food/chef-bot.svg" alt="" class="fc-bot-icon" width="22" height="22" aria-hidden="true" />`;

  function getFormattedTime() {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  function todayYMD() {
    const d = new Date();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${m}-${day}`;
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  // The user's real fridge and preferences, exactly as My Fridge and Profile store them.
  function readFridgeContext() {
    const ingredients = readJson(FRIDGE_STORAGE_KEYS.INGREDIENTS, []);
    const profile = readJson(FRIDGE_STORAGE_KEYS.PROFILE, null);
    const context = {
      fridge: (Array.isArray(ingredients) ? ingredients : [])
        .filter((item) => item && typeof item.name === "string" && item.name.trim())
        .slice(0, 150)
        .map((item) => {
          const entry = { name: String(item.name).trim().slice(0, 80) };
          if (item.category) entry.category = String(item.category).slice(0, 40);
          if (item.quantity !== undefined && item.quantity !== null && item.quantity !== "") {
            entry.quantity = String(item.quantity).slice(0, 20);
          }
          if (item.unit) entry.unit = String(item.unit).slice(0, 20);
          if (/^\d{4}-\d{2}-\d{2}$/.test(item.expiryDate || "")) entry.expiryDate = item.expiryDate;
          return entry;
        })
    };
    if (profile && typeof profile === "object") {
      const prefs = {};
      if (typeof profile.name === "string" && profile.name.trim()) prefs.name = profile.name.trim().slice(0, 60);
      if (typeof profile.diet === "string" && profile.diet.trim()) prefs.diet = profile.diet.trim().slice(0, 40);
      const servings = Number(profile.servings);
      if (Number.isFinite(servings) && servings >= 1 && servings <= 50) prefs.servings = servings;
      const budget = Number(profile.budget);
      if (Number.isFinite(budget) && budget >= 0 && budget <= 100000) prefs.budget = budget;
      context.profile = prefs;
    }
    return context;
  }

  function initChatbot() {
    const launcher = document.getElementById("fc-chat-launcher");
    const launcherDot = document.getElementById("fc-launcher-dot");
    const chatWindow = document.getElementById("fc-chat-window");
    const closeBtn = document.getElementById("fc-chat-close");
    const resetBtn = document.getElementById("fc-chat-reset");
    const messagesEl = document.getElementById("fc-chat-messages");
    const form = document.getElementById("fc-chat-form");
    const input = document.getElementById("fc-chat-input");
    const sendBtn = document.getElementById("fc-chat-send");

    if (!launcher || !chatWindow || !messagesEl || !form || !input || !sendBtn) {
      return;
    }

    let isOpen = false;
    let isTyping = false;
    let quickChipsEl = null;
    let requestToken = 0;
    let activeRequest = null;
    let conversationId = null;
    let savedMessages = [];

    function persistChat() {
      try {
        localStorage.setItem(
          CHAT_STORAGE_KEY,
          JSON.stringify({ conversationId, messages: savedMessages.slice(-MAX_SAVED_MESSAGES) })
        );
      } catch (err) {
        /* storage unavailable: chat still works for this visit */
      }
    }

    function rememberMessage(entry) {
      savedMessages.push(entry);
      persistChat();
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function updateSendButtonState() {
      sendBtn.disabled = isTyping || input.value.trim().length === 0;
    }

    function createMessageRow(sender, text, options = {}) {
      const row = document.createElement("div");
      row.className = `fc-msg-row ${sender === "user" ? "is-user" : "is-bot"}${options.isError ? " is-error" : ""}`;

      if (sender === "bot") {
        const avatar = document.createElement("div");
        avatar.className = "fc-msg-avatar";
        avatar.innerHTML = BOT_AVATAR_SVG;
        row.appendChild(avatar);
      }

      const content = document.createElement("div");
      content.className = "fc-msg-content";

      const bubble = document.createElement("div");
      bubble.className = "fc-msg-bubble";

      String(text)
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean)
        .forEach((block) => {
          const paragraph = document.createElement("p");
          paragraph.textContent = block;
          bubble.appendChild(paragraph);
        });
      if (options.isError) {
        bubble.setAttribute("role", "alert");
      }

      const time = document.createElement("span");
      time.className = "fc-msg-time";
      time.textContent = options.time || getFormattedTime();

      content.appendChild(bubble);

      const sources = Array.isArray(options.sources) ? options.sources : [];
      if (sources.length > 0) {
        const sourcesEl = document.createElement("div");
        sourcesEl.className = "fc-msg-sources";

        const label = document.createElement("span");
        label.className = "fc-msg-sources-label";
        label.textContent = "Sources";
        sourcesEl.appendChild(label);

        sources.forEach((source) => {
          const isRecipe = source.type === "recipe" && source.recipe_id !== null && source.recipe_id !== undefined;
          const chip = document.createElement(isRecipe ? "button" : "span");
          chip.className = "fc-source-chip";
          chip.textContent = source.title;
          if (isRecipe) {
            chip.type = "button";
            chip.dataset.recipeId = String(source.recipe_id);
            chip.title = `Open ${source.title}`;
          }
          sourcesEl.appendChild(chip);
        });
        content.appendChild(sourcesEl);
      }

      content.appendChild(time);
      row.appendChild(content);

      return row;
    }

    function createTypingRow() {
      const row = document.createElement("div");
      row.className = "fc-msg-row is-bot";
      row.id = "fc-typing-indicator";

      const avatar = document.createElement("div");
      avatar.className = "fc-msg-avatar";
      avatar.innerHTML = BOT_AVATAR_SVG;

      const content = document.createElement("div");
      content.className = "fc-msg-content";

      const bubble = document.createElement("div");
      bubble.className = "fc-typing-bubble";
      bubble.setAttribute("aria-label", "FridgeChef AI Assistant is typing");

      for (let i = 0; i < 3; i += 1) {
        const dot = document.createElement("span");
        dot.className = "fc-typing-dot";
        bubble.appendChild(dot);
      }

      content.appendChild(bubble);
      row.appendChild(avatar);
      row.appendChild(content);

      return row;
    }

    function removeTypingIndicator() {
      const existing = document.getElementById("fc-typing-indicator");
      if (existing) {
        existing.remove();
      }
    }

    function renderConversation() {
      isTyping = false;
      messagesEl.innerHTML = "";

      const divider = document.createElement("div");
      divider.className = "fc-date-divider";
      divider.textContent = "Today";
      messagesEl.appendChild(divider);

      messagesEl.appendChild(createMessageRow("bot", WELCOME_MESSAGE));

      quickChipsEl = document.createElement("div");
      quickChipsEl.className = "fc-quick-chips";
      QUICK_PROMPTS.forEach((promptText) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "fc-quick-chip";
        chip.textContent = promptText;
        chip.addEventListener("click", () => {
          sendMessage(promptText);
        });
        quickChipsEl.appendChild(chip);
      });
      quickChipsEl.hidden = savedMessages.length > 0;
      messagesEl.appendChild(quickChipsEl);

      savedMessages.forEach((entry) => {
        messagesEl.appendChild(
          createMessageRow(entry.sender, entry.text, {
            time: entry.time,
            sources: entry.sources,
            isError: entry.isError
          })
        );
      });

      updateSendButtonState();
      scrollToBottom();
    }

    function restoreChat() {
      const saved = readJson(CHAT_STORAGE_KEY, null);
      if (saved && typeof saved === "object") {
        if (typeof saved.conversationId === "string") conversationId = saved.conversationId;
        if (Array.isArray(saved.messages)) {
          savedMessages = saved.messages.filter(
            (m) => m && (m.sender === "user" || m.sender === "bot") && typeof m.text === "string"
          );
        }
      }
    }

    // "Start fresh chat": stop any pending answer, forget the history here and on the server.
    function clearChat() {
      requestToken += 1;
      if (activeRequest) {
        activeRequest.abort();
        activeRequest = null;
      }
      const previousId = conversationId;
      conversationId = null;
      savedMessages = [];
      try {
        localStorage.removeItem(CHAT_STORAGE_KEY);
      } catch (err) {
        /* ignore */
      }
      if (previousId) {
        fetch(`${CHAT_ENDPOINT}?conversation_id=${encodeURIComponent(previousId)}`, { method: "DELETE" }).catch(
          () => {}
        );
      }
      renderConversation();
    }

    function setOpenState(open) {
      isOpen = open;
      chatWindow.hidden = !open;
      launcher.classList.toggle("is-open", open);
      launcher.setAttribute("aria-expanded", String(open));
      launcher.setAttribute(
        "aria-label",
        open ? "Close FridgeChef AI Assistant" : "Open FridgeChef AI Assistant"
      );

      if (open) {
        if (launcherDot) {
          launcherDot.hidden = true;
        }
        scrollToBottom();
        setTimeout(() => {
          input.focus();
        }, 60);
      }
    }

    async function sendMessage(rawText) {
      const text = rawText.trim();
      if (isTyping) {
        return;
      }
      if (!text) {
        input.focus();
        return;
      }

      if (quickChipsEl) {
        quickChipsEl.hidden = true;
      }

      const userTime = getFormattedTime();
      messagesEl.appendChild(createMessageRow("user", text, { time: userTime }));
      rememberMessage({ sender: "user", text, time: userTime });
      input.value = "";
      isTyping = true;
      updateSendButtonState();
      removeTypingIndicator();
      messagesEl.appendChild(createTypingRow());
      scrollToBottom();

      const token = (requestToken += 1);
      const controller = new AbortController();
      activeRequest = controller;

      let reply = null;
      let errorText = "";

      try {
        const payload = { message: text, today: todayYMD(), ...readFridgeContext() };
        if (conversationId) {
          payload.conversation_id = conversationId;
        }

        const response = await fetch(CHAT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal
        });

        let data = null;
        try {
          data = await response.json();
        } catch (err) {
          data = null;
        }

        if (response.ok && data && data.success && typeof data.answer === "string") {
          reply = data;
        } else {
          errorText =
            (data && typeof data.error === "string" && data.error) ||
            "The AI Assistant could not answer right now. Please try again.";
        }
      } catch (err) {
        if (controller.signal.aborted) {
          return;
        }
        errorText = "Could not reach the AI Assistant. Please check your internet connection and try again.";
      }

      if (token !== requestToken) {
        return;
      }
      activeRequest = null;
      removeTypingIndicator();

      const botTime = getFormattedTime();
      if (reply) {
        if (typeof reply.conversation_id === "string") {
          conversationId = reply.conversation_id;
        }
        const sources = Array.isArray(reply.sources) ? reply.sources : [];
        messagesEl.appendChild(createMessageRow("bot", reply.answer, { time: botTime, sources }));
        rememberMessage({ sender: "bot", text: reply.answer, time: botTime, sources });
      } else {
        messagesEl.appendChild(createMessageRow("bot", errorText, { time: botTime, isError: true }));
        rememberMessage({ sender: "bot", text: errorText, time: botTime, isError: true });
      }

      isTyping = false;
      updateSendButtonState();
      scrollToBottom();
      if (isOpen) {
        input.focus();
      }
    }

    launcher.addEventListener("click", () => {
      setOpenState(!isOpen);
    });

    closeBtn?.addEventListener("click", () => {
      setOpenState(false);
    });

    resetBtn?.addEventListener("click", () => {
      clearChat();
      input.focus();
    });

    input.addEventListener("input", updateSendButtonState);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      sendMessage(input.value);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        setOpenState(false);
        launcher.focus();
      }
    });

    restoreChat();
    renderConversation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initChatbot);
  } else {
    initChatbot();
  }
})();
