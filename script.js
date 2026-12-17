(function () {
  "use strict";

  const copy = {
    en: {
      skip: "Skip to content",
      navAbout: "About",
      navBusiness: "Business",
      navMilestones: "Milestones",
      navContact: "Contact",
      navLabel: "Primary",
      eyebrow: "Ohio limited liability company · Columbus, Ohio focus",
      headline: "Preparing for <span class=\"nowrap\">owner-operated</span> robotaxi service in Ohio",
      lead: "Jimmy Robotaxi LLC is an Ohio company formed to own Tesla Cybercab and other autonomous vehicles and to operate them as a small owner fleet, focused on Columbus, Ohio, once commercial vehicle sales open and Ohio law allows paid driverless rides.",
      aboutTitle: "Who we are",
      about1: "Jimmy Robotaxi LLC is a single-member Ohio limited liability company, approved by the Ohio Secretary of State on November 20, 2026 (Entity Number 5719933).",
      founder: "Founder: Jimmy",
      founderBio: "Jimmy founded the company to build a small, carefully managed autonomous vehicle fleet, and oversees its formation, banking, and partner discussions.",
      bizTitle: "Business overview",
      biz1: "The company plans an owner-operated model: it will own its vehicles directly and arrange their day-to-day operation, charging, and maintenance for commercial autonomous ride service in the Columbus, Ohio area.",
      bizOwnT: "Vehicle ownership",
      bizOwnD: "Vehicles will be purchased and held by the company as its own assets, with acquisitions phased as commercial availability and operating conditions allow.",
      bizDepotT: "Depot and charging readiness",
      bizDepotD: "We are reviewing depot and charging arrangements in the Columbus area so vehicles can be stored, charged, cleaned, and maintained.",
      bizOpsT: "Commercial fleet operations",
      bizOpsD: "Operations will depend on commercial financing, insurance, and the regulatory approvals required for paid driverless passenger service.",
      msTitle: "Milestones reached",
      ms1: "Ohio LLC formed and approved on November 20, 2026 (Ohio Secretary of State Entity #5719933).",
      ms2: "Federal Employer Identification Number (EIN) obtained.",
      ms3: "Mercury business banking account opened.",
      ms4: "Domain (jimmyrobotaxi.com) and company email (jimmy@jimmyrobotaxi.com) active.",
      nextTitle: "Next steps",
      next1: "Complete Tesla Business account onboarding.",
      next2: "Arrange commercial vehicle financing and insurance.",
      next3: "Develop depot and charging partnerships in Columbus.",
      next4: "Acquire vehicles when they become commercially available.",
      contactTitle: "Contact",
      contact1: "For business inquiries, email <a href=\"mailto:jimmy@jimmyrobotaxi.com\">jimmy@jimmyrobotaxi.com</a>.",
      contact2: "We welcome inquiries from fleet partners, depot and charging providers, commercial lenders, and insurers.",
      noteTitle: "Status and disclosures",
      note1: "This site describes plans, not a service operating today. Jimmy Robotaxi LLC does not currently operate vehicles or carry passengers, and it has no partnership with or endorsement from Tesla. As of November 2026, Ohio House Bill 1034, which addresses autonomous vehicles, remained in committee.",
      privTitle: "Privacy notice",
      priv1: "This website does not use analytics, advertising, or tracking cookies, and it does not ask for personal information. Your browser may store your language choice (English or Chinese) on your own device; it is not sent to us.",
      priv2: "If you email us, we use your message and contact details only to respond to your inquiry. Questions about privacy can be sent to <a href=\"mailto:jimmy@jimmyrobotaxi.com\">jimmy@jimmyrobotaxi.com</a>.",
      footer1: "© 2026 Jimmy Robotaxi LLC. Ohio limited liability company · Entity #5719933 · Columbus, Ohio focus.",
      footerPrivacy: "Privacy notice",
      nfTitle: "Page not found",
      nfText: "The page you are looking for does not exist or has moved.",
      nfBack: "Back to the homepage",
      docTitle: "Jimmy Robotaxi LLC",
      nfDocTitle: "Page not found · Jimmy Robotaxi LLC",
    },
    zh: {
      skip: "跳到正文",
      navAbout: "关于我们",
      navBusiness: "业务",
      navMilestones: "里程碑",
      navContact: "联系",
      navLabel: "主导航",
      eyebrow: "俄亥俄州有限责任公司 · 聚焦哥伦布（Columbus, Ohio）",
      headline: "为在俄亥俄州以车主身份运营 Robotaxi 做准备",
      lead: "Jimmy Robotaxi LLC 是一家俄亥俄州公司，成立目的是在商用车辆开放销售、且俄亥俄州法律允许收费无人驾驶载客之后，持有特斯拉 Cybercab 及其他自动驾驶车辆，并以小型车主车队的方式运营，业务聚焦哥伦布（Columbus, Ohio）。",
      aboutTitle: "关于我们",
      about1: "Jimmy Robotaxi LLC 是一家俄亥俄州一人有限责任公司，于 2026 年 11 月 20 日获俄亥俄州州务卿批准成立（实体编号 5719933）。",
      founder: "创始人：Jimmy",
      founderBio: "Jimmy 创立本公司，目标是打造一支规模小、管理审慎的自动驾驶车队，并负责公司设立、银行账户及合作洽谈等事务。",
      bizTitle: "业务概览",
      biz1: "公司计划采用车主自营模式：由公司直接持有车辆，并安排车辆的日常运营、充电与维护，在哥伦布（Columbus, Ohio）地区提供商业化自动驾驶出行服务。",
      bizOwnT: "车辆所有权",
      bizOwnD: "车辆将由公司购买并作为公司自有资产持有，并根据商业化供应情况和运营条件分阶段采购。",
      bizDepotT: "场站与充电准备",
      bizDepotD: "我们正在了解哥伦布一带的场站和充电安排，以便车辆有地方停放、充电、清洁和维护。",
      bizOpsT: "商业车队运营",
      bizOpsD: "正式运营将取决于商业融资、保险，以及开展收费无人驾驶载客服务所需的监管审批。",
      msTitle: "已完成的里程碑",
      ms1: "俄亥俄州有限责任公司于 2026 年 11 月 20 日成立并获批准（俄亥俄州州务卿实体编号 5719933）。",
      ms2: "已取得联邦雇主识别号（EIN）。",
      ms3: "已开立 Mercury 企业银行账户。",
      ms4: "域名（jimmyrobotaxi.com）和公司邮箱（jimmy@jimmyrobotaxi.com）已开通。",
      nextTitle: "下一步计划",
      next1: "完成特斯拉企业账户（Tesla Business）的注册开通。",
      next2: "安排商业车辆融资和保险。",
      next3: "推进哥伦布地区的场站与充电合作。",
      next4: "在车辆商业化供应后进行采购。",
      contactTitle: "联系",
      contact1: "商务咨询请发送邮件至 <a href=\"mailto:jimmy@jimmyrobotaxi.com\">jimmy@jimmyrobotaxi.com</a>。",
      contact2: "欢迎车队合作方、场站与充电服务商、商业贷款机构和保险公司与我们联系。",
      noteTitle: "现状与声明",
      note1: "本网站介绍的是筹备中的计划，并不是目前已经在运营的服务。Jimmy Robotaxi LLC 目前并不运营车辆，也不载客，与特斯拉之间不存在合作关系，也未获得特斯拉的认可或背书。截至 2026 年 11 月，俄亥俄州涉及自动驾驶车辆的第 1034 号众议院法案（House Bill 1034）仍在委员会审议中。",
      privTitle: "隐私声明",
      priv1: "本网站不使用网站分析、广告或跟踪 Cookie，也不会要求您提供个人信息。您的浏览器可能会在您自己的设备上保存您选择的语言（英文或中文），该信息不会发送给我们。",
      priv2: "如果您给我们发送邮件，我们仅会使用您的邮件内容和联系方式来回复您的询问。如有隐私方面的问题，请发送邮件至 <a href=\"mailto:jimmy@jimmyrobotaxi.com\">jimmy@jimmyrobotaxi.com</a>。",
      footer1: "© 2026 Jimmy Robotaxi LLC。俄亥俄州有限责任公司 · 实体编号 5719933 · 聚焦哥伦布（Columbus, Ohio）。",
      footerPrivacy: "隐私声明",
      nfTitle: "页面未找到",
      nfText: "您访问的页面不存在或已被移动。",
      nfBack: "返回首页",
      docTitle: "Jimmy Robotaxi LLC",
      nfDocTitle: "页面未找到 · Jimmy Robotaxi LLC",
    },
  };

  const toggle = document.getElementById("lang-toggle");
  if (!toggle) return;

  const isNotFound = document.body.hasAttribute("data-not-found");

  function setLang(lang) {
    const dict = copy[lang] || copy.en;
    const isZh = lang === "zh";
    document.documentElement.lang = isZh ? "zh-Hans" : "en";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-aria");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    const titleKey = isNotFound ? "nfDocTitle" : "docTitle";
    if (dict[titleKey]) document.title = dict[titleKey];

    toggle.textContent = isZh ? "English" : "中文";
    toggle.setAttribute("aria-pressed", isZh ? "true" : "false");
    toggle.setAttribute("lang", isZh ? "en" : "zh-Hans");
    toggle.setAttribute("aria-label", isZh ? "Switch to English" : "切换到中文");

    try {
      localStorage.setItem("jr-lang", lang);
    } catch (e) {}
  }

  let saved = null;
  try {
    saved = localStorage.getItem("jr-lang");
  } catch (e) {}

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
