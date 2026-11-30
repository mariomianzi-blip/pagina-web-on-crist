export type LanguageCode =
  | 'pt'
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'it'
  | 'nl'
  | 'pl'
  | 'ro'
  | 'ru'
  | 'uk'
  | 'el'
  | 'tr'
  | 'ar'
  | 'sw'
  | 'hi'
  | 'id'
  | 'tl'
  | 'zh'
  | 'zh-TW'
  | 'ja'
  | 'ko'
  | 'vi';

export interface TranslationStrings {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
  pageTitle: string;
  metaDescription: string;
  tagline: string;
  description: string;
  downloadApk: string;
  pendingReleaseNotice: string;
  downloadStartedNotice: string;
  specsLabel: string;
  versionLabel: string;
  sizeLabel: string;
  compatibilityLabel: string;
  pendingReleaseValue: string;
  androidCompatibilityDefault: string;
  privacyPolicy: string;
  contact: string;
  privacyTitle: string;
  privacyParagraph1: string;
  privacyParagraph2: string;
  privacyParagraph3: string;
  contactTitle: string;
  contactIntro: string;
  supportEmailLabel: string;
  contactSafetyNote: string;
  close: string;
  closeDialogAria: string;
  selectLanguageAria: string;
  searchLanguagePlaceholder: string;
  noLanguageFound: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  pt: {
    code: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    dir: 'ltr',
    pageTitle: 'ChristLives — Download Oficial do APK Android',
    metaDescription:
      'Baixe gratuitamente o APK oficial do ChristLives para Android. Encontre. Converse. Compartilhe Cristo. Conecte-se com cristãos do mundo todo por meio de conversas de vídeo aleatórias.',
    tagline: 'Encontre. Converse. Compartilhe Cristo.',
    description:
      'Conecte-se com cristãos do mundo todo por meio de conversas de vídeo aleatórias.',
    downloadApk: 'BAIXAR APK',
    pendingReleaseNotice:
      'O APK oficial do ChristLives para Android ainda não foi publicado. O download começará aqui automaticamente assim que a URL do pacote oficial for configurada.',
    downloadStartedNotice: 'O download do APK oficial do ChristLives foi iniciado.',
    specsLabel: 'Especificações do pacote Android',
    versionLabel: 'Versão',
    sizeLabel: 'Tamanho',
    compatibilityLabel: 'Compatibilidade',
    pendingReleaseValue: 'Em breve',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Política de Privacidade',
    contact: 'Contato',
    privacyTitle: 'Política de Privacidade',
    privacyParagraph1:
      'Este site serve exclusivamente como página oficial de distribuição do pacote do aplicativo Android ChristLives (APK).',
    privacyParagraph2:
      'Não exigimos cadastro, cookies de rastreamento ou coleta de dados pessoais para visualizar esta página ou baixar o instalador oficial para Android.',
    privacyParagraph3:
      'Ao optar por baixar o APK, sua solicitação vai diretamente para o servidor oficial configurado. As práticas de privacidade das conversas de vídeo ao vivo dentro do app ChristLives são apresentadas no próprio aplicativo antes do uso.',
    contactTitle: 'Contato ChristLives',
    contactIntro:
      'Para dúvidas sobre o lançamento oficial do APK Android do ChristLives, verificação de integridade ou ajuda na instalação, entre em contato com nossa equipe por e-mail:',
    supportEmailLabel: 'E-mail de Suporte Oficial',
    contactSafetyNote:
      'Instale apenas pacotes APK do ChristLives baixados diretamente dos links oficiais de distribuição do ChristLives.',
    close: 'Fechar',
    closeDialogAria: 'Fechar janela',
    selectLanguageAria: 'Selecionar idioma',
    searchLanguagePlaceholder: 'Buscar idioma...',
    noLanguageFound: 'Nenhum idioma encontrado.',
  },
  en: {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    dir: 'ltr',
    pageTitle: 'ChristLives — Official Android APK Download',
    metaDescription:
      'Download the official ChristLives Android APK for free. Meet. Talk. Share Christ. Connect with Christians worldwide through random video conversations.',
    tagline: 'Meet. Talk. Share Christ.',
    description: 'Connect with Christians worldwide through random video conversations.',
    downloadApk: 'DOWNLOAD APK',
    pendingReleaseNotice:
      'The official ChristLives Android APK is not yet published. Download will begin automatically here once the release package URL is configured.',
    downloadStartedNotice: 'Your download of the official ChristLives APK has started.',
    specsLabel: 'Android package specifications',
    versionLabel: 'Version',
    sizeLabel: 'File Size',
    compatibilityLabel: 'Compatibility',
    pendingReleaseValue: 'Pending release',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Privacy Policy',
    contact: 'Contact',
    privacyTitle: 'Privacy Policy',
    privacyParagraph1:
      'This website serves solely as the official distribution page for the ChristLives Android application package (APK).',
    privacyParagraph2:
      'We do not require registration, tracking cookies, or personal data collection to view this page or download the official Android installer.',
    privacyParagraph3:
      'When you choose to download the APK, your request goes directly to the configured official release host. Privacy practices governing live video conversations inside the ChristLives Android app are presented within the application prior to use.',
    contactTitle: 'Contact ChristLives',
    contactIntro:
      'For questions regarding the official ChristLives Android APK release, checksum verification, or installation assistance, reach our team directly by email:',
    supportEmailLabel: 'Official Support Email',
    contactSafetyNote:
      'Only install ChristLives APK packages downloaded directly from official ChristLives distribution links.',
    close: 'Close',
    closeDialogAria: 'Close dialog',
    selectLanguageAria: 'Select language',
    searchLanguagePlaceholder: 'Search language...',
    noLanguageFound: 'No language found.',
  },
  es: {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    dir: 'ltr',
    pageTitle: 'ChristLives — Descarga Oficial del APK Android',
    metaDescription:
      'Descarga gratis el APK oficial de ChristLives para Android. Conoce. Habla. Comparte a Cristo. Conéctate con cristianos de todo el mundo mediante videollamadas aleatorias.',
    tagline: 'Conoce. Habla. Comparte a Cristo.',
    description:
      'Conéctate con cristianos de todo el mundo a través de videollamadas aleatorias.',
    downloadApk: 'DESCARGAR APK',
    pendingReleaseNotice:
      'El APK oficial de ChristLives para Android aún no ha sido publicado. La descarga comenzará aquí automáticamente cuando se configure la URL oficial.',
    downloadStartedNotice: 'Tu descarga del APK oficial de ChristLives ha comenzado.',
    specsLabel: 'Especificaciones del paquete Android',
    versionLabel: 'Versión',
    sizeLabel: 'Tamaño',
    compatibilityLabel: 'Compatibilidad',
    pendingReleaseValue: 'Próximamente',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Política de Privacidad',
    contact: 'Contacto',
    privacyTitle: 'Política de Privacidad',
    privacyParagraph1:
      'Este sitio web funciona únicamente como la página oficial de distribución del paquete de la aplicación Android ChristLives (APK).',
    privacyParagraph2:
      'No requerimos registro, cookies de rastreo ni recopilación de datos personales para ver esta página o descargar el instalador oficial de Android.',
    privacyParagraph3:
      'Cuando decides descargar el APK, tu solicitud se dirige directamente al servidor oficial configurado. Las prácticas de privacidad sobre las videollamadas en vivo dentro de la app ChristLives se muestran dentro de la aplicación antes de usarla.',
    contactTitle: 'Contacto ChristLives',
    contactIntro:
      'Para consultas sobre el lanzamiento oficial del APK de ChristLives para Android, verificación o ayuda con la instalación, escribe a nuestro equipo por correo electrónico:',
    supportEmailLabel: 'Correo Oficial de Soporte',
    contactSafetyNote:
      'Instala únicamente paquetes APK de ChristLives descargados directamente desde enlaces oficiales de distribución de ChristLives.',
    close: 'Cerrar',
    closeDialogAria: 'Cerrar ventana',
    selectLanguageAria: 'Seleccionar idioma',
    searchLanguagePlaceholder: 'Buscar idioma...',
    noLanguageFound: 'No se encontró ningún idioma.',
  },
  fr: {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    dir: 'ltr',
    pageTitle: 'ChristLives — Téléchargement Officiel de l’APK Android',
    metaDescription:
      'Téléchargez gratuitement l’APK officiel ChristLives pour Android. Rencontrez. Parlez. Partagez le Christ. Connectez-vous avec des chrétiens du monde entier par vidéo.',
    tagline: 'Rencontrez. Parlez. Partagez le Christ.',
    description:
      'Connectez-vous avec des chrétiens du monde entier grâce à des conversations vidéo aléatoires.',
    downloadApk: 'TÉLÉCHARGER APK',
    pendingReleaseNotice:
      'L’APK officiel Android de ChristLives n’est pas encore publié. Le téléchargement démarrera ici dès que l’URL officielle sera configurée.',
    downloadStartedNotice: 'Le téléchargement de l’APK officiel ChristLives a commencé.',
    specsLabel: 'Spécifications du paquet Android',
    versionLabel: 'Version',
    sizeLabel: 'Taille',
    compatibilityLabel: 'Compatibilité',
    pendingReleaseValue: 'Bientôt disponible',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Confidentialité',
    contact: 'Contact',
    privacyTitle: 'Politique de Confidentialité',
    privacyParagraph1:
      'Ce site web sert uniquement de page officielle de distribution pour le fichier d’installation Android ChristLives (APK).',
    privacyParagraph2:
      'Nous n’exigeons aucune inscription, aucun cookie de suivi et aucune collecte de données personnelles pour consulter cette page ou télécharger l’APK officiel.',
    privacyParagraph3:
      'Lorsque vous téléchargez l’APK, votre requête est envoyée directement à l’hébergeur officiel configuré. Les règles de confidentialité des appels vidéo en direct sont présentées dans l’application ChristLives avant utilisation.',
    contactTitle: 'Contacter ChristLives',
    contactIntro:
      'Pour toute question concernant la version officielle de l’APK Android ChristLives ou l’installation, contactez notre équipe par e-mail :',
    supportEmailLabel: 'E-mail de Support Officiel',
    contactSafetyNote:
      'Installez uniquement les fichiers APK ChristLives téléchargés directement depuis les liens officiels de ChristLives.',
    close: 'Fermer',
    closeDialogAria: 'Fermer la fenêtre',
    selectLanguageAria: 'Choisir la langue',
    searchLanguagePlaceholder: 'Rechercher une langue...',
    noLanguageFound: 'Aucune langue trouvée.',
  },
  de: {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    dir: 'ltr',
    pageTitle: 'ChristLives — Offizieller Android-APK-Download',
    metaDescription:
      'Lade die offizielle ChristLives Android-APK kostenlos herunter. Begegnen. Sprechen. Christus teilen. Verbinde dich per zufälligem Videochat mit Christen weltweit.',
    tagline: 'Begegnen. Sprechen. Christus teilen.',
    description:
      'Verbinde dich mit Christen weltweit über zufällige Videogespräche.',
    downloadApk: 'APK HERUNTERLADEN',
    pendingReleaseNotice:
      'Die offizielle ChristLives Android-APK wurde noch nicht veröffentlicht. Der Download startet hier automatisch, sobald die offizielle Paket-URL konfiguriert ist.',
    downloadStartedNotice: 'Der Download der offiziellen ChristLives APK hat begonnen.',
    specsLabel: 'Android-Paketinformationen',
    versionLabel: 'Version',
    sizeLabel: 'Dateigröße',
    compatibilityLabel: 'Kompatibilität',
    pendingReleaseValue: 'Demnächst',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Datenschutz',
    contact: 'Kontakt',
    privacyTitle: 'Datenschutzerklärung',
    privacyParagraph1:
      'Diese Website dient ausschließlich als offizielle Vertriebsseite für das ChristLives Android-Anwendungspaket (APK).',
    privacyParagraph2:
      'Für den Besuch dieser Seite oder den Download des offiziellen Android-Installers sind weder Registrierung noch Tracking-Cookies erforderlich.',
    privacyParagraph3:
      'Beim Download der APK wird Ihre Anfrage direkt an den konfigurierten offiziellen Release-Server gesendet. Datenschutzhinweise zu Live-Videogesprächen werden direkt in der ChristLives App angezeigt.',
    contactTitle: 'ChristLives Kontakt',
    contactIntro:
      'Bei Fragen zur offiziellen ChristLives Android-APK oder zur Installation erreichen Sie unser Team direkt per E-Mail:',
    supportEmailLabel: 'Offizielle Support-E-Mail',
    contactSafetyNote:
      'Installieren Sie nur ChristLives APK-Pakete, die direkt über offizielle ChristLives-Links heruntergeladen wurden.',
    close: 'Schließen',
    closeDialogAria: 'Dialog schließen',
    selectLanguageAria: 'Sprache auswählen',
    searchLanguagePlaceholder: 'Sprache suchen...',
    noLanguageFound: 'Keine Sprache gefunden.',
  },
  it: {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    dir: 'ltr',
    pageTitle: 'ChristLives — Download Ufficiale APK Android',
    metaDescription:
      'Scarica gratuitamente l’APK ufficiale di ChristLives per Android. Incontra. Parla. Condividi Cristo. Connettiti con cristiani in tutto il mondo tramite videochiamate casuali.',
    tagline: 'Incontra. Parla. Condividi Cristo.',
    description:
      'Connettiti con cristiani in tutto il mondo attraverso conversazioni video casuali.',
    downloadApk: 'SCARICA APK',
    pendingReleaseNotice:
      'L’APK ufficiale di ChristLives per Android non è ancora stato pubblicato. Il download inizierà qui automaticamente non appena sarà configurato l’URL ufficiale.',
    downloadStartedNotice: 'Il download dell’APK ufficiale di ChristLives è iniziato.',
    specsLabel: 'Specifiche del pacchetto Android',
    versionLabel: 'Versione',
    sizeLabel: 'Dimensione',
    compatibilityLabel: 'Compatibilità',
    pendingReleaseValue: 'In arrivo',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Privacy Policy',
    contact: 'Contatti',
    privacyTitle: 'Informativa sulla Privacy',
    privacyParagraph1:
      'Questo sito funge esclusivamente da pagina ufficiale di distribuzione per il pacchetto Android ChristLives (APK).',
    privacyParagraph2:
      'Non richiediamo registrazione, cookie di tracciamento o raccolta di dati personali per visitare questa pagina o scaricare il file ufficiale.',
    privacyParagraph3:
      'Quando scegli di scaricare l’APK, la richiesta viene inviata direttamente al server ufficiale configurato. Le norme sulla privacy per le videochiamate sono indicate all’interno dell’app ChristLives.',
    contactTitle: 'Contatta ChristLives',
    contactIntro:
      'Per domande sulla versione ufficiale dell’APK Android ChristLives o assistenza per l’installazione, scrivi al nostro team via e-mail:',
    supportEmailLabel: 'Email di Supporto Ufficiale',
    contactSafetyNote:
      'Installa solo pacchetti APK ChristLives scaricati direttamente dai link ufficiali ChristLives.',
    close: 'Chiudi',
    closeDialogAria: 'Chiudi finestra',
    selectLanguageAria: 'Seleziona lingua',
    searchLanguagePlaceholder: 'Cerca lingua...',
    noLanguageFound: 'Nessuna lingua trovata.',
  },
  nl: {
    code: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    dir: 'ltr',
    pageTitle: 'ChristLives — Officiële Android APK Download',
    metaDescription:
      'Download gratis de officiële ChristLives Android APK. Ontmoet. Praat. Deel Christus. Verbind met christenen wereldwijd via willekeurige videogesprekken.',
    tagline: 'Ontmoet. Praat. Deel Christus.',
    description:
      'Verbind met christenen wereldwijd via willekeurige videogesprekken.',
    downloadApk: 'DOWNLOAD APK',
    pendingReleaseNotice:
      'De officiële ChristLives Android APK is nog niet gepubliceerd. De download start hier zodra de officiële link is geconfigureerd.',
    downloadStartedNotice: 'De download van de officiële ChristLives APK is gestart.',
    specsLabel: 'Specificaties Android-pakket',
    versionLabel: 'Versie',
    sizeLabel: 'Bestandsgrootte',
    compatibilityLabel: 'Compatibiliteit',
    pendingReleaseValue: 'Binnenkort',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Privacybeleid',
    contact: 'Contact',
    privacyTitle: 'Privacybeleid',
    privacyParagraph1:
      'Deze website dient uitsluitend als officiële distributiepagina voor het ChristLives Android-apppakket (APK).',
    privacyParagraph2:
      'Wij vereisen geen registratie, trackingcookies of persoonlijke gegevens om deze pagina te bekijken of de officiële APK te downloaden.',
    privacyParagraph3:
      'Wanneer u de APK downloadt, gaat uw verzoek rechtstreeks naar de geconfigureerde officiële releasehost. Het privacybeleid voor videogesprekken wordt in de ChristLives-app getoond.',
    contactTitle: 'Contact ChristLives',
    contactIntro:
      'Voor vragen over de officiële ChristLives Android APK-release of installatiehulp kunt u ons team rechtstreeks mailen:',
    supportEmailLabel: 'Officieel Ondersteuningsadres',
    contactSafetyNote:
      'Installeer alleen ChristLives APK-pakketten die rechtstreeks via officiële ChristLives-links zijn gedownload.',
    close: 'Sluiten',
    closeDialogAria: 'Venster sluiten',
    selectLanguageAria: 'Taal kiezen',
    searchLanguagePlaceholder: 'Taal zoeken...',
    noLanguageFound: 'Geen taal gevonden.',
  },
  pl: {
    code: 'pl',
    nativeName: 'Polski',
    englishName: 'Polish',
    dir: 'ltr',
    pageTitle: 'ChristLives — Oficjalne pobieranie APK na Androida',
    metaDescription:
      'Pobierz za darmo oficjalny plik APK ChristLives na Androida. Spotkaj. Rozmawiaj. Dziel się Chrystusem. Łącz się z chrześcijanami na całym świecie przez losowe rozmowy wideo.',
    tagline: 'Spotkaj. Rozmawiaj. Dziel się Chrystusem.',
    description:
      'Łącz się z chrześcijanami na całym świecie poprzez losowe rozmowy wideo.',
    downloadApk: 'POBIERZ APK',
    pendingReleaseNotice:
      'Oficjalny plik APK ChristLives na Androida nie został jeszcze opublikowany. Pobieranie rozpocznie się tutaj automatycznie po skonfigurowaniu adresu wydania.',
    downloadStartedNotice: 'Rozpoczęto pobieranie oficjalnego pliku ChristLives APK.',
    specsLabel: 'Specyfikacja pakietu Android',
    versionLabel: 'Wersja',
    sizeLabel: 'Rozmiar',
    compatibilityLabel: 'Zgodność',
    pendingReleaseValue: 'Wkrótce',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Polityka prywatności',
    contact: 'Kontakt',
    privacyTitle: 'Polityka prywatności',
    privacyParagraph1:
      'Ta strona służy wyłącznie jako oficjalna strona dystrybucji pakietu aplikacji ChristLives na system Android (APK).',
    privacyParagraph2:
      'Nie wymagamy rejestracji, plików cookie śledzących ani podawania danych osobowych do przeglądania strony lub pobierania instalatora.',
    privacyParagraph3:
      'Po kliknięciu pobierania żądanie trafia bezpośrednio do oficjalnego serwera wydań. Zasady prywatności dotyczące rozmów wideo są dostępne w samej aplikacji ChristLives.',
    contactTitle: 'Kontakt z ChristLives',
    contactIntro:
      'W sprawach dotyczących oficjalnego wydania APK ChristLives lub pomocy w instalacji napisz do naszego zespołu:',
    supportEmailLabel: 'Oficjalny e-mail wsparcia',
    contactSafetyNote:
      'Instaluj wyłącznie pakiety ChristLives APK pobrane bezpośrednio z oficjalnych linków ChristLives.',
    close: 'Zamknij',
    closeDialogAria: 'Zamknij okno',
    selectLanguageAria: 'Wybierz język',
    searchLanguagePlaceholder: 'Szukaj języka...',
    noLanguageFound: 'Nie znaleziono języka.',
  },
  ro: {
    code: 'ro',
    nativeName: 'Română',
    englishName: 'Romanian',
    dir: 'ltr',
    pageTitle: 'ChristLives — Descărcare Oficială APK Android',
    metaDescription:
      'Descarcă gratuit APK-ul oficial ChristLives pentru Android. Întâlnește. Vorbește. Împărtășește-L pe Hristos. Conectează-te cu creștini din toată lumea prin apeluri video aleatorii.',
    tagline: 'Întâlnește. Vorbește. Împărtășește-L pe Hristos.',
    description:
      'Conectează-te cu creștini din întreaga lume prin conversații video aleatorii.',
    downloadApk: 'DESCARCĂ APK',
    pendingReleaseNotice:
      'APK-ul oficial ChristLives pentru Android nu a fost încă publicat. Descărcarea va începe aici automat după configurarea adresei oficiale.',
    downloadStartedNotice: 'Descărcarea APK-ului oficial ChristLives a început.',
    specsLabel: 'Specificații pachet Android',
    versionLabel: 'Versiune',
    sizeLabel: 'Dimensiune',
    compatibilityLabel: 'Compatibilitate',
    pendingReleaseValue: 'În curând',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Confidențialitate',
    contact: 'Contact',
    privacyTitle: 'Politica de Confidențialitate',
    privacyParagraph1:
      'Acest site servește exclusiv drept pagină oficială de distribuție a pachetului Android ChristLives (APK).',
    privacyParagraph2:
      'Nu solicităm înregistrare, cookie-uri de urmărire sau date personale pentru a vizita această pagină ori a descărca pachetul oficial.',
    privacyParagraph3:
      'Când descarci APK-ul, cererea merge direct către serverul oficial configurat. Politica de confidențialitate pentru apelurile video este prezentată în aplicația ChristLives.',
    contactTitle: 'Contact ChristLives',
    contactIntro:
      'Pentru întrebări despre versiunea oficială ChristLives Android APK sau asistență la instalare, scrie echipei noastre pe e-mail:',
    supportEmailLabel: 'E-mail Oficial de Suport',
    contactSafetyNote:
      'Instalează doar pachete APK ChristLives descărcate direct din linkurile oficiale ChristLives.',
    close: 'Închide',
    closeDialogAria: 'Închide fereastra',
    selectLanguageAria: 'Selectează limba',
    searchLanguagePlaceholder: 'Caută limba...',
    noLanguageFound: 'Nicio limbă găsită.',
  },
  ru: {
    code: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    dir: 'ltr',
    pageTitle: 'ChristLives — Официальная загрузка Android APK',
    metaDescription:
      'Скачайте официальный Android APK ChristLives бесплатно. Встречайтесь. Общайтесь. Делитесь Христом. Общайтесь с христианами по всему миру через случайные видеозвонки.',
    tagline: 'Встречайтесь. Общайтесь. Делитесь Христом.',
    description:
      'Общайтесь с христианами по всему миру через случайные видеоразговоры.',
    downloadApk: 'СКАЧАТЬ APK',
    pendingReleaseNotice:
      'Официальный файл ChristLives Android APK ещё не опубликован. Загрузка начнётся автоматически после настройки официальной ссылки.',
    downloadStartedNotice: 'Загрузка официального APK ChristLives началась.',
    specsLabel: 'Характеристики Android-пакета',
    versionLabel: 'Версия',
    sizeLabel: 'Размер',
    compatibilityLabel: 'Совместимость',
    pendingReleaseValue: 'Скоро выйдет',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Конфиденциальность',
    contact: 'Контакты',
    privacyTitle: 'Политика конфиденциальности',
    privacyParagraph1:
      'Этот сайт служит исключительно официальной страницей распространения Android-пакета приложения ChristLives (APK).',
    privacyParagraph2:
      'Мы не требуем регистрации, отслеживающих файлов cookie или сбора персональных данных для просмотра страницы и загрузки официального APK.',
    privacyParagraph3:
      'При загрузке APK запрос отправляется напрямую на настроенный официальный сервер. Условия конфиденциальности видеочатов представлены внутри самого приложения ChristLives.',
    contactTitle: 'Связаться с ChristLives',
    contactIntro:
      'По вопросам официального релиза ChristLives Android APK или помощи с установкой пишите нашей команде по электронной почте:',
    supportEmailLabel: 'Официальная почта поддержки',
    contactSafetyNote:
      'Устанавливайте только те файлы ChristLives APK, которые загружены напрямую по официальным ссылкам ChristLives.',
    close: 'Закрыть',
    closeDialogAria: 'Закрыть окно',
    selectLanguageAria: 'Выбрать язык',
    searchLanguagePlaceholder: 'Поиск языка...',
    noLanguageFound: 'Язык не найден.',
  },
  uk: {
    code: 'uk',
    nativeName: 'Українська',
    englishName: 'Ukrainian',
    dir: 'ltr',
    pageTitle: 'ChristLives — Офіційне завантаження Android APK',
    metaDescription:
      'Завантажте офіційний Android APK ChristLives безкоштовно. Зустрічайтеся. Спілкуйтеся. Діліться Христом. Спілкуйтеся з християнами по всьому світу через випадкові відеорозмови.',
    tagline: 'Зустрічайтеся. Спілкуйтеся. Діліться Христом.',
    description:
      'Спілкуйтеся з християнами по всьому світу через випадкові відеорозмови.',
    downloadApk: 'ЗАВАНТАЖИТИ APK',
    pendingReleaseNotice:
      'Офіційний файл ChristLives Android APK ще не опубліковано. Завантаження почнеться автоматично після налаштування офіційного посилання.',
    downloadStartedNotice: 'Завантаження офіційного APK ChristLives розпочалося.',
    specsLabel: 'Характеристики Android-пакета',
    versionLabel: 'Версія',
    sizeLabel: 'Розмір',
    compatibilityLabel: 'Сумісність',
    pendingReleaseValue: 'Незабаром',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Конфіденційність',
    contact: 'Контакти',
    privacyTitle: 'Політика конфіденційності',
    privacyParagraph1:
      'Цей вебсайт є виключно офіційною сторінкою розповсюдження інсталяційного пакета Android ChristLives (APK).',
    privacyParagraph2:
      'Ми не вимагаємо реєстрації, файлів cookie відстеження чи персональних даних для перегляду сторінки або завантаження офіційного APK.',
    privacyParagraph3:
      'Під час завантаження запит спрямовується безпосередньо на налаштований офіційний сервер. Політика конфіденційності відеорозмов наведена всередині додатка ChristLives.',
    contactTitle: 'Зв’язатися з ChristLives',
    contactIntro:
      'Щодо офіційного випуску ChristLives Android APK або допомоги з встановленням звертайтеся до нашої команди електронною поштою:',
    supportEmailLabel: 'Офіційна пошта підтримки',
    contactSafetyNote:
      'Встановлюйте лише пакети ChristLives APK, завантажені безпосередньо з офіційних посилань ChristLives.',
    close: 'Закрити',
    closeDialogAria: 'Закрити вікно',
    selectLanguageAria: 'Вибрати мову',
    searchLanguagePlaceholder: 'Пошук мови...',
    noLanguageFound: 'Мову не знайдено.',
  },
  el: {
    code: 'el',
    nativeName: 'Ελληνικά',
    englishName: 'Greek',
    dir: 'ltr',
    pageTitle: 'ChristLives — Επίσημη Λήψη Android APK',
    metaDescription:
      'Κατεβάστε δωρεάν το επίσημο APK του ChristLives για Android. Γνωριστείτε. Μιλήστε. Μοιραστείτε τον Χριστό. Συνδεθείτε με χριστιανούς παγκοσμίως μέσω τυχαίων βιντεοκλήσεων.',
    tagline: 'Γνωριστείτε. Μιλήστε. Μοιραστείτε τον Χριστό.',
    description:
      'Συνδεθείτε με χριστιανούς σε όλο τον κόσμο μέσα από τυχαίες βιντεοσυνομιλίες.',
    downloadApk: 'ΛΗΨΗ APK',
    pendingReleaseNotice:
      'Το επίσημο ChristLives Android APK δεν έχει δημοσιευτεί ακόμα. Η λήψη θα ξεκινήσει αυτόματα μόλις ρυθμιστεί ο επίσημος σύνδεσμος.',
    downloadStartedNotice: 'Η λήψη του επίσημου ChristLives APK ξεκίνησε.',
    specsLabel: 'Προδιαγραφές πακέτου Android',
    versionLabel: 'Έκδοση',
    sizeLabel: 'Μέγεθος',
    compatibilityLabel: 'Συμβατότητα',
    pendingReleaseValue: 'Σύντομα διαθέσιμο',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Απόρρητο',
    contact: 'Επικοινωνία',
    privacyTitle: 'Πολιτική Απορρήτου',
    privacyParagraph1:
      'Αυτός ο ιστότοπος λειτουργεί αποκλειστικά ως επίσημη σελίδα διανομής για το πακέτο Android του ChristLives (APK).',
    privacyParagraph2:
      'Δεν απαιτούμε εγγραφή, cookies παρακολούθησης ή προσωπικά δεδομένα για την προβολή της σελίδας ή τη λήψη του επίσημου αρχείου.',
    privacyParagraph3:
      'Όταν επιλέγετε λήψη του APK, το αίτημά σας μεταβαίνει απευθείας στον επίσημο διακομιστή έκδοσης. Οι όροι απορρήτου των βιντεοκλήσεων παρουσιάζονται μέσα στην εφαρμογή ChristLives.',
    contactTitle: 'Επικοινωνία με ChristLives',
    contactIntro:
      'Για ερωτήσεις σχετικά με την επίσημη έκδοση του ChristLives Android APK ή βοήθεια εγκατάστασης, επικοινωνήστε μαζί μας μέσω email:',
    supportEmailLabel: 'Επίσημο Email Υποστήριξης',
    contactSafetyNote:
      'Εγκαθιστάτε μόνο πακέτα ChristLives APK που κατεβάζετε απευθείας από τους επίσημους συνδέσμους ChristLives.',
    close: 'Κλείσιμο',
    closeDialogAria: 'Κλείσιμο παραθύρου',
    selectLanguageAria: 'Επιλογή γλώσσας',
    searchLanguagePlaceholder: 'Αναζήτηση γλώσσας...',
    noLanguageFound: 'Δεν βρέθηκε γλώσσα.',
  },
  tr: {
    code: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    dir: 'ltr',
    pageTitle: 'ChristLives — Resmi Android APK İndirme',
    metaDescription:
      'Resmi ChristLives Android APK dosyasını ücretsiz indirin. Tanış. Konuş. Mesih’i Paylaş. Rastgele görüntülü sohbetlerle dünyadaki Hristiyanlarla bağlantı kur.',
    tagline: 'Tanış. Konuş. Mesih’i Paylaş.',
    description:
      'Rastgele görüntülü sohbetler aracılığıyla dünya genelindeki Hristiyanlarla bağlantı kurun.',
    downloadApk: 'APK İNDİR',
    pendingReleaseNotice:
      'Resmi ChristLives Android APK henüz yayınlanmadı. Resmi paket bağlantısı yapılandırıldığında indirme otomatik olarak burada başlayacaktır.',
    downloadStartedNotice: 'Resmi ChristLives APK indirme işlemi başladı.',
    specsLabel: 'Android paket özellikleri',
    versionLabel: 'Sürüm',
    sizeLabel: 'Dosya Boyutu',
    compatibilityLabel: 'Uyumluluk',
    pendingReleaseValue: 'Yakında',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Gizlilik Politikası',
    contact: 'İletişim',
    privacyTitle: 'Gizlilik Politikası',
    privacyParagraph1:
      'Bu web sitesi yalnızca resmi ChristLives Android uygulama paketinin (APK) dağıtım sayfası olarak hizmet vermektedir.',
    privacyParagraph2:
      'Bu sayfayı görüntülemek veya resmi Android yükleyicisini indirmek için kayıt, takip çerezi veya kişisel veri toplama gerektirmiyoruz.',
    privacyParagraph3:
      'APK indirmeyi seçtiğinizde isteğiniz doğrudan yapılandırılmış resmi yayın sunucusuna iletilir. Canlı görüntülü görüşmelerin gizlilik ilkeleri ChristLives uygulamasının içinde sunulur.',
    contactTitle: 'ChristLives İletişim',
    contactIntro:
      'Resmi ChristLives Android APK sürümü veya kurulum desteği ile ilgili sorularınız için ekibimize e-posta ile ulaşabilirsiniz:',
    supportEmailLabel: 'Resmi Destek E-postası',
    contactSafetyNote:
      'Yalnızca resmi ChristLives dağıtım bağlantılarından doğrudan indirilen ChristLives APK paketlerini yükleyin.',
    close: 'Kapat',
    closeDialogAria: 'Pencereyi kapat',
    selectLanguageAria: 'Dil seçin',
    searchLanguagePlaceholder: 'Dil ara...',
    noLanguageFound: 'Dil bulunamadı.',
  },
  ar: {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    dir: 'rtl',
    pageTitle: 'ChristLives — التنزيل الرسمي لملف Android APK',
    metaDescription:
      'قم بتنزيل ملف APK الرسمي لتطبيق ChristLives على أندرويد مجاناً. تعرّف. تحدّث. شارك المسيح. تواصل مع المسيحيين حول العالم عبر محادثات الفيديو العشوائية.',
    tagline: 'تعرّف. تحدّث. شارك المسيح.',
    description: 'تواصل مع المسيحيين حول العالم عبر محادثات فيديو عشوائية.',
    downloadApk: 'تنزيل APK',
    pendingReleaseNotice:
      'لم يتم نشر ملف APK الرسمي لتطبيق ChristLives بعد. سيبدأ التنزيل هنا تلقائياً فور إعداد رابط الإصدار الرسمي.',
    downloadStartedNotice: 'بدأ تنزيل ملف ChristLives APK الرسمي.',
    specsLabel: 'مواصفات حزمة أندرويد',
    versionLabel: 'الإصدار',
    sizeLabel: 'الحجم',
    compatibilityLabel: 'التوافق',
    pendingReleaseValue: 'قريباً',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'سياسة الخصوصية',
    contact: 'اتصل بنا',
    privacyTitle: 'سياسة الخصوصية',
    privacyParagraph1:
      'يعمل هذا الموقع حصرياً كصفحة توزيع رسمية لحزمة تطبيق ChristLives على نظام أندرويد (APK).',
    privacyParagraph2:
      'لا نطلب التسجيل أو ملفات تعريف ارتباط التتبع أو جمع البيانات الشخصية لعرض هذه الصفحة أو تنزيل المثبّت الرسمي.',
    privacyParagraph3:
      'عند اختيار تنزيل ملف APK، يتجه طلبك مباشرةً إلى خادم الإصدار الرسمي المعتمد. يتم عرض سياسات الخصوصية لمحادثات الفيديو المباشرة داخل تطبيق ChristLives قبل الاستخدام.',
    contactTitle: 'التواصل مع ChristLives',
    contactIntro:
      'للاستفسارات حول الإصدار الرسمي من تطبيق ChristLives على أندرويد أو المساعدة في التثبيت، تواصل مع فريقنا عبر البريد الإلكتروني:',
    supportEmailLabel: 'البريد الرسمي للدعم',
    contactSafetyNote:
      'قم بتثبيت حزم ChristLives APK التي تم تنزيلها مباشرة من الروابط الرسمية لـ ChristLives فقط.',
    close: 'إغلاق',
    closeDialogAria: 'إغلاق النافذة',
    selectLanguageAria: 'اختر اللغة',
    searchLanguagePlaceholder: 'ابحث عن لغة...',
    noLanguageFound: 'لم يتم العثور على لغة.',
  },
  sw: {
    code: 'sw',
    nativeName: 'Kiswahili',
    englishName: 'Swahili',
    dir: 'ltr',
    pageTitle: 'ChristLives — Upakuaji Rasmi wa APK ya Android',
    metaDescription:
      'Pakua APK rasmi ya ChristLives kwa Android bure. Kutana. Zungumza. Shiriki Kristo. Ungana na Wakristo duniani kote kupitia mazungumzo ya video ya nasibu.',
    tagline: 'Kutana. Zungumza. Shiriki Kristo.',
    description:
      'Ungana na Wakristo duniani kote kupitia mazungumzo ya video ya nasibu.',
    downloadApk: 'PAKUA APK',
    pendingReleaseNotice:
      'APK rasmi ya ChristLives kwa Android bado haijatolewa. Upakuaji utaanza hapa mara tu kiungo rasmi kitakapowekwa.',
    downloadStartedNotice: 'Upakuaji wako wa APK rasmi ya ChristLives umeanza.',
    specsLabel: 'Maelezo ya kifurushi cha Android',
    versionLabel: 'Toleo',
    sizeLabel: 'Ukubwa',
    compatibilityLabel: 'Upatanifu',
    pendingReleaseValue: 'Inakuja hivi karibuni',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Sera ya Faragha',
    contact: 'Wasiliana',
    privacyTitle: 'Sera ya Faragha',
    privacyParagraph1:
      'Tovuti hii inatumika pekee kama ukurasa rasmi wa usambazaji wa kifurushi cha programu ya Android ya ChristLives (APK).',
    privacyParagraph2:
      'Hatuhitaji usajili, vidakuzi vya ufuatiliaji, au ukusanyaji wa data binafsi ili kuona ukurasa huu au kupakua kisakinishi rasmi.',
    privacyParagraph3:
      'Unapochagua kupakua APK, ombi lako huenda moja kwa moja kwa seva rasmi iliyosanidiwa. Masharti ya faragha ya mazungumzo ya video yanapatikana ndani ya programu ya ChristLives.',
    contactTitle: 'Wasiliana na ChristLives',
    contactIntro:
      'Kwa maswali kuhusu toleo rasmi la ChristLives Android APK au msaada wa usakinishaji, wasiliana na timu yetu kupitia barua pepe:',
    supportEmailLabel: 'Barua Pepe Rasmi ya Msaada',
    contactSafetyNote:
      'Sakinisha vifurushi vya ChristLives APK vilivyopakuliwa moja kwa moja kutoka viungo rasmi vya ChristLives pekee.',
    close: 'Funga',
    closeDialogAria: 'Funga dirisha',
    selectLanguageAria: 'Chagua lugha',
    searchLanguagePlaceholder: 'Tafuta lugha...',
    noLanguageFound: 'Hakuna lugha iliyopatikana.',
  },
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    dir: 'ltr',
    pageTitle: 'ChristLives — आधिकारिक Android APK डाउनलोड',
    metaDescription:
      'आधिकारिक ChristLives Android APK मुफ्त डाउनलोड करें। मिलें। बात करें। मसीह को साझा करें। रैंडम वीडियो बातचीत के ज़रिए दुनिया भर के ईसाइयों से जुड़ें।',
    tagline: 'मिलें। बात करें। मसीह को साझा करें।',
    description:
      'रैंडम वीडियो बातचीत के माध्यम से दुनिया भर के ईसाइयों से जुड़ें।',
    downloadApk: 'APK डाउनलोड करें',
    pendingReleaseNotice:
      'आधिकारिक ChristLives Android APK अभी प्रकाशित नहीं हुआ है। आधिकारिक लिंक कॉन्फ़िगर होते ही डाउनलोड यहाँ स्वतः शुरू हो जाएगा।',
    downloadStartedNotice: 'आधिकारिक ChristLives APK का डाउनलोड शुरू हो गया है।',
    specsLabel: 'Android पैकेज विवरण',
    versionLabel: 'संस्करण',
    sizeLabel: 'फ़ाइल आकार',
    compatibilityLabel: 'संगतता',
    pendingReleaseValue: 'जल्द आ रहा है',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'गोपनीयता नीति',
    contact: 'संपर्क करें',
    privacyTitle: 'गोपनीयता नीति',
    privacyParagraph1:
      'यह वेबसाइट केवल ChristLives Android एप्लिकेशन पैकेज (APK) के आधिकारिक वितरण पृष्ठ के रूप में कार्य करती है।',
    privacyParagraph2:
      'इस पृष्ठ को देखने या आधिकारिक Android इंस्टॉलर डाउनलोड करने के लिए किसी पंजीकरण, ट्रैकिंग कुकी या व्यक्तिगत डेटा संग्रह की आवश्यकता नहीं है।',
    privacyParagraph3:
      'APK डाउनलोड करते समय आपका अनुरोध सीधे आधिकारिक रिलीज़ सर्वर पर जाता है। लाइव वीडियो कॉल की गोपनीयता नीति उपयोग से पहले ChristLives ऐप के भीतर दिखाई जाती है।',
    contactTitle: 'ChristLives से संपर्क करें',
    contactIntro:
      'आधिकारिक ChristLives Android APK रिलीज़ या इंस्टॉलेशन सहायता से जुड़े प्रश्नों के लिए हमारी टीम को ईमेल करें:',
    supportEmailLabel: 'आधिकारिक सहायता ईमेल',
    contactSafetyNote:
      'केवल आधिकारिक ChristLives वितरण लिंक से सीधे डाउनलोड किए गए ChristLives APK पैकेज ही इंस्टॉल करें।',
    close: 'बंद करें',
    closeDialogAria: 'विंडो बंद करें',
    selectLanguageAria: 'भाषा चुनें',
    searchLanguagePlaceholder: 'भाषा खोजें...',
    noLanguageFound: 'कोई भाषा नहीं मिली।',
  },
  id: {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    dir: 'ltr',
    pageTitle: 'ChristLives — Unduhan Resmi APK Android',
    metaDescription:
      'Unduh APK Android resmi ChristLives secara gratis. Bertemu. Berbicara. Bagikan Kristus. Terhubung dengan umat Kristen di seluruh dunia melalui obrolan video acak.',
    tagline: 'Bertemu. Berbicara. Bagikan Kristus.',
    description:
      'Terhubung dengan umat Kristen di seluruh dunia melalui percakapan video acak.',
    downloadApk: 'UNDUH APK',
    pendingReleaseNotice:
      'APK Android resmi ChristLives belum dirilis. Unduhan akan otomatis dimulai di sini setelah URL rilis resmi dikonfigurasi.',
    downloadStartedNotice: 'Unduhan APK resmi ChristLives Anda telah dimulai.',
    specsLabel: 'Spesifikasi paket Android',
    versionLabel: 'Versi',
    sizeLabel: 'Ukuran File',
    compatibilityLabel: 'Kompatibilitas',
    pendingReleaseValue: 'Segera hadir',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Kebijakan Privasi',
    contact: 'Kontak',
    privacyTitle: 'Kebijakan Privasi',
    privacyParagraph1:
      'Situs web ini berfungsi semata-mata sebagai halaman distribusi resmi untuk paket aplikasi Android ChristLives (APK).',
    privacyParagraph2:
      'Kami tidak memerlukan pendaftaran, cookie pelacakan, atau pengumpulan data pribadi untuk melihat halaman ini atau mengunduh penginstal resmi Android.',
    privacyParagraph3:
      'Saat Anda mengunduh APK, permintaan Anda langsung menuju host rilis resmi yang dikonfigurasi. Kebijakan privasi percakapan video tersedia di dalam aplikasi ChristLives sebelum digunakan.',
    contactTitle: 'Hubungi ChristLives',
    contactIntro:
      'Untuk pertanyaan mengenai rilis resmi APK Android ChristLives atau bantuan instalasi, hubungi tim kami melalui email:',
    supportEmailLabel: 'Email Dukungan Resmi',
    contactSafetyNote:
      'Hanya instal paket APK ChristLives yang diunduh langsung dari tautan distribusi resmi ChristLives.',
    close: 'Tutup',
    closeDialogAria: 'Tutup dialog',
    selectLanguageAria: 'Pilih bahasa',
    searchLanguagePlaceholder: 'Cari bahasa...',
    noLanguageFound: 'Bahasa tidak ditemukan.',
  },
  tl: {
    code: 'tl',
    nativeName: 'Filipino',
    englishName: 'Tagalog / Filipino',
    dir: 'ltr',
    pageTitle: 'ChristLives — Opisyal na Pag-download ng Android APK',
    metaDescription:
      'I-download nang libre ang opisyal na ChristLives Android APK. Magkita. Mag-usap. Ibahagi si Kristo. Makipag-ugnayan sa mga Kristiyano sa buong mundo sa pamamagitan ng random video chat.',
    tagline: 'Magkita. Mag-usap. Ibahagi si Kristo.',
    description:
      'Makipag-ugnayan sa mga Kristiyano sa buong mundo sa pamamagitan ng random na video conversation.',
    downloadApk: 'I-DOWNLOAD ANG APK',
    pendingReleaseNotice:
      'Hindi pa nailalabas ang opisyal na ChristLives Android APK. Magsisimula rito ang pag-download kapag na-configure na ang opisyal na link.',
    downloadStartedNotice: 'Nagsimula na ang pag-download ng opisyal na ChristLives APK.',
    specsLabel: 'Mga detalye ng Android package',
    versionLabel: 'Bersyon',
    sizeLabel: 'Laki ng File',
    compatibilityLabel: 'Compatibility',
    pendingReleaseValue: 'Malapit na',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Patakaran sa Privacy',
    contact: 'Makipag-ugnayan',
    privacyTitle: 'Patakaran sa Privacy',
    privacyParagraph1:
      'Ang website na ito ay nagsisilbing opisyal na pahina ng pamamahagi lamang para sa ChristLives Android application package (APK).',
    privacyParagraph2:
      'Hindi kami nangangailangan ng pagpaparehistro, tracking cookies, o personal na datos upang tingnan ang pahinang ito o i-download ang opisyal na installer.',
    privacyParagraph3:
      'Kapag pinili mong i-download ang APK, dumidiretso ang kahilingan sa opisyal na release host. Ang patakaran sa privacy ng mga video call ay ipinapakita sa loob ng ChristLives app bago gamitin.',
    contactTitle: 'Makipag-ugnayan sa ChristLives',
    contactIntro:
      'Para sa mga katanungan tungkol sa opisyal na ChristLives Android APK o tulong sa pag-install, magpadala ng email sa aming team:',
    supportEmailLabel: 'Opisyal na Email ng Suporta',
    contactSafetyNote:
      'Mag-install lamang ng mga ChristLives APK package na direktang na-download mula sa mga opisyal na link ng ChristLives.',
    close: 'Isara',
    closeDialogAria: 'Isara ang dialog',
    selectLanguageAria: 'Pumili ng wika',
    searchLanguagePlaceholder: 'Maghanap ng wika...',
    noLanguageFound: 'Walang nahanap na wika.',
  },
  zh: {
    code: 'zh',
    nativeName: '中文 (简体)',
    englishName: 'Chinese (Simplified)',
    dir: 'ltr',
    pageTitle: 'ChristLives — 官方 Android APK 下载',
    metaDescription:
      '免费下载官方 ChristLives Android APK。相遇。交谈。分享基督。通过随机视频对话与世界各地的基督徒建立联系。',
    tagline: '相遇。交谈。分享基督。',
    description: '通过随机视频对话与世界各地的基督徒建立联系。',
    downloadApk: '下载 APK',
    pendingReleaseNotice:
      '官方 ChristLives Android APK 尚未发布。配置正式发布链接后，下载将在此自动开始。',
    downloadStartedNotice: '官方 ChristLives APK 已开始下载。',
    specsLabel: 'Android 安装包规格',
    versionLabel: '版本',
    sizeLabel: '文件大小',
    compatibilityLabel: '系统兼容',
    pendingReleaseValue: '即将发布',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: '隐私政策',
    contact: '联系我们',
    privacyTitle: '隐私政策',
    privacyParagraph1:
      '本网站仅作为 ChristLives Android 安装包（APK）的官方发布与下载页面。',
    privacyParagraph2:
      '访问本页面或下载官方 Android 安装包无需注册账号，我们也不使用追踪 Cookie 或收集个人隐私数据。',
    privacyParagraph3:
      '当您下载 APK 时，请求将直接发送至已配置的官方发布服务器。关于实时视频通话的隐私说明将在 ChristLives 应用内使用前展示。',
    contactTitle: '联系 ChristLives',
    contactIntro:
      '如有关于官方 ChristLives Android APK 发布或安装协助的问题，请通过电子邮件联系我们的团队：',
    supportEmailLabel: '官方支持邮箱',
    contactSafetyNote:
      '请仅安装直接从 ChristLives 官方发布链接下载的 ChristLives APK 安装包。',
    close: '关闭',
    closeDialogAria: '关闭窗口',
    selectLanguageAria: '选择语言',
    searchLanguagePlaceholder: '搜索语言...',
    noLanguageFound: '未找到语言。',
  },
  'zh-TW': {
    code: 'zh-TW',
    nativeName: '繁體中文',
    englishName: 'Chinese (Traditional)',
    dir: 'ltr',
    pageTitle: 'ChristLives — 官方 Android APK 下載',
    metaDescription:
      '免費下載官方 ChristLives Android APK。相遇。交談。分享基督。透過隨機視訊對話與世界各地的基督徒聯繫。',
    tagline: '相遇。交談。分享基督。',
    description: '透過隨機視訊對話與世界各地的基督徒建立聯繫。',
    downloadApk: '下載 APK',
    pendingReleaseNotice:
      '官方 ChristLives Android APK 尚未發布。設定正式發布連結後，下載將在此自動開始。',
    downloadStartedNotice: '官方 ChristLives APK 已開始下載。',
    specsLabel: 'Android 安裝套件規格',
    versionLabel: '版本',
    sizeLabel: '檔案大小',
    compatibilityLabel: '系統相容',
    pendingReleaseValue: '即將推出',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: '隱私權政策',
    contact: '聯絡我們',
    privacyTitle: '隱私權政策',
    privacyParagraph1:
      '本網站僅作為 ChristLives Android 應用程式套件（APK）的官方發布頁面。',
    privacyParagraph2:
      '瀏覽本頁面或下載官方 Android 安裝程式無需註冊，亦不會使用追蹤 Cookie 或蒐集個人資料。',
    privacyParagraph3:
      '當您選擇下載 APK 時，請求將直接傳送至設定的官方發布主機。應用程式內即時視訊對話的隱私條款將於使用前在 ChristLives App 中說明。',
    contactTitle: '聯絡 ChristLives',
    contactIntro:
      '若對官方 ChristLives Android APK 發布或安裝有任何疑問，請透過電子郵件聯絡我們的團隊：',
    supportEmailLabel: '官方支援信箱',
    contactSafetyNote:
      '請僅安裝直接從 ChristLives 官方發布連結下載的 ChristLives APK 套件。',
    close: '關閉',
    closeDialogAria: '關閉視窗',
    selectLanguageAria: '選擇語言',
    searchLanguagePlaceholder: '搜尋語言...',
    noLanguageFound: '找不到語言。',
  },
  ja: {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    dir: 'ltr',
    pageTitle: 'ChristLives — 公式 Android APK ダウンロード',
    metaDescription:
      'ChristLives 公式 Android APK を無料でダウンロード。出会い。語り。キリストを分かち合う。ランダムビデオ通話で世界中のクリスチャンとつながりましょう。',
    tagline: '出会い。語り。キリストを分かち合う。',
    description:
      'ランダムなビデオ会話を通じて世界中のクリスチャンとつながりましょう。',
    downloadApk: 'APK をダウンロード',
    pendingReleaseNotice:
      'ChristLives 公式 Android APK はまだ公開されていません。公式パッケージの URL が設定されると、ここからダウンロードが開始されます。',
    downloadStartedNotice: 'ChristLives 公式 APK のダウンロードを開始しました。',
    specsLabel: 'Android パッケージ仕様',
    versionLabel: 'バージョン',
    sizeLabel: 'ファイルサイズ',
    compatibilityLabel: '対応環境',
    pendingReleaseValue: '近日公開',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'プライバシーポリシー',
    contact: 'お問い合わせ',
    privacyTitle: 'プライバシーポリシー',
    privacyParagraph1:
      '本ウェブサイトは、ChristLives Android アプリケーションパッケージ（APK）の公式配布ページとしてのみ機能します。',
    privacyParagraph2:
      '本ページの閲覧や公式 Android インストーラーのダウンロードにあたり、登録、トラッキング Cookie、個人情報の収集は不要です。',
    privacyParagraph3:
      'APK をダウンロードする際のリクエストは、設定された公式リリースホストへ直接送信されます。ライブビデオ通話のプライバシー方針は ChristLives アプリ内で事前に案内されます。',
    contactTitle: 'ChristLives へのお問い合わせ',
    contactIntro:
      'ChristLives 公式 Android APK のリリースやインストールに関するご質問は、以下のメールアドレスまでご連絡ください。',
    supportEmailLabel: '公式サポートメール',
    contactSafetyNote:
      'ChristLives の公式配布リンクから直接ダウンロードした APK パッケージのみをインストールしてください。',
    close: '閉じる',
    closeDialogAria: 'ダイアログを閉じる',
    selectLanguageAria: '言語を選択',
    searchLanguagePlaceholder: '言語を検索...',
    noLanguageFound: '言語が見つかりません。',
  },
  ko: {
    code: 'ko',
    nativeName: '한국어',
    englishName: 'Korean',
    dir: 'ltr',
    pageTitle: 'ChristLives — 공식 Android APK 다운로드',
    metaDescription:
      '공식 ChristLives Android APK를 무료로 다운로드하세요. 만나고. 대화하고. 그리스도를 나누세요. 랜덤 화상 대화를 통해 전 세계 크리스천들과 연결됩니다.',
    tagline: '만나고. 대화하고. 그리스도를 나누세요.',
    description: '랜덤 화상 대화를 통해 전 세계 크리스천들과 연결하세요.',
    downloadApk: 'APK 다운로드',
    pendingReleaseNotice:
      '공식 ChristLives Android APK가 아직 게시되지 않았습니다. 공식 패키지 URL이 설정되면 여기에서 다운로드가 시작됩니다.',
    downloadStartedNotice: '공식 ChristLives APK 다운로드가 시작되었습니다.',
    specsLabel: 'Android 패키지 사양',
    versionLabel: '버전',
    sizeLabel: '파일 크기',
    compatibilityLabel: '호환성',
    pendingReleaseValue: '출시 예정',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: '개인정보 처리방침',
    contact: '문의하기',
    privacyTitle: '개인정보 처리방침',
    privacyParagraph1:
      '본 웹사이트는 ChristLives Android 애플리케이션 패키지(APK)의 공식 배포 페이지로만 운영됩니다.',
    privacyParagraph2:
      '페이지를 열람하거나 공식 Android 설치 파일을 다운로드하기 위해 회원가입, 추적 쿠키 또는 개인정보 수집을 요구하지 않습니다.',
    privacyParagraph3:
      'APK 다운로드를 선택하면 요청이 설정된 공식 배포 호스트로 직접 전달됩니다. 실시간 화상 대화의 개인정보 처리방침은 ChristLives 앱 내부에서 사용 전에 안내됩니다.',
    contactTitle: 'ChristLives 문의',
    contactIntro:
      '공식 ChristLives Android APK 출시 또는 설치 지원에 관한 문의는 아래 이메일로 연락해 주세요:',
    supportEmailLabel: '공식 지원 이메일',
    contactSafetyNote:
      'ChristLives 공식 배포 링크에서 직접 다운로드한 ChristLives APK 패키지만 설치하시기 바랍니다.',
    close: '닫기',
    closeDialogAria: '창 닫기',
    selectLanguageAria: '언어 선택',
    searchLanguagePlaceholder: '언어 검색...',
    noLanguageFound: '언어를 찾을 수 없습니다.',
  },
  vi: {
    code: 'vi',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    dir: 'ltr',
    pageTitle: 'ChristLives — Tải Xuống Chính Thức APK Android',
    metaDescription:
      'Tải xuống miễn phí APK ChristLives chính thức cho Android. Gặp gỡ. Trò chuyện. Chia sẻ Đấng Christ. Kết nối với Cơ Đốc nhân toàn cầu qua cuộc gọi video ngẫu nhiên.',
    tagline: 'Gặp gỡ. Trò chuyện. Chia sẻ Đấng Christ.',
    description:
      'Kết nối với Cơ Đốc nhân trên toàn thế giới qua các cuộc trò chuyện video ngẫu nhiên.',
    downloadApk: 'TẢI APK',
    pendingReleaseNotice:
      'APK Android chính thức của ChristLives chưa được phát hành. Quá trình tải xuống sẽ bắt đầu tại đây ngay khi URL chính thức được thiết lập.',
    downloadStartedNotice: 'Quá trình tải xuống APK ChristLives chính thức đã bắt đầu.',
    specsLabel: 'Thông số gói Android',
    versionLabel: 'Phiên bản',
    sizeLabel: 'Dung lượng',
    compatibilityLabel: 'Tương thích',
    pendingReleaseValue: 'Sắp ra mắt',
    androidCompatibilityDefault: 'Android 10–16',
    privacyPolicy: 'Chính sách bảo mật',
    contact: 'Liên hệ',
    privacyTitle: 'Chính sách bảo mật',
    privacyParagraph1:
      'Trang web này chỉ đóng vai trò là trang phân phối chính thức cho gói ứng dụng Android ChristLives (APK).',
    privacyParagraph2:
      'Chúng tôi không yêu cầu đăng ký, cookie theo dõi hoặc thu thập dữ liệu cá nhân để xem trang này hay tải xuống trình cài đặt chính thức.',
    privacyParagraph3:
      'Khi bạn tải xuống APK, yêu cầu sẽ đi thẳng đến máy chủ phát hành chính thức. Chính sách bảo mật cho cuộc gọi video được hiển thị bên trong ứng dụng ChristLives trước khi sử dụng.',
    contactTitle: 'Liên hệ ChristLives',
    contactIntro:
      'Nếu bạn có câu hỏi về bản phát hành APK Android ChristLives chính thức hoặc cần hỗ trợ cài đặt, hãy gửi email cho đội ngũ của chúng tôi:',
    supportEmailLabel: 'Email Hỗ Trợ Chính Thức',
    contactSafetyNote:
      'Chỉ cài đặt các gói APK ChristLives được tải trực tiếp từ các liên kết phân phối chính thức của ChristLives.',
    close: 'Đóng',
    closeDialogAria: 'Đóng hộp thoại',
    selectLanguageAria: 'Chọn ngôn ngữ',
    searchLanguagePlaceholder: 'Tìm ngôn ngữ...',
    noLanguageFound: 'Không tìm thấy ngôn ngữ.',
  },
};

export const LANGUAGE_LIST: TranslationStrings[] = Object.values(TRANSLATIONS);

export function resolveInitialLanguage(): LanguageCode {
  if (typeof window === 'undefined') return 'en';

  // 1. URL query override (?lang=pt)
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang && queryLang in TRANSLATIONS) {
    return queryLang as LanguageCode;
  }

  // 2. Saved user preference
  try {
    const saved = window.localStorage.getItem('oncrist_lang');
    if (saved && saved in TRANSLATIONS) {
      return saved as LanguageCode;
    }
  } catch {
    // Ignore storage access errors
  }

  // 3. Match browser language if supported, otherwise default to English
  const browserLang = window.navigator.language || '';
  if (browserLang in TRANSLATIONS) {
    return browserLang as LanguageCode;
  }
  const baseLang = browserLang.split('-')[0];
  if (baseLang && baseLang in TRANSLATIONS) {
    return baseLang as LanguageCode;
  }

  return 'en';
}
