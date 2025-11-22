# MONA VPN — лендинг (статический)

Готовый одностраничный сайт: тёмный минималистичный стиль, RU/EN переключатель, тарифы, гайды, статус, FAQ, поддержка (Telegram), отдельные страницы политики/условий.

## Структура
- `index.html` — основной лендинг (все секции на 1 странице)
- `privacy.html` — Политика конфиденциальности
- `terms.html` — Условия использования
- `assets/styles.css` — стили
- `assets/script.js` — логика RU/EN и мелкая динамика (латентность)

## Настройка
1. Укажите ссылку на Telegram‑бота внизу `index.html`:
   ```html
   <script>
     window.MONA_CONFIG = { telegramBotUrl: 'https://t.me/monavpn_bot' };
   </script>
   ```
2. При необходимости исправьте цены/тексты прямо в `assets/script.js` (RU/EN словари) или статические подписи в `index.html`.
3. Секции «Гайды» сейчас ведут на `#`. Замените на ваши инструкции/статьи.

## Деплой
### Вариант A: GitHub Pages
1. Создайте репозиторий и скопируйте содержимое папки `mona-vpn/` в корень репозитория.
2. Закоммитьте и запушьте:
   ```bash
   git init
   git add .
   git commit -m "MONA VPN: initial"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
3. В GitHub → Settings → Pages: Source = Deploy from a branch, Branch = `main` / `(root)`.
4. Откройте выданный URL.

### Вариант B: Timeweb Cloud (VPS)
1. Скопируйте содержимое `mona-vpn/` на ваш сервер в директорию, обслуживаемую nginx (например, `/var/www/mona`).
2. Пример простого nginx-конфига:
   ```
   server {
     listen 80;
     server_name your-domain.tld;
     root /var/www/mona;
     index index.html;
     location / { try_files $uri $uri/ =404; }
   }
   ```
3. Перезапустите nginx: `sudo systemctl reload nginx`.

## Мультиязычность
Переключатель RU/EN в шапке. Тексты управляются через словари в `assets/script.js` (`RU`, `EN`).

## Юридика
- No-logs обозначено в футере и в `privacy.html`/`terms.html`.
- В футере — только бренд MONA.

## Подсказки
- Цвета: минимум красного/белого, тёмный фон, мягкие градиенты.
- Динамика без бэкенда: анимация латентности и статусы «ок» внутри страницы.



