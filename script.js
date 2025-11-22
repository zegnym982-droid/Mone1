(function(){
  const botUrl = (window.MONA_CONFIG && window.MONA_CONFIG.telegramBotUrl) || 'https://t.me/monavpn_bot';
  const ctas = ['ctaTop','ctaHero','ctaSupport'];
  ctas.forEach(id=>{const el=document.getElementById(id); if(el){el.href=botUrl;}});

  // Fake latency animation (no backend)
  const latencyValue = document.getElementById('latencyValue');
  function randomLatency(){return Math.round(18 + Math.random()*40)}
  function tick(){ if(latencyValue){ latencyValue.textContent = randomLatency()+ ' ms'; } }
  setInterval(tick, 2200);
  tick();

  // i18n RU/EN
  const RU = {
    'nav.tariffs':'Тарифы','nav.guides':'Гайды','nav.status':'Статус','nav.faq':'FAQ','nav.support':'Поддержка',
    'cta.connect':'Подключить','cta.viewPlans':'Смотреть тарифы',
    'hero.title':'VPN для жизни и работы: быстро и безопасно',
    'hero.subtitle':'MONA помогает обойти блокировки, сохраняя приватность и стабильную скорость.',
    'bullets.fast':'Высокая скорость','bullets.secure':'Шифрование и приватность','bullets.simple':'Просто подключить через Telegram',
    'status.allOk':'Все сервера работают стабильно','status.latency':'Средняя задержка','status.title':'Статус сети','status.subtitle':'Актуальное состояние серверов MONA',
    'features.speed.title':'Быстро','features.speed.text':'Оптимизированные сервера и современные протоколы обеспечивают стабильную скорость.',
    'features.security.title':'Безопасно','features.security.text':'Шифрование трафика и политика no-logs. Мы не храним пользовательские данные.',
    'features.simple.title':'Просто','features.simple.text':'Подключение и оплата через Telegram-бота. Ключи выдаются автоматически.',
    'tariffs.title':'Тарифы','tariffs.subtitle':'Простые и честные цены',
    'plans.month1':'1 месяц','plans.month3':'3 месяца','plans.month6':'6 месяцев',
    'plans.features.speed':'Высокая скорость','plans.features.devices':'До 5 устройств','plans.features.support':'Поддержка в Telegram',
    'price.1m':'150','price.3m':'360','price.6m':'660',
    'price.perMonth.1m':'150 ₽/мес','price.perMonth.3m':'120 ₽/мес','price.perMonth.6m':'110 ₽/мес',
    'price.discount.3m':'–20%','price.discount.6m':'–27%',
    'plan.emoji.3m':'🚕 3 месяца дешевле одной поездки на такси','plan.emoji.6m':'☕ 6 месяцев по цене двух капучино',
    'payment.note':'Оплата банковской картой и через СБП — в Telegram-боте.',
    'guides.title':'Гайды и настройка','guides.subtitle':'Инструкции для iOS, Android, Windows, macOS, Linux',
    'guides.ios':'iOS — как начать','guides.android':'Android — как начать','guides.windows':'Windows — как начать','guides.macos':'macOS — как начать','guides.linux':'Linux — как начать','guides.hint':'Ключи и инструкции автоматически придут после оплаты в Telegram‑боте.',
    'faq.subtitle':'Ответы на частые вопросы','faq.q1':'Как оплатить подписку?','faq.a1':'Через Telegram-бота банковской картой или СБП. После оплаты ключи выдаются автоматически.',
    'faq.q2':'На скольких устройствах можно использовать?','faq.a2':'До 5 устройств одновременно.',
    'faq.q3':'Вы храните логи?','faq.a3':'Нет. Действует no-logs политика, мы не храним пользовательские данные.',
    'faq.q4':'Есть ли приложения?','faq.a4':'Используйте рекомендуемые клиенты из гайдов для iOS/Android/Windows/macOS/Linux.',
    'support.title':'Поддержка','support.subtitle':'Связаться с нами в Telegram','support.cta':'Открыть Telegram',
    'footer.nologs':'No-logs политика. Мы не храним пользовательские данные.',
    'footer.brandOnly':'© MONA, 2025. Только бренд MONA.','footer.terms':'Условия использования','footer.privacy':'Политика конфиденциальности'
  };
  const EN = {
    'nav.tariffs':'Plans','nav.guides':'Guides','nav.status':'Status','nav.faq':'FAQ','nav.support':'Support',
    'cta.connect':'Get MONA','cta.viewPlans':'View plans',
    'hero.title':'VPN for life and work: fast and secure',
    'hero.subtitle':'MONA helps bypass blocks while keeping your privacy and speed.',
    'bullets.fast':'High speed','bullets.secure':'Encryption and privacy','bullets.simple':'Easy connect via Telegram',
    'status.allOk':'All servers are operating normally','status.latency':'Average latency','status.title':'Network status','status.subtitle':'Current MONA infrastructure health',
    'features.speed.title':'Fast','features.speed.text':'Optimized servers and modern protocols for stable speed.',
    'features.security.title':'Secure','features.security.text':'Traffic encryption and no-logs policy. We do not store user data.',
    'features.simple.title':'Simple','features.simple.text':'Pay and connect via Telegram bot. Keys are issued automatically.',
    'tariffs.title':'Plans','tariffs.subtitle':'Simple, honest pricing',
    'plans.month1':'1 month','plans.month3':'3 months','plans.month6':'6 months',
    'plans.features.speed':'High speed','plans.features.devices':'Up to 5 devices','plans.features.support':'Telegram support',
    'price.1m':'150','price.3m':'360','price.6m':'660',
    'price.perMonth.1m':'150 ₽/mo','price.perMonth.3m':'120 ₽/mo','price.perMonth.6m':'110 ₽/mo',
    'price.discount.3m':'–20%','price.discount.6m':'–27%',
    'plan.emoji.3m':'🚕 3 months cheaper than one taxi ride','plan.emoji.6m':'☕ 6 months for the price of two cappuccinos',
    'payment.note':'Pay by card or SBP — in Telegram bot.',
    'guides.title':'Guides & setup','guides.subtitle':'iOS, Android, Windows, macOS, Linux',
    'guides.ios':'iOS — getting started','guides.android':'Android — getting started','guides.windows':'Windows — getting started','guides.macos':'macOS — getting started','guides.linux':'Linux — getting started','guides.hint':'Keys and instructions arrive automatically after payment in the Telegram bot.',
    'faq.subtitle':'Answers to frequent questions','faq.q1':'How do I pay?','faq.a1':'Via Telegram bot using bank card or SBP. Keys are issued automatically after payment.',
    'faq.q2':'How many devices?','faq.a2':'Up to 5 devices simultaneously.',
    'faq.q3':'Do you keep logs?','faq.a3':'No. We have a strict no-logs policy and do not store user data.',
    'faq.q4':'Do you have apps?','faq.a4':'Use recommended clients from guides for iOS/Android/Windows/macOS/Linux.',
    'support.title':'Support','support.subtitle':'Contact us on Telegram','support.cta':'Open Telegram',
    'footer.nologs':'No-logs policy. We do not store user data.',
    'footer.brandOnly':'© MONA, 2025. Brand only.','footer.terms':'Terms of Use','footer.privacy':'Privacy Policy'
  };
  let current = 'RU';
  function applyDict(dict){
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(dict[key] !== undefined){ el.textContent = dict[key]; }
    });
    document.documentElement.lang = current.toLowerCase();
  }
  const langToggle = document.getElementById('langToggle');
  function setLang(lang){
    current = lang;
    if(current==='RU'){applyDict(RU); if(langToggle) langToggle.textContent='EN';}
    else {applyDict(EN); if(langToggle) langToggle.textContent='RU';}
  }
  if(langToggle){ langToggle.addEventListener('click',()=> setLang(current==='RU'?'EN':'RU')); }
  setLang('RU');
})();



