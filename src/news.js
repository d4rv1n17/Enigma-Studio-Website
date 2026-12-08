// =========================================================
// Enigma Studio — news (home page shows the newest 4, news.html shows all).
// Newest first. To add a post, copy one block and change it.
//   id:    short name for the link to this post (news.html#id), latin letters and dashes
//   date:  'YYYY-MM-DD' (shows the day) or 'YYYY-MM' (month only)
//   tag:   'studio' | 'vof' | 'twins' | 'cube' | 'disk' | 'hub' | 'control'  (sets the colour)
//   image: a picture from assets/ (the -1280 versions load faster)
//   link:  where "Read more" leads (a page of the site or any URL)
//   title / text: one line per language — en, ru, ro, uk.
//   A missing language falls back to English.
// =========================================================
window.ENIGMA_NEWS = [
  {
    id: 'microsoft-store',
    date: '2026-12-08',
    tag: 'hub',
    image: 'assets/app/hub-banner-1280.webp',
    link: 'enigma-hub.html',
    title: {
      en: 'Our apps are now in Microsoft Store',
      ru: 'Наши приложения теперь в Microsoft Store',
      ro: 'Aplicațiile noastre sunt acum în Microsoft Store',
      uk: 'Наші застосунки тепер у Microsoft Store',
    },
    text: {
      en: 'Enigma Hub, Enigma Cube, Enigma Disk and Enigma Control are published in Microsoft Store. Install any of them in one click: the Store checks the app and keeps it up to date, with no installers to download and no Windows warnings. The code stays open on GitHub.',
      ru: 'Enigma Hub, Enigma Cube, Enigma Disk и Enigma Control опубликованы в Microsoft Store. Любое из них ставится в один клик: Store проверяет приложение и сам его обновляет, без скачивания установщиков и предупреждений Windows. Код по-прежнему открыт на GitHub.',
      ro: 'Enigma Hub, Enigma Cube, Enigma Disk și Enigma Control sunt publicate în Microsoft Store. Oricare dintre ele se instalează cu un clic: Store verifică aplicația și o actualizează singur, fără instalatoare de descărcat și fără avertismente Windows. Codul rămâne deschis pe GitHub.',
      uk: 'Enigma Hub, Enigma Cube, Enigma Disk і Enigma Control опубліковано в Microsoft Store. Будь-який із них встановлюється в один клік: Store перевіряє застосунок і сам його оновлює, без завантаження інсталяторів і попереджень Windows. Код і далі відкритий на GitHub.',
    },
  },
  {
    id: 'enigma-control',
    date: '2026-12-02',
    tag: 'control',
    image: 'assets/app/control-banner-1280.webp',
    link: 'enigma-control.html',
    title: {
      en: 'Meet Enigma Control: displays, sound and capture in one app',
      ru: 'Встречайте Enigma Control: экраны, звук и съёмка в одном приложении',
      ro: 'Faceți cunoștință cu Enigma Control: ecrane, sunet și captură într-o singură aplicație',
      uk: 'Зустрічайте Enigma Control: екрани, звук і зйомка в одному застосунку',
    },
    text: {
      en: 'Our new free Windows app: arrange and rotate displays, control sound for every app, take and mark up screenshots, copy text from the screen, record video with a replay buffer and keep a clipboard history. Scenarios switch your whole setup with one shortcut. Install it from Enigma Hub; the code is on GitHub.',
      ru: 'Наше новое бесплатное приложение для Windows: расставляйте и поворачивайте мониторы, управляйте звуком каждого приложения, делайте и размечайте скриншоты, копируйте текст с экрана, записывайте видео с буфером повтора и храните историю буфера обмена. Сценарии переключают всю настройку одной клавишей. Устанавливается через Enigma Hub, код открыт на GitHub.',
      ro: 'Noua noastră aplicație gratuită pentru Windows: aranjați și rotiți monitoarele, controlați sunetul fiecărei aplicații, faceți și adnotați capturi de ecran, copiați text de pe ecran, înregistrați video cu buffer de reluare și păstrați istoricul clipboardului. Scenariile schimbă toată configurația cu o singură tastă. Se instalează din Enigma Hub, codul este pe GitHub.',
      uk: 'Наш новий безкоштовний застосунок для Windows: розташовуйте й повертайте монітори, керуйте звуком кожного застосунку, робіть і розмічайте скриншоти, копіюйте текст з екрана, записуйте відео з буфером повтору й зберігайте історію буфера обміну. Сценарії перемикають усе налаштування однією клавішею. Встановлюється через Enigma Hub, код відкритий на GitHub.',
    },
  },
  {
    id: 'enigma-hub',
    date: '2026-11-21',
    tag: 'hub',
    image: 'assets/app/hub-banner-1280.webp',
    link: 'enigma-hub.html',
    title: {
      en: 'Meet Enigma Hub: all our apps in one place',
      ru: 'Встречайте Enigma Hub: все наши приложения в одном месте',
      ro: 'Faceți cunoștință cu Enigma Hub: toate aplicațiile noastre într-un singur loc',
      uk: 'Зустрічайте Enigma Hub: усі наші застосунки в одному місці',
    },
    text: {
      en: 'A free Windows launcher for the studio: install Enigma Cube and Enigma Disk in one click, get updates automatically, launch our games and read studio news. Every download is checked by its SHA-256, and the code is on GitHub.',
      ru: 'Бесплатный лаунчер студии для Windows: устанавливайте Enigma Cube и Enigma Disk в один клик, получайте обновления автоматически, запускайте наши игры и читайте новости студии. Каждая загрузка проверяется по SHA-256, а код открыт на GitHub.',
      ro: 'Un launcher gratuit al studioului pentru Windows: instalați Enigma Cube și Enigma Disk cu un clic, primiți actualizări automat, lansați jocurile noastre și citiți noutățile studioului. Fiecare descărcare este verificată după SHA-256, iar codul este pe GitHub.',
      uk: 'Безкоштовний лаунчер студії для Windows: встановлюйте Enigma Cube та Enigma Disk в один клік, отримуйте оновлення автоматично, запускайте наші ігри й читайте новини студії. Кожне завантаження перевіряється за SHA-256, а код відкритий на GitHub.',
    },
  },
  {
    id: 'enigma-disk-2',
    date: '2026-11-06',
    tag: 'disk',
    image: 'assets/app/disk-banner-1280.webp',
    link: 'enigma-disk.html#whats-new',
    title: {
      en: 'Enigma Disk 2.0: disk map, duplicates and folder history',
      ru: 'Enigma Disk 2.0: карта диска, дубликаты и история папок',
      ro: 'Enigma Disk 2.0: harta discului, duplicate și istoricul folderelor',
      uk: 'Enigma Disk 2.0: карта диска, дублікати та історія папок',
    },
    text: {
      en: 'The biggest update so far: a new interface, a map of the whole drive, file types, duplicate search by contents, folder history, HTML reports and notifications. The app now updates itself, and a portable version is available.',
      ru: 'Самое большое обновление: новый интерфейс, карта всего диска, типы файлов, поиск дубликатов по содержимому, история папок, HTML-отчёты и уведомления. Теперь приложение обновляется само, а ещё появилась портативная версия.',
      ro: 'Cea mai mare actualizare de până acum: interfață nouă, harta întregului disc, tipuri de fișiere, căutarea duplicatelor după conținut, istoricul folderelor, rapoarte HTML și notificări. Aplicația se actualizează singură și are acum și o versiune portabilă.',
      uk: 'Найбільше оновлення: новий інтерфейс, карта всього диска, типи файлів, пошук дублікатів за вмістом, історія папок, HTML-звіти та сповіщення. Тепер застосунок оновлюється сам, а ще з’явилася портативна версія.',
    },
  },
  {
    id: 'enigma-cube-3-2',
    date: '2026-11-03',
    tag: 'cube',
    image: 'assets/app/cube-banner-1280.webp',
    link: 'enigma-cube.html#whats-new',
    title: {
      en: 'Enigma Cube 3.2: smart cubes and live 3D',
      ru: 'Enigma Cube 3.2: смарт-кубы и живой 3D',
      ro: 'Enigma Cube 3.2: cuburi smart și 3D live',
      uk: 'Enigma Cube 3.2: смарт-куби та живий 3D',
    },
    text: {
      en: 'Connect a Giiker smart cube: the app checks the scramble, times the solve itself, helps you solve the cube step by step and replays every solve. Plus 3D notation for every puzzle, a new interface and automatic updates.',
      ru: 'Подключите смарт-куб Giiker: приложение проверит скрамбл, само засечёт время, поможет собрать куб шаг за шагом и покажет повтор каждой сборки. А ещё 3D-нотация для всех головоломок, новый интерфейс и автообновления.',
      ro: 'Conectați un cub smart Giiker: aplicația verifică amestecarea, cronometrează singură, vă ajută să rezolvați cubul pas cu pas și reia fiecare rezolvare. Plus notație 3D pentru fiecare puzzle, o interfață nouă și actualizări automate.',
      uk: 'Під’єднайте смарт-куб Giiker: застосунок перевірить скрембл, сам засіче час, допоможе зібрати куб крок за кроком і покаже повтор кожної зборки. А ще 3D-нотація для всіх головоломок, новий інтерфейс і автооновлення.',
    },
  },
  {
    id: 'last-signal',
    date: '2026-10-13',
    tag: 'vof',
    image: 'assets/lastsignal/banner-1280.webp',
    link: 'last-signal.html',
    title: {
      en: 'Last Signal: a browser prequel to Veil of Fear',
      ru: 'Last Signal: браузерный пролог к Veil of Fear',
      ro: 'Last Signal: un prolog Veil of Fear în browser',
      uk: 'Last Signal: браузерний пролог до Veil of Fear',
    },
    text: {
      en: 'A detective horror for two: one of you sits at the laptop of a missing girl, the other holds her notebook on a phone. The story leads straight to Episode 1. The prologue will be free.',
      ru: 'Детективный хоррор для двоих: один сидит за ноутбуком пропавшей девушки, второй держит её блокнот на телефоне. История ведёт прямо к Эпизоду I. Пролог будет бесплатным.',
      ro: 'Un horror polițist pentru doi: unul stă la laptopul unei fete dispărute, celălalt îi ține carnetul pe telefon. Povestea duce direct la Episodul 1. Prologul va fi gratuit.',
      uk: 'Детективний горор для двох: один сидить за ноутбуком зниклої дівчини, другий тримає її блокнот на телефоні. Історія веде просто до Епізоду I. Пролог буде безкоштовним.',
    },
  },
  {
    id: 'enigma-cube-3-1',
    date: '2026-10-09',
    tag: 'cube',
    image: 'assets/app/cube-banner-1280.webp',
    link: 'enigma-cube.html#whats-new',
    title: {
      en: 'Enigma Cube 3.1: a speedcubing school inside the timer',
      ru: 'Enigma Cube 3.1: школа спидкубинга внутри таймера',
      ro: 'Enigma Cube 3.1: o școală de speedcubing în cronometru',
      uk: 'Enigma Cube 3.1: школа спідкубінгу всередині таймера',
    },
    text: {
      en: 'Courses for all 14 WCA events, 342 algorithms with pictures, a smart trainer and 40 achievements. Version 3.1 opens any section in its own window and adds new lessons.',
      ru: 'Курсы по всем 14 дисциплинам WCA, 342 алгоритма с картинками, умный тренажёр и 40 достижений. Версия 3.1 открывает любой раздел в отдельном окне и добавляет новые уроки.',
      ro: 'Cursuri pentru toate cele 14 probe WCA, 342 de algoritmi cu imagini, un antrenor inteligent și 40 de realizări. Versiunea 3.1 deschide orice secțiune într-o fereastră separată și aduce lecții noi.',
      uk: 'Курси з усіх 14 дисциплін WCA, 342 алгоритми з картинками, розумний тренажер і 40 досягнень. Версія 3.1 відкриває будь-який розділ в окремому вікні й додає нові уроки.',
    },
  },
  {
    id: 'enigma-disk',
    date: '2026-10-09',
    tag: 'disk',
    image: 'assets/app/disk-banner-1280.webp',
    link: 'enigma-disk.html',
    title: {
      en: 'Meet Enigma Disk',
      ru: 'Встречайте Enigma Disk',
      ro: 'Faceți cunoștință cu Enigma Disk',
      uk: 'Зустрічайте Enigma Disk',
    },
    text: {
      en: 'Our new free app for Windows shows which folders grew this week and helps you clean up safely. As with all our apps, its source code is on GitHub.',
      ru: 'Наше новое бесплатное приложение для Windows показывает, какие папки выросли за неделю, и помогает безопасно освободить место. Как и у всех наших приложений, его код лежит на GitHub.',
      ro: 'Noua noastră aplicație gratuită pentru Windows arată ce foldere au crescut săptămâna aceasta și te ajută să faci curat în siguranță. Ca la toate aplicațiile noastre, codul este pe GitHub.',
      uk: 'Наш новий безкоштовний застосунок для Windows показує, які папки виросли за тиждень, і допомагає безпечно звільнити місце. Як і в усіх наших застосунків, його код є на GitHub.',
    },
  },
  {
    id: 'vof-mkultra',
    date: '2026-10',
    tag: 'vof',
    image: 'assets/art/game-banner-1280.webp',
    link: 'veil-of-fear.html',
    title: {
      en: 'Veil of Fear: based on real events',
      ru: 'Veil of Fear: основано на реальных событиях',
      ro: 'Veil of Fear: inspirat din evenimente reale',
      uk: 'Veil of Fear: засновано на реальних подіях',
    },
    text: {
      en: 'The first episode, He Never Left, is in development. The story draws on MKUltra, the CIA’s secret mind-control program of the 1950s–70s.',
      ru: 'Первый эпизод, He Never Left, в разработке. В основе сюжета — MKUltra, секретная программа ЦРУ по контролю сознания 1950–70-х годов.',
      ro: 'Primul episod, He Never Left, este în dezvoltare. Povestea pornește de la MKUltra, programul secret al CIA de control al minții din anii 1950–70.',
      uk: 'Перший епізод, He Never Left, у розробці. В основі сюжету — MKUltra, секретна програма ЦРУ з контролю свідомості 1950–70-х років.',
    },
  },
  {
    id: 'twins-update-app-store',
    date: '2026-10',
    tag: 'twins',
    image: 'assets/twins/banner-1280.webp',
    link: 'twins-hunt.html',
    title: {
      en: 'Twins’ Hunt: a big update and the App Store',
      ru: 'Twins’ Hunt: большое обновление и App Store',
      ro: 'Twins’ Hunt: o actualizare mare și App Store',
      uk: 'Twins’ Hunt: велике оновлення та App Store',
    },
    text: {
      en: 'More than 500 downloads on Google Play. Next up: a major update for all players and the release on iPhone and iPad.',
      ru: 'Больше 500 загрузок в Google Play. Дальше — крупное обновление для всех игроков и выход на iPhone и iPad.',
      ro: 'Peste 500 de descărcări pe Google Play. Urmează o actualizare majoră pentru toți jucătorii și lansarea pe iPhone și iPad.',
      uk: 'Понад 500 завантажень у Google Play. Далі — велике оновлення для всіх гравців і вихід на iPhone та iPad.',
    },
  },
  {
    id: 'new-website',
    date: '2026-10',
    tag: 'studio',
    image: 'assets/art/studio-desk-1280.webp',
    link: 'index.html#games',
    title: {
      en: 'Our new website is live',
      ru: 'Наш новый сайт открыт',
      ro: 'Noul nostru site este online',
      uk: 'Наш новий сайт відкрито',
    },
    text: {
      en: 'All our games and apps in one place: news, videos, screenshots and downloads, now in four languages.',
      ru: 'Все наши игры и приложения в одном месте: новости, видео, скриншоты и загрузки — теперь на четырёх языках.',
      ro: 'Toate jocurile și aplicațiile noastre într-un singur loc: noutăți, videoclipuri, capturi și descărcări, acum în patru limbi.',
      uk: 'Усі наші ігри та застосунки в одному місці: новини, відео, скриншоти й завантаження — тепер чотирма мовами.',
    },
  },
  {
    id: 'twins-hunt-release',
    date: '2023-09-25',
    tag: 'twins',
    image: 'assets/twins/banner-1280.webp',
    link: 'twins-hunt.html',
    title: {
      en: 'Twins’ Hunt is out on Android',
      ru: 'Twins’ Hunt вышла на Android',
      ro: 'Twins’ Hunt a apărut pe Android',
      uk: 'Twins’ Hunt вийшла на Android',
    },
    text: {
      en: 'The twins have locked you inside the school. Find the keys, fight the monsters and get out in three days. Free on Google Play.',
      ru: 'Близнецы заперли тебя в школе. Найди ключи, отбейся от монстров и выберись за три дня. Бесплатно в Google Play.',
      ro: 'Gemenii te-au încuiat în școală. Găsește cheile, luptă cu monștrii și ieși în trei zile. Gratuit pe Google Play.',
      uk: 'Близнюки замкнули тебе в школі. Знайди ключі, відбийся від монстрів і виберися за три дні. Безкоштовно в Google Play.',
    },
  },
  {
    id: 'enigma-cube-release',
    date: '2022-04-09',
    tag: 'cube',
    image: 'assets/app/cube-banner-1280.webp',
    link: 'enigma-cube.html',
    title: {
      en: 'Enigma Cube is out',
      ru: 'Вышел Enigma Cube',
      ro: 'Enigma Cube a fost lansat',
      uk: 'Вийшов Enigma Cube',
    },
    text: {
      en: 'A free speedcubing timer for Windows: WCA scrambles, inspection, averages and personal bests. Works offline.',
      ru: 'Бесплатный таймер для спидкубинга под Windows: скрамблы WCA, инспекция, средние и личные рекорды. Работает без интернета.',
      ro: 'Un cronometru gratuit de speedcubing pentru Windows: amestecări WCA, inspecție, medii și recorduri personale. Funcționează offline.',
      uk: 'Безкоштовний таймер для спідкубінгу під Windows: скрамбли WCA, інспекція, середні та особисті рекорди. Працює без інтернету.',
    },
  },
  {
    id: 'studio-founded',
    date: '2022-01',
    tag: 'studio',
    image: 'assets/art/studio-banner-1280.webp',
    link: 'index.html#about',
    title: {
      en: 'Enigma Studio is founded',
      ru: 'Основана Enigma Studio',
      ro: 'Se naște Enigma Studio',
      uk: 'Засновано Enigma Studio',
    },
    text: {
      en: 'A small team with a love for mystery and horror starts its first projects. The beginning of the enigma.',
      ru: 'Небольшая команда, влюблённая в тайны и хорроры, берётся за первые проекты. Так начинается загадка.',
      ro: 'O echipă mică, pasionată de mister și horror, își începe primele proiecte. Așa începe enigma.',
      uk: 'Невелика команда, закохана в таємниці та горор, береться за перші проєкти. Так починається загадка.',
    },
  },
];
