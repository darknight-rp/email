const mailbox = {
  inbox: [
    {
      from: "office@client.bg",
      subject: "Потвърждение за монтаж",
      preview: "Получихме офертата от Montage Cowboy и потвърждаваме часа.",
      time: "днес, 09:42",
      tag: "Входящо",
      body: "Здравейте, потвърждаваме заявката за монтаж и очакваме екипа на адреса в уговорения час. Моля изпратете финалната оферта от cowboy.bg."
    },
    {
      from: "supplier@tools.bg",
      subject: "Нови наличности за профили",
      preview: "Има наличност от заявените профили и крепежи.",
      time: "вчера, 17:10",
      tag: "Входящо",
      body: "Здравейте, заявените профили вече са налични. Можем да ги подготвим за взимане още днес."
    },
    {
      from: "support@cowboy.bg",
      subject: "Домейнът cowboy.bg е готов",
      preview: "MX, SPF, DKIM и DMARC записите са маркирани като активни.",
      time: "15 юни, 14:05",
      tag: "Система",
      body: "Системната проверка показва, че домейнът cowboy.bg е подготвен за брандирано изпращане и получаване на поща."
    }
  ],
  forwarded: [
    {
      from: "montage_cowboy@abv.bg",
      subject: "Препратено: запитване за монтаж",
      preview: "Това писмо е пристигнало първо в ABV и е показано тук като пренасочено.",
      time: "днес, 08:25",
      tag: "От ABV",
      body: "Оригиналното писмо е получено на montage_cowboy@abv.bg и е пренасочено към montage_cowboy@cowboy.bg. В реална система това става чрез forwarding в ABV или чрез POP/IMAP import."
    },
    {
      from: "customer@mail.bg",
      subject: "Препратено от ABV: снимки на обекта",
      preview: "Клиентът е изпратил снимките към стария адрес.",
      time: "вчера, 11:36",
      tag: "От ABV",
      body: "Получени са снимки и размери на обекта. Сайтът маркира писмото като пренасочено, за да е ясно, че е дошло от стария адрес."
    },
    {
      from: "notify@abv.bg",
      subject: "ABV синхронизация",
      preview: "Последната проверка на стария адрес е успешна.",
      time: "14 юни, 19:21",
      tag: "От ABV",
      body: "Демо статус: синхронизацията с montage_cowboy@abv.bg е успешна. За истинска връзка трябва достъп до ABV акаунта."
    }
  ],
  sent: [
    {
      from: "montage_cowboy@cowboy.bg",
      subject: "Оферта от Montage Cowboy",
      preview: "Изпратено с custom домейна и брандиран подпис.",
      time: "днес, 10:03",
      tag: "Изпратено",
      body: "Здравейте, изпращаме офертата от официалния адрес montage_cowboy@cowboy.bg. В края на всяко писмо автоматично се добавя логото и подписът на Cowboy Mail."
    },
    {
      from: "montage_cowboy@cowboy.bg",
      subject: "Потвърждение за час",
      preview: "Писмото е изпратено като cowboy.bg, не като ABV.",
      time: "вчера, 18:44",
      tag: "Изпратено",
      body: "Потвърждаваме часа за монтаж. Това демо показва как изглежда изходящо писмо с custom домейн и подпис."
    }
  ],
  drafts: [
    {
      from: "montage_cowboy@cowboy.bg",
      subject: "Чернова: договорка за оглед",
      preview: "Недовършен отговор към клиент.",
      time: "днес, 12:18",
      tag: "Чернова",
      body: "Здравейте, можем да направим оглед в удобен за Вас ден. Моля върнете удобен час."
    }
  ]
};

const folderNames = {
  inbox: "Входящи",
  forwarded: "От ABV",
  sent: "Изпратени",
  drafts: "Чернови"
};

const messagesEl = document.querySelector("#messages");
const folderTitle = document.querySelector("#folder-title");
const searchInput = document.querySelector("#search");
const modal = document.querySelector("#compose-modal");
let activeFolder = "inbox";
let activeIndex = 0;

function signatureHtml() {
  return `
    <div class="brand-card">
      <img src="assets/cowboy-mail-logo.png" alt="">
      <div>
        <strong>Montage Cowboy</strong>
        <span>montage_cowboy@cowboy.bg</span>
        <small>Изпратено през Cowboy Mail</small>
      </div>
    </div>
  `;
}

function renderMessages() {
  const term = searchInput.value.trim().toLowerCase();
  const messages = mailbox[activeFolder].filter((message) => {
    return [message.from, message.subject, message.preview, message.body]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });

  folderTitle.textContent = folderNames[activeFolder];
  messagesEl.innerHTML = messages.map((message, index) => `
    <button class="message-row ${index === activeIndex ? "active" : ""}" data-index="${index}">
      <span class="row-meta">
        <span>${message.from}</span>
        <time>${message.time}</time>
      </span>
      <strong>${message.subject}</strong>
      <p>${message.preview}</p>
    </button>
  `).join("");

  if (!messages.length) {
    messagesEl.innerHTML = `<button class="message-row active"><strong>Няма резултати</strong><p>Пробвай с друг текст за търсене.</p></button>`;
    document.querySelector("#message-view").classList.add("hidden");
    document.querySelector("#empty-state").classList.remove("hidden");
    return;
  }

  activeIndex = Math.min(activeIndex, messages.length - 1);
  renderMessage(messages[activeIndex]);
}

function renderMessage(message) {
  document.querySelector("#message-view").classList.remove("hidden");
  document.querySelector("#empty-state").classList.add("hidden");
  document.querySelector("#message-tag").textContent = message.tag;
  document.querySelector("#message-subject").textContent = message.subject;
  document.querySelector("#message-from").textContent = `От: ${message.from}`;
  document.querySelector("#message-time").textContent = message.time;
  document.querySelector("#message-body").innerHTML = `<p>${message.body}</p>${signatureHtml()}`;
}

document.querySelectorAll("[data-folder]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-folder]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFolder = button.dataset.folder;
    activeIndex = 0;
    renderMessages();
  });
});

messagesEl.addEventListener("click", (event) => {
  const row = event.target.closest(".message-row[data-index]");
  if (!row) return;
  activeIndex = Number(row.dataset.index);
  renderMessages();
});

searchInput.addEventListener("input", () => {
  activeIndex = 0;
  renderMessages();
});

document.querySelector("[data-compose]").addEventListener("click", () => modal.showModal());
document.querySelector("#refresh").addEventListener("click", renderMessages);

renderMessages();
