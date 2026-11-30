(function () {
  const copy = {
    en: {
      skip: "Skip to content",
      navAbout: "About",
      navPreparing: "Preparing",
      navContact: "Contact",
      eyebrow: "Ohio limited liability company",
      headline: "Preparing for <span class=\"nowrap\">owner-operated</span> robotaxi service in Ohio",
      lead: "Jimmy Robotaxi LLC is an Ohio company formed to own Tesla Cybercab and other robotaxi vehicles, and to run them as a small owner fleet — when Tesla opens commercial or fleet sales, and when Ohio law allows paid driverless rides.",
      aboutTitle: "Who we are",
      about1: "Jimmy Robotaxi LLC is a single-member Ohio limited liability company, approved on November 20, 2026 (Entity Number 5719933). It is owned by Wanjie Li, who goes by Jimmy.",
      about2: "The company’s notice address is 915 W 21st Street, Los Angeles, California 90007.",
      prepTitle: "What we are preparing for",
      prep1: "The company was formed to hold and operate a small number of robotaxi vehicles in Ohio. That work depends on two things that are not yet in place: Tesla opening commercial or fleet sales of Cybercab vehicles, and Ohio authorizing paid driverless passenger service.",
      prep2: "We are also reviewing depot and charging arrangements in the Columbus, Ohio area, so that vehicles can be stored, charged, and maintained if and when operations become possible.",
      noteTitle: "A note on the current landscape",
      note1: "This site describes plans, not a service that is operating today. Jimmy Robotaxi LLC does not currently operate vehicles or carry passengers, and it has no announced partnership with Tesla or any other company.",
      note2: "Tesla has not published commercial Cybercab fleet or owner-network terms. Where personal Cybercab purchase invitations have been issued, they are limited to personal use. Tesla Robotaxi service has not been announced in Columbus.",
      note3: "Ohio has not enacted a law authorizing paid driverless passenger service. House Bill 1034, introduced on October 28, 2026, remains in committee.",
      contactTitle: "Contact",
      contact1: "For business inquiries, email <a href=\"mailto:Jimmy@Jimmyrobotaxi.com\">Jimmy@Jimmyrobotaxi.com</a>.",
      contact2: "This mailbox is active.",
      footer1: "© 2026 Jimmy Robotaxi LLC. Ohio Entity Number 5719933.",
      footer2: "915 W 21st St, Los Angeles, CA 90007",
    },
    zh: {
      skip: "跳到正文",
      navAbout: "关于我们",
      navPreparing: "筹备事项",
      navContact: "联系",
      eyebrow: "俄亥俄州有限责任公司",
      headline: "为在俄亥俄州以车主身份运营 Robotaxi 做准备",
      lead: "Jimmy Robotaxi LLC 是一家俄亥俄州公司，成立目的是在特斯拉开放商用或车队销售、且俄亥俄州法律允许收费无人驾驶载客之后，持有特斯拉 Cybercab 及其他 Robotaxi 车辆，并以小型车主车队的方式运营。",
      aboutTitle: "关于我们",
      about1: "Jimmy Robotaxi LLC 是一家一人有限责任公司，于 2026 年 11 月 20 日获批成立（实体编号 5719933），所在州为俄亥俄州。公司唯一成员及所有人为 <span class="nowrap">Wanjie Li</span>，平时称为 Jimmy。",
      about2: "公司通知地址为 915 W 21st Street, Los Angeles, California 90007。",
      prepTitle: "我们在准备什么",
      prep1: "公司成立的目的，是在俄亥俄州持有并运营少量 Robotaxi 车辆。这件事目前还取决于两个尚未具备的条件：特斯拉开放 Cybercab 的商用或车队销售，以及俄亥俄州立法允许收费的无人驾驶载客服务。",
      prep2: "我们也在了解哥伦布（Columbus, Ohio）一带的场站和充电安排，以便在运营成为可能时，车辆有地方停放、充电和维护。",
      noteTitle: "关于当前情况的说明",
      note1: "本网站介绍的是筹备中的计划，并不是已经在运营的服务。Jimmy Robotaxi LLC 目前并不运营车辆，也不载客，也没有与特斯拉或任何其他公司宣布过合作关系。",
      note2: "特斯拉尚未公布 Cybercab 的商用车队或车主网络条款。已经发出的个人购买邀请仅限个人使用。特斯拉尚未宣布在哥伦布开通 Robotaxi 服务。",
      note3: "俄亥俄州尚未通过允许收费无人驾驶载客的法律。众议院第 1034 号法案（House Bill 1034）于 2026 年 10 月 28 日提出，目前仍在委员会审议中。",
      contactTitle: "联系",
      contact1: "商务咨询请发送邮件至 <a href=\"mailto:Jimmy@Jimmyrobotaxi.com\">Jimmy@Jimmyrobotaxi.com</a>。",
      contact2: "此邮箱已开通。",
      footer1: "© 2026 Jimmy Robotaxi LLC。俄亥俄州实体编号 5719933。",
      footer2: "915 W 21st St, Los Angeles, CA 90007",
    },
  };

  const toggle = document.getElementById("lang-toggle");

  function setLang(lang) {
    const dict = copy[lang];
    const isZh = lang === "zh";
    document.documentElement.lang = isZh ? "zh-Hans" : "en";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      el.innerHTML = dict[key];
    });
    toggle.textContent = isZh ? "English" : "中文";
    toggle.setAttribute("aria-pressed", isZh ? "true" : "false");
    toggle.setAttribute("lang", isZh ? "en" : "zh-Hans");
    toggle.setAttribute("aria-label", isZh ? "Switch to English" : "切换到中文");
    try {
      localStorage.setItem("jr-lang", lang);
    } catch (e) {}
  }

  const saved = (function () {
    try {
      return localStorage.getItem("jr-lang");
    } catch (e) {
      return null;
    }
  })();

  if (saved === "zh" || saved === "en") {
    setLang(saved);
  } else {
    toggle.setAttribute("aria-label", "切换到中文");
  }

  toggle.addEventListener("click", function () {
    const next = document.documentElement.lang === "zh-Hans" ? "en" : "zh";
    setLang(next);
  });
})();
