const apps = [
  {
    id: 'planizo', name: 'Planizo', icon: 'planizo.svg', shots: ['planizo-1.jpg', 'planizo-2.jpg', 'planizo-3.jpg'],
    kind: { en: 'Web app for site plans', fr: 'Appli web pour plans de site' },
    platform: 'web', langs: 'EN / FR',
    short: { en: 'Draw a site plan, then place Wi-Fi antennas, printers or any equipment on top, each on its own layer.', fr: 'Dessinez un plan de site, puis placez antennes Wi-Fi, imprimantes ou tout autre équipement, chacun sur son calque.' },
    about: [
      { en: 'Planizo is a plan editor for offices, warehouses and industrial sites. Start from an empty grid or a picture of your building, draw the walls and rooms, then add the equipment you need to keep track of.', fr: 'Planizo est un éditeur de plans pour bureaux, entrepôts et sites industriels. Partez d’une grille vide ou d’une image de votre bâtiment, dessinez les murs et les pièces, puis ajoutez les équipements à suivre.' },
      { en: 'Each kind of equipment lives on its own layer, so you can show only the Wi-Fi antennas, only the printers or everything at once.', fr: 'Chaque type d’équipement a son propre calque : affichez seulement les antennes Wi-Fi, seulement les imprimantes, ou tout à la fois.' }
    ],
    features: [
      { en: '<b>Layers.</b> One layer per kind of equipment, each one can be shown, hidden or locked.', fr: '<b>Calques.</b> Un calque par type d’équipement, que l’on peut afficher, masquer ou verrouiller.' },
      { en: '<b>Stays on your device.</b> Plans are saved as files on your device, nothing goes online.', fr: '<b>Reste sur votre appareil.</b> Les plans sont des fichiers sur votre appareil, rien ne part en ligne.' },
      { en: '<b>Nothing to install.</b> Open it in your browser and start drawing.', fr: '<b>Rien à installer.</b> Ouvrez-le dans le navigateur et commencez à dessiner.' }
    ],
    steps: [
      { en: 'Open <b>planizo.novafox.fr</b> in any web browser.', fr: 'Ouvrez <b>planizo.novafox.fr</b> dans n’importe quel navigateur.' },
      { en: 'Start a new plan from a blank sheet or a picture of your building.', fr: 'Créez un plan à partir d’une feuille vierge ou d’une image de votre bâtiment.' },
      { en: 'Draw the rooms, add equipment on its own layer, then save the plan as a file.', fr: 'Dessinez les pièces, ajoutez les équipements sur leur calque, puis enregistrez le plan en fichier.' }
    ],
    primary: { url: 'https://planizo.novafox.fr', label: { en: 'Open Planizo', fr: 'Ouvrir Planizo' }, icon: 'open' },
    source: 'https://github.com/LukaLaurent/Planizo'
  },
  {
    id: 'myora', name: 'Myora', icon: 'myora.svg', shots: ['myora-1.jpg', 'myora-2.jpg', 'myora-3.jpg', 'myora-4.jpg'],
    kind: { en: 'Web and Android app for muscle recovery', fr: 'Appli web et Android pour la récupération musculaire' },
    platform: 'web', langs: 'EN / FR',
    short: { en: 'Tap the muscles you trained. Each one turns red, then recovers on its own, so you always know what is ready.', fr: 'Touchez les muscles travaillés. Chacun passe en rouge puis récupère tout seul, pour savoir à tout moment ce qui est prêt.' },
    about: [
      { en: 'Myora shows your body as a muscle map, front and back. After a workout, tap each muscle you trained: it turns red and fades back as it recovers, over a rest time you choose.', fr: 'Myora affiche votre corps sous forme de carte des muscles, de face et de dos. Après une séance, touchez chaque muscle travaillé : il passe en rouge puis s’estompe au fil de la récupération, selon le temps de repos choisi.' },
      { en: 'Each muscle has its name in English or French, its Latin name and its role. The exercise library lists 155 exercises with the muscles they work and the equipment they need, checked against reference exercise sources.', fr: 'Chaque muscle a son nom en français ou en anglais, son nom latin et son rôle. La bibliothèque compte 155 exercices avec les muscles travaillés et le matériel nécessaire, vérifiés auprès de sources de référence.' }
    ],
    features: [
      { en: '<b>Recovery at a glance.</b> Red muscles are still recovering, grey ones are ready.', fr: '<b>Récupération en un coup d’œil.</b> Les muscles rouges récupèrent encore, les gris sont prêts.' },
      { en: '<b>155 exercises.</b> Filter by muscle or equipment, with animated figures for most of them.', fr: '<b>155 exercices.</b> Filtrez par muscle ou par matériel, avec des figures animées pour la plupart.' },
      { en: '<b>Android app.</b> <a href="https://github.com/LukaLaurent/myora/releases/latest/download/myora.apk">Download it</a> for a full screen app on your phone.', fr: '<b>Appli Android.</b> <a href="https://github.com/LukaLaurent/myora/releases/latest/download/myora.apk">Téléchargez-la</a> pour une appli plein écran sur votre téléphone.' },
      { en: '<b>Stays on your device.</b> No account, your workouts are never sent anywhere.', fr: '<b>Reste sur votre appareil.</b> Aucun compte, vos séances ne sont envoyées nulle part.' }
    ],
    steps: [
      { en: 'Open <b>myora.novafox.fr</b> in any web browser, or install the Android app.', fr: 'Ouvrez <b>myora.novafox.fr</b> dans n’importe quel navigateur, ou installez l’appli Android.' },
      { en: 'After a workout, tap each muscle you trained and press <b>I trained it</b>.', fr: 'Après une séance, touchez chaque muscle travaillé et appuyez sur <b>Je l’ai entraîné</b>.' },
      { en: 'Come back before the next session to see what is ready, and pick exercises for it.', fr: 'Revenez avant la séance suivante pour voir ce qui est prêt, et choisir des exercices.' }
    ],
    primary: { url: 'https://myora.novafox.fr', label: { en: 'Open Myora', fr: 'Ouvrir Myora' }, icon: 'open' },
    source: 'https://github.com/LukaLaurent/myora'
  },
  {
    id: 'hemfold', name: 'Hemfold', formerly: ['mousefence'], icon: 'hemfold.svg', shots: ['hemfold-1.jpg', 'hemfold-2.jpg', 'hemfold-3.jpg'],
    kind: { en: 'Windows app for multiple screens', fr: 'Appli Windows pour plusieurs écrans' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Keeps your mouse on one screen or in one window. Press a shortcut to lock it, press it again to free it.', fr: 'Garde la souris sur un écran ou dans une fenêtre. Un raccourci pour la bloquer, un autre appui pour la libérer.' },
    about: [
      { en: 'With two or more screens, it is easy to lose the mouse on the wrong one, or to slip off the edge of a game or a full screen app. Hemfold fixes that with one shortcut.', fr: 'Avec deux écrans ou plus, on perd vite la souris sur le mauvais écran, ou elle glisse hors d’un jeu ou d’une appli en plein écran. Hemfold règle ça avec un seul raccourci.' },
      { en: 'Press the shortcut and the mouse stays on the screen it is on. Press it again and it moves freely. A small badge confirms each change, and the app waits quietly in the system tray. Hemfold was called MouseFence before version 2.', fr: 'Appuyez sur le raccourci et la souris reste sur l’écran où elle se trouve. Un nouvel appui la libère. Un petit badge confirme chaque changement, et l’appli attend discrètement dans la zone de notification. Hemfold s’appelait MouseFence avant la version 2.' }
    ],
    features: [
      { en: '<b>Your shortcut.</b> Ctrl + Alt + L by default, change it to anything you like.', fr: '<b>Votre raccourci.</b> Ctrl + Alt + L par défaut, à changer comme vous voulez.' },
      { en: '<b>Screen or window.</b> Lock it to a whole screen, or inside the window you are using. It follows the window and frees the mouse when it closes.', fr: '<b>Écran ou fenêtre.</b> Bloquez-la sur tout un écran, ou dans la fenêtre que vous utilisez. Elle suit la fenêtre et se libère quand celle-ci se ferme.' },
      { en: '<b>Stays locked.</b> The lock survives screen changes and apps that try to release it.', fr: '<b>Reste bloquée.</b> Le blocage tient malgré les changements d’écran et les applis qui essaient de le lever.' },
      { en: '<b>Installs in one click.</b> Start menu, desktop shortcut and Windows Apps, with an Uninstall button in Settings.', fr: '<b>S’installe en un clic.</b> Menu Démarrer, raccourci sur le bureau et Applications Windows, avec un bouton Désinstaller dans les paramètres.' },
      { en: '<b>English or French.</b> Light, dark or system theme.', fr: '<b>Anglais ou français.</b> Thème clair, sombre ou système.' }
    ],
    steps: [
      { en: 'Choose a download on this page. The Microsoft Store is the simplest, and each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Le Microsoft Store est le plus simple, et chaque bouton vous montre comment installer.' },
      { en: 'Open Hemfold. It then waits in the system tray.', fr: 'Ouvrez Hemfold. Il attend ensuite dans la zone de notification.' },
      { en: 'Press <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>L</kbd> to lock or free the mouse.', fr: 'Appuyez sur <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>L</kbd> pour bloquer ou libérer la souris.' }
    ],
    downloads: { store: '9PP45NZC4JDJ', setup: 'https://github.com/LukaLaurent/Hemfold/releases/latest/download/Hemfold-Setup.exe', zip: 'https://github.com/LukaLaurent/Hemfold/archive/refs/heads/main.zip' },
    source: 'https://github.com/LukaLaurent/Hemfold',
  },
  {
    id: 'screencycle', name: 'ScreenCycle', icon: 'screencycle.svg', shots: ['screencycle-1.jpg', 'screencycle-2.jpg', 'screencycle-3.jpg'],
    kind: { en: 'Windows app for display screens', fr: 'Appli Windows pour écrans d’affichage' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Turns a Windows PC into a display screen. Websites, documents and apps take turns, each for the time you choose.', fr: 'Transforme un PC Windows en écran d’affichage. Sites, documents et applis passent à tour de rôle, chacun le temps choisi.' },
    about: [
      { en: 'ScreenCycle is made for waiting rooms, receptions, workshops and any screen that should show information on its own. Build a list of websites, documents, apps and open windows, choose how long each one stays, and let it run.', fr: 'ScreenCycle est fait pour les salles d’attente, les accueils, les ateliers et tout écran qui doit afficher des informations tout seul. Créez une liste de sites, documents, applis et fenêtres, choisissez la durée de chacun, et laissez tourner.' },
      { en: 'It starts with Windows if you want, lives in the system tray and brings each item to the front at the right time.', fr: 'Il peut démarrer avec Windows, vit dans la zone de notification et met chaque élément au premier plan au bon moment.' }
    ],
    features: [
      { en: '<b>Anything on screen.</b> Websites, files, apps or windows that are already open.', fr: '<b>Tout ce qui s’affiche.</b> Sites, fichiers, applis ou fenêtres déjà ouvertes.' },
      { en: '<b>Your timing.</b> A different duration for each item.', fr: '<b>Votre rythme.</b> Une durée différente pour chaque élément.' },
      { en: '<b>Runs by itself.</b> Optional start with Windows, controls in the system tray.', fr: '<b>Tourne tout seul.</b> Démarrage avec Windows en option, commandes dans la zone de notification.' },
      { en: '<b>Keeps going.</b> Reopens screens that were closed, keeps the display awake and can pause when someone uses the PC.', fr: '<b>Ne s’arrête pas.</b> Rouvre les écrans fermés, garde l’affichage allumé et peut se mettre en pause quand quelqu’un utilise le PC.' }
    ],
    steps: [
      { en: 'Choose a download on this page. The Microsoft Store is the simplest, and each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Le Microsoft Store est le plus simple, et chaque bouton vous montre comment installer.' },
      { en: 'Add the websites, documents, apps or windows you want to show.', fr: 'Ajoutez les sites, documents, applis ou fenêtres à afficher.' },
      { en: 'Click Start rotation. ScreenCycle shows each item in turn.', fr: 'Cliquez sur Lancer la rotation. ScreenCycle affiche chaque élément à tour de rôle.' }
    ],
    downloads: { store: '9P7PG6P91H2F', setup: 'https://github.com/LukaLaurent/ScreenCycle/releases/latest/download/ScreenCycle-Setup.exe', zip: 'https://github.com/LukaLaurent/ScreenCycle/archive/refs/heads/main.zip' },
    source: 'https://github.com/LukaLaurent/ScreenCycle',
  },
  {
    id: 'linewatch', name: 'Linewatch', icon: 'linewatch.svg', shots: ['linewatch-1.jpg', 'linewatch-2.jpg', 'linewatch-3.jpg'],
    kind: { en: 'Windows app for your connection', fr: 'Appli Windows pour votre connexion' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Watches your network all day and tells you why it drops: cable, driver, router, Wi-Fi or provider.', fr: 'Surveille votre réseau toute la journée et vous dit pourquoi il coupe : câble, pilote, box, Wi-Fi ou opérateur.' },
    about: [
      { en: 'Leave Linewatch open and it checks your connection every second, from the cable to the router, the internet and DNS. Every drop or slow spell becomes an incident with the moment it started, how long it lasted and what was broken.', fr: 'Laissez Linewatch ouvert et il vérifie votre connexion chaque seconde, du câble à la box, à internet et au DNS. Chaque coupure ou ralentissement devient un incident avec son début, sa durée et ce qui ne marchait pas.' },
      { en: 'For each incident it names the likely cause, says how sure it is and shows why, then tells you what to try. It reads Windows events too, so driver resets, sleep and Wi-Fi drops are told apart from real outages.', fr: 'Pour chaque incident, il donne la cause probable, dit à quel point il en est sûr et montre pourquoi, puis vous dit quoi essayer. Il lit aussi les événements de Windows, pour séparer les redémarrages de pilote, la veille et les décrochages Wi-Fi des vraies coupures.' }
    ],
    features: [
      { en: '<b>Cable check.</b> Spots a link that falls from 1 Gbps to 100 Mbps and points at the pair that is likely damaged.', fr: '<b>Contrôle du câble.</b> Repère un lien qui passe de 1 Gbit/s à 100 Mbit/s et désigne la paire sans doute abîmée.' },
      { en: '<b>Health checks.</b> Old drivers, energy saving options and settings known to cause drops, fixed in one click with the recommended setup.', fr: '<b>Bilan de santé.</b> Pilotes anciens, options d’économie d’énergie et réglages connus pour faire couper, corrigés en un clic avec le réglage conseillé.' },
      { en: '<b>History and reports.</b> 30 days at a glance, and a report to send to your provider.', fr: '<b>Historique et rapports.</b> 30 jours d’un coup d’œil, et un rapport à envoyer à votre opérateur.' },
      { en: '<b>Stays on your device.</b> Everything is recorded on this PC. Nothing is sent to NovaFox.', fr: '<b>Reste sur votre appareil.</b> Tout est enregistré sur ce PC. Rien n’est envoyé à NovaFox.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Leave Linewatch running. It measures your connection in the background.', fr: 'Laissez Linewatch tourner. Il mesure votre connexion en arrière-plan.' },
      { en: 'Come back to its window to see the history and what went wrong.', fr: 'Revenez dans sa fenêtre pour voir l’historique et ce qui a posé problème.' }
    ],
    downloads: { setup: 'https://github.com/LukaLaurent/linewatch/releases/latest/download/Linewatch-Setup.exe', zip: 'https://github.com/LukaLaurent/linewatch/releases/latest/download/Linewatch-windows-x64.zip' },
    source: 'https://github.com/LukaLaurent/linewatch',
  },
  {
    id: 'cluewick', name: 'Cluewick', icon: 'cluewick.svg', shots: ['cluewick-1.jpg', 'cluewick-2.jpg', 'cluewick-3.jpg'],
    kind: { en: 'Search engine for public information', fr: 'Moteur de recherche d’informations publiques' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Type a username, an email or a phone number, and it asks every free public source at once.', fr: 'Entrez un pseudo, un e-mail ou un numéro, et il interroge toutes les sources publiques gratuites à la fois.' },
    about: [
      { en: 'Choose what you have: a username, email, phone number, name, company, website, IP address or wallet. Cluewick looks it up everywhere it can and shows the profiles, public records and pages it finds, with how sure each link is.', fr: 'Choisissez ce que vous avez : un pseudo, un e-mail, un numéro, un nom, une entreprise, un site, une adresse IP ou un portefeuille. Cluewick cherche partout où il peut et affiche les profils, registres et pages trouvés, avec le degré de certitude de chaque lien.' },
      { en: 'It is made for checking your own traces online and for research you are allowed to do. It reads public pages only, and never asks a site to contact the person.', fr: 'Il est fait pour vérifier vos propres traces en ligne et pour les recherches que vous avez le droit de mener. Il ne lit que des pages publiques et ne demande jamais à un site de contacter la personne.' }
    ],
    features: [
      { en: '<b>Networks from many countries.</b> Instagram, VK, Naver Blog, Douban, XING and dozens more, plus hundreds of other sites.', fr: '<b>Des réseaux de nombreux pays.</b> Instagram, VK, Naver Blog, Douban, XING et des dizaines d’autres, plus des centaines de sites.' },
      { en: '<b>Checked answers.</b> A site that says yes to a made-up username is left out.', fr: '<b>Des réponses vérifiées.</b> Un site qui dit oui à un pseudo inventé est écarté.' },
      { en: '<b>Investigations.</b> Keep what you find, sort it, add notes and see what your findings share.', fr: '<b>Enquêtes.</b> Gardez ce que vous trouvez, triez, ajoutez des notes et voyez ce que vos trouvailles ont en commun.' },
      { en: '<b>Reports.</b> Export to a page you can print, a file for an AI, or a spreadsheet.', fr: '<b>Rapports.</b> Exportez vers une page à imprimer, un fichier pour une IA ou un tableur.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Type what you have and press Search.', fr: 'Entrez ce que vous avez et cliquez sur Rechercher.' },
      { en: 'Press the bookmark on the results worth keeping, then export them.', fr: 'Cliquez sur le marque-page des résultats à garder, puis exportez-les.' }
    ],
    downloads: { setup: 'https://github.com/LukaLaurent/Cluewick/releases/latest/download/Cluewick-Setup.exe', zip: 'https://github.com/LukaLaurent/Cluewick/releases/latest/download/Cluewick-windows-x64.zip' },
    source: 'https://github.com/LukaLaurent/Cluewick',
  },
  {
    id: 'hindreel', name: 'Hindreel', icon: 'hindreel.svg', shots: ['hindreel-1.jpg', 'hindreel-2.jpg', 'hindreel-3.jpg'],
    kind: { en: 'Windows app for instant replays', fr: 'Appli Windows de replay instantané' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Something great just happened on screen? Press a shortcut and the last seconds become a clip.', fr: 'Un beau moment vient de passer à l’écran ? Un raccourci, et les dernières secondes deviennent un clip.' },
    about: [
      { en: 'Hindreel waits quietly in the system tray and keeps the last few seconds of your screen in memory. When something worth keeping happens, press a shortcut and it is saved as a video in your clips folder, with the sound.', fr: 'Hindreel attend discrètement dans la zone de notification et garde les dernières secondes de votre écran en mémoire. Quand un moment mérite d’être gardé, appuyez sur un raccourci et il est enregistré en vidéo dans votre dossier de clips, avec le son.' },
      { en: 'Set as many shortcuts as you like, each with its own length: 15 seconds on one key, a full minute on another. It records with your graphics card, so it barely touches your PC.', fr: 'Créez autant de raccourcis que vous voulez, chacun avec sa durée : 15 secondes sur une touche, une minute entière sur une autre. Il enregistre avec votre carte graphique, donc il ne pèse presque rien sur votre PC.' }
    ],
    features: [
      { en: '<b>Several shortcuts.</b> One per clip length, from 5 seconds to 10 minutes.', fr: '<b>Plusieurs raccourcis.</b> Un par durée de clip, de 5 secondes à 10 minutes.' },
      { en: '<b>Light on your PC.</b> Hardware encoding and only what your longest shortcut needs in memory.', fr: '<b>Léger pour votre PC.</b> Encodage matériel et seulement ce qu’il faut en mémoire pour votre plus long raccourci.' },
      { en: '<b>Your sound, your way.</b> PC sound and microphone, each with its own device and volume, mixed or on separate tracks. On Windows 11, set a volume for each app or mute one, like your music.', fr: '<b>Le son comme vous voulez.</b> Son du PC et microphone, chacun avec son appareil et son volume, mélangés ou sur des pistes séparées. Sous Windows 11, réglez le volume de chaque appli ou coupez-en une, comme votre musique.' },
      { en: '<b>Full recordings too.</b> Start, pause and stop a normal recording with a shortcut, of the whole screen or a single window.', fr: '<b>Des enregistrements complets aussi.</b> Démarrez, mettez en pause et arrêtez un enregistrement classique avec un raccourci, de tout l’écran ou d’une seule fenêtre.' },
      { en: '<b>Stays on your device.</b> Clips go straight to your folder. Nothing is sent to NovaFox.', fr: '<b>Reste sur votre appareil.</b> Les clips vont directement dans votre dossier. Rien n’est envoyé à NovaFox.' }
    ],
    steps: [
      { en: 'Choose a download on this page. The Microsoft Store is the simplest, and each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Le Microsoft Store est le plus simple, et chaque bouton vous montre comment installer.' },
      { en: 'Press <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>F7</kbd> to save the last 30 seconds.', fr: 'Appuyez sur <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>F7</kbd> pour garder les 30 dernières secondes.' }
    ],
    downloads: { store: '9NMK5BGL93ZV', setup: 'https://github.com/LukaLaurent/hindreel/releases/latest/download/Hindreel-Setup.exe', zip: 'https://github.com/LukaLaurent/hindreel/archive/refs/heads/main.zip' },
    source: 'https://github.com/LukaLaurent/hindreel',
  },
  {
    id: 'tapwright', name: 'Tapwright', icon: 'tapwright.svg', shots: ['tapwright-1.jpg', 'tapwright-2.jpg', 'tapwright-3.jpg'],
    kind: { en: 'Windows app for precise key sequences', fr: 'Appli Windows de suites de touches précises' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Press one key and Tapwright plays a whole sequence of keys, timed to the millisecond.', fr: 'Appuyez sur une touche et Tapwright joue toute une suite de touches, réglée à la milliseconde.' },
    about: [
      { en: 'Tapwright waits in the system tray. Give it a key, then list the steps it should play: press S, hold Ctrl for 20 ms, wait, click, type a word. Each step lands exactly when it should, even in games that read keys once per frame.', fr: 'Tapwright attend dans la zone de notification. Choisissez une touche, puis listez les étapes à jouer : appuyer sur S, maintenir Ctrl 20 ms, attendre, cliquer, écrire un mot. Chaque étape arrive pile au bon moment, même dans les jeux qui lisent les touches une fois par image.' },
      { en: 'Build your steps from a panel: click a step to add it, or drag it where you want. Repeats, conditions and other shortcuts let a simple key turn into a small script.', fr: 'Composez vos étapes depuis un panneau : cliquez sur une étape pour l’ajouter, ou glissez-la où vous voulez. Les répétitions, les conditions et les autres raccourcis transforment une simple touche en petit script.' }
    ],
    features: [
      { en: '<b>Precise.</b> Holds and waits land within a fraction of a millisecond.', fr: '<b>Précis.</b> Les maintiens et les attentes tombent à une fraction de milliseconde près.' },
      { en: '<b>Every kind of step.</b> Keys, mouse clicks and moves, typed text, repeats, conditions, counters, sounds and messages.', fr: '<b>Tous les types d’étapes.</b> Touches, clics et déplacements de souris, texte, répétitions, conditions, compteurs, sons et messages.' },
      { en: '<b>One script, several keys.</b> Each starting key can give its own value to a variable, like left click on one key and right click on another.', fr: '<b>Un script, plusieurs touches.</b> Chaque touche de départ peut donner sa propre valeur à une variable, comme un clic gauche sur une touche et un clic droit sur une autre.' },
      { en: '<b>Record and try.</b> Record what you play, then try it with a countdown before using it.', fr: '<b>Capturer et essayer.</b> Capturez ce que vous jouez, puis essayez-le avec un compte à rebours avant de vous en servir.' },
      { en: '<b>Stays on your device.</b> Your shortcuts are saved in a file on your PC. Nothing is sent to NovaFox.', fr: '<b>Reste sur votre appareil.</b> Vos raccourcis sont enregistrés dans un fichier sur votre PC. Rien n’est envoyé à NovaFox.' }
    ],
    steps: [
      { en: 'Choose a download on this page. The Microsoft Store is the simplest, and each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Le Microsoft Store est le plus simple, et chaque bouton vous montre comment installer.' },
      { en: 'Open Notepad and press <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>X</kbd> to see the example play.', fr: 'Ouvrez le Bloc-notes et appuyez sur <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>X</kbd> pour voir l’exemple jouer.' }
    ],
    downloads: { store: '9NDSLVQVQT5W', setup: 'https://github.com/LukaLaurent/tapwright/releases/latest/download/Tapwright-Setup.exe', zip: 'https://github.com/LukaLaurent/tapwright/archive/refs/heads/main.zip' },
    source: 'https://github.com/LukaLaurent/tapwright',
  },
  {
    id: 'framepeg', name: 'Framepeg', icon: 'framepeg.svg', shots: ['framepeg-1.jpg', 'framepeg-2.jpg', 'framepeg-3.jpg'],
    kind: { en: 'Web app for clips and tutorials', fr: 'Appli web pour clips et tutoriels' },
    platform: 'web', langs: 'EN / FR',
    short: { en: 'Short clips and tutorials where every key moment is a button. Jump to it, loop it, slow it down.', fr: 'Des clips et tutoriels courts où chaque moment clé est un bouton. Allez-y directement, en boucle ou au ralenti.' },
    about: [
      { en: 'On Framepeg, the description of a clip holds buttons. Press one and the video goes straight to that move, or plays only that part.', fr: 'Sur Framepeg, la description d’un clip contient des boutons. Appuyez sur l’un d’eux et la vidéo va droit à cette action, ou ne joue que cette partie.' },
      { en: 'Clips come from YouTube links or video files. Watching needs no account; only the admins of the site add clips.', fr: 'Les clips viennent de liens YouTube ou de fichiers vidéo. Regarder ne demande aucun compte ; seuls les admins du site ajoutent des clips.' }
    ],
    features: [
      { en: '<b>Moments and segments.</b> Mark one instant or a whole passage, and place its button anywhere in the text.', fr: '<b>Moments et segments.</b> Marquez un instant ou tout un passage, et placez son bouton où vous voulez dans le texte.' },
      { en: '<b>Speed slider.</b> Slow a clip down to a quarter of its speed, or play it twice as fast.', fr: '<b>Curseur de vitesse.</b> Ralentissez un clip jusqu’au quart de sa vitesse, ou passez-le deux fois plus vite.' },
      { en: '<b>Only the useful part.</b> A clip can show a few seconds of a long video, zoomed on one area.', fr: '<b>Seulement la partie utile.</b> Un clip peut montrer quelques secondes d’une longue vidéo, avec un zoom sur une zone.' },
      { en: '<b>Tags and search.</b> Combine several tags to find the right clip.', fr: '<b>Tags et recherche.</b> Combinez plusieurs tags pour trouver le bon clip.' }
    ],
    steps: [
      { en: 'Open <b>framepeg.novafox.fr</b> in any web browser.', fr: 'Ouvrez <b>framepeg.novafox.fr</b> dans n’importe quel navigateur.' },
      { en: 'Pick a clip, or choose tags to shorten the list.', fr: 'Choisissez un clip, ou des tags pour réduire la liste.' },
      { en: 'Press a button in the description to jump to that moment, and move the <b>Speed</b> slider to slow it down.', fr: 'Appuyez sur un bouton de la description pour aller à ce moment, et déplacez le curseur <b>Vitesse</b> pour ralentir.' }
    ],
    primary: { url: 'https://framepeg.novafox.fr', label: { en: 'Open Framepeg', fr: 'Ouvrir Framepeg' }, icon: 'open' },
    source: 'https://github.com/LukaLaurent/Framepeg'
  },
  {
    id: 'falterline', name: 'Falterline', icon: 'falterline.svg', shots: ['falterline-1.jpg', 'falterline-2.jpg', 'falterline-3.jpg'],
    kind: { en: 'Web app to simulate a crisis at work', fr: 'Appli web pour simuler une crise en entreprise' },
    platform: 'web', langs: 'EN / FR',
    short: { en: 'List what your company relies on, pick a crisis, and see what stops, when, and for how long.', fr: 'Listez ce dont dépend votre entreprise, choisissez une crise, et voyez ce qui s’arrête, quand, et pour combien de temps.' },
    about: [
      { en: 'Falterline links your apps, servers, equipment, buildings and teams, then plays out a power cut, a ransomware attack, a flood or one of 100 other scenarios on that list.', fr: 'Falterline relie vos applis, serveurs, équipements, bâtiments et équipes, puis déroule sur cette liste une coupure de courant, un rançongiciel, une inondation ou l’un des 100 autres scénarios.' },
      { en: 'You see the weak points, try backup plans, and keep the result as a report with notes and a to-do list.', fr: 'Vous voyez les points faibles, essayez des solutions de secours, et gardez le résultat dans un rapport avec des notes et une liste de tâches.' }
    ],
    features: [
      { en: '<b>Guided setup.</b> Simple questions, mostly yes or no, build your list and your backup plans.', fr: '<b>Configuration guidée.</b> Des questions simples, surtout par oui ou non, créent votre liste et vos solutions de secours.' },
      { en: '<b>Pick, don’t type.</b> 336 ready-made systems and 32 company types, with the usual dependencies already linked. You can also create your own.', fr: '<b>Choisir plutôt que taper.</b> 336 systèmes et 32 types d’entreprise tout prêts, avec les dépendances habituelles déjà reliées. Vous pouvez aussi créer les vôtres.' },
      { en: '<b>Choose where it starts.</b> Start a ransomware on one computer or a fire in the kitchen, then watch it spread live.', fr: '<b>Choisissez le point de départ.</b> Lancez un rançongiciel sur un ordinateur ou un feu en cuisine, puis regardez-le se propager en direct.' },
      { en: '<b>Stays on your device.</b> Your list and reports are kept in your browser.', fr: '<b>Reste sur votre appareil.</b> Votre liste et vos rapports sont gardés dans votre navigateur.' }
    ],
    steps: [
      { en: 'Open <b>falterline.novafox.fr</b> in any web browser.', fr: 'Ouvrez <b>falterline.novafox.fr</b> dans n’importe quel navigateur.' },
      { en: 'Answer the guided setup, or start from a ready list.', fr: 'Répondez à la configuration guidée, ou partez d’une liste toute prête.' },
      { en: 'Open <b>Simulate</b>, pick a scenario and press <b>Play</b>.', fr: 'Ouvrez <b>Simuler</b>, choisissez un scénario et appuyez sur <b>Lecture</b>.' }
    ],
    primary: { url: 'https://falterline.novafox.fr', label: { en: 'Open Falterline', fr: 'Ouvrir Falterline' }, icon: 'open' },
    source: 'https://github.com/LukaLaurent/Falterline'
  },
  {
    id: 'catalab', name: 'Catalab', icon: 'catalab.svg', shots: ['catalab-1.jpg', 'catalab-2.jpg', 'catalab-3.jpg'],
    kind: { en: 'Web app to practise on a Cisco switch', fr: 'Appli web pour s’entraîner sur un switch Cisco' },
    platform: 'web', langs: 'EN / FR',
    short: { en: 'A Cisco Catalyst 9200L in your browser. Type real IOS XE commands and plug devices into its ports.', fr: 'Un Cisco Catalyst 9200L dans votre navigateur. Tapez de vraies commandes IOS XE et branchez des appareils sur ses ports.' },
    about: [
      { en: 'Catalab simulates a Catalyst C9200L-48P-4X with 48 PoE+ ports and 4 SFP+ uplinks. It boots like the real switch and answers like IOS XE 17.9, with abbreviations, ? help, Tab completion, error markers and output filters.', fr: 'Catalab simule un Catalyst C9200L-48P-4X avec 48 ports PoE+ et 4 uplinks SFP+. Il démarre comme le vrai switch et répond comme IOS XE 17.9, avec les abréviations, l’aide ?, la complétion par Tab, les marqueurs d’erreur et les filtres de sortie.' },
      { en: 'Click a port to plug in a PC, an IP phone or another switch, and watch spanning tree, port security, BPDU guard, PoE and CDP react like they do on real hardware.', fr: 'Cliquez sur un port pour brancher un PC, un téléphone IP ou un autre switch, et regardez le spanning tree, la sécurité de port, le BPDU guard, le PoE et le CDP réagir comme sur du vrai matériel.' }
    ],
    features: [
      { en: '<b>Real CLI.</b> VLANs, trunks, EtherChannel, SVIs, ACLs, SSH, users and much more.', fr: '<b>Vraie CLI.</b> VLAN, trunks, EtherChannel, SVI, ACL, SSH, utilisateurs et bien plus.' },
      { en: '<b>Live front panel.</b> Port LEDs follow the link and spanning tree state.', fr: '<b>Façade vivante.</b> Les LED des ports suivent l’état du lien et du spanning tree.' },
      { en: '<b>Saves like a switch.</b> write memory, reload and erase startup-config behave as expected.', fr: '<b>Enregistre comme un switch.</b> write memory, reload et erase startup-config se comportent comme prévu.' },
      { en: '<b>Stays on your device.</b> The saved config lives in your browser, nothing goes online.', fr: '<b>Reste sur votre appareil.</b> La config enregistrée reste dans votre navigateur, rien ne part en ligne.' }
    ],
    steps: [
      { en: 'Open <b>catalab.novafox.fr</b> in any web browser.', fr: 'Ouvrez <b>catalab.novafox.fr</b> dans n’importe quel navigateur.' },
      { en: 'Press Enter in the console, type <b>enable</b>, then configure the switch like a real one.', fr: 'Appuyez sur Entrée dans la console, tapez <b>enable</b>, puis configurez le switch comme un vrai.' },
      { en: 'Open the Ports tab to plug devices in, and use <b>Reset</b> to start again from a blank switch.', fr: 'Ouvrez l’onglet Ports pour brancher des appareils, et utilisez <b>Réinitialiser</b> pour repartir d’un switch vierge.' }
    ],
    primary: { url: 'https://catalab.novafox.fr', label: { en: 'Open Catalab', fr: 'Ouvrir Catalab' }, icon: 'open' },
    source: 'https://github.com/LukaLaurent/Catalab'
  },
  {
    id: 'switchsmith', name: 'Switchsmith', formerly: ['switchdeck'], icon: 'switchsmith.svg', shots: ['switchsmith-1.jpg', 'switchsmith-2.jpg', 'switchsmith-3.jpg', 'switchsmith-4.jpg', 'switchsmith-5.jpg'],
    kind: { en: 'Windows app for network switches', fr: 'Appli Windows pour switchs réseau' },
    platform: 'windows', langs: 'EN / FR',
    short: { en: 'Connects to Cisco, Aruba, Alcatel, Huawei and other switches over SSH, Telnet or the serial console and pushes saved port templates in a few clicks.', fr: 'Se connecte aux switchs Cisco, Aruba, Alcatel, Huawei et d’autres marques en SSH, en Telnet ou par la console série et déploie des modèles de port en quelques clics.' },
    about: [
      { en: 'Switchsmith is for network technicians who configure the same kind of port again and again. Save a template once, pick the ports on a picture of the switch, and Switchsmith types the commands for you.', fr: 'Switchsmith s’adresse aux techniciens réseau qui configurent souvent les mêmes types de ports. Enregistrez un modèle une fois, choisissez les ports sur une image du switch, et Switchsmith tape les commandes à votre place.' },
      { en: 'The visual view shows every port of the switch: click one to see its settings, change them or turn it off. A full terminal is there for everything else, and lab switches let you try it without any hardware.', fr: 'La vue visuelle montre tous les ports du switch : cliquez sur l’un d’eux pour voir ses réglages, les modifier ou le désactiver. Un vrai terminal est là pour tout le reste, et des switchs de test permettent de l’essayer sans matériel.' }
    ],
    features: [
      { en: '<b>SSH, Telnet and serial.</b> Connect over the network or with a console cable, and choose the algorithms, key file or parity when a switch needs it.', fr: '<b>SSH, Telnet et série.</b> Connexion par le réseau ou avec un câble console, avec le choix des algorithmes, du fichier de clé ou de la parité quand un switch le demande.' },
      { en: '<b>Remote Desktop.</b> Keep your remote computers in the same list and open them in a tab or full screen.', fr: '<b>Bureau à distance.</b> Gardez vos ordinateurs distants dans la même liste et ouvrez-les dans un onglet ou en plein écran.' },
      { en: '<b>Port templates.</b> Save, import and export templates, for ports or the whole switch, with values filled in or asked at each deployment, as free text, a list of choices or a number.', fr: '<b>Modèles de port.</b> Enregistrez, importez et exportez des modèles, pour des ports ou tout le switch, avec des valeurs préremplies ou demandées à chaque déploiement, en texte libre, en liste de choix ou en nombre.' },
      { en: '<b>The right template for each switch.</b> Switchsmith finds the brand a template is made for from its commands, you can set the brand or model yourself, and it warns you before using it on another kind of switch.', fr: '<b>Le bon modèle pour chaque switch.</b> Switchsmith reconnaît la marque d’un modèle à ses commandes, vous pouvez choisir la marque ou le modèle de switch vous-même, et vous êtes prévenu avant de l’utiliser sur un autre type de switch.' },
      { en: '<b>Visual view.</b> See each port on a picture of the switch, change its description, mode or VLAN, or turn it on and off.', fr: '<b>Vue visuelle.</b> Voyez chaque port sur une image du switch, changez sa description, son mode ou son VLAN, activez-le ou désactivez-le.' },
      { en: '<b>Roll back.</b> The configuration is saved before each deployment, and one click puts it back.', fr: '<b>Retour en arrière.</b> La configuration est sauvegardée avant chaque déploiement, et un clic la remet.' },
      { en: '<b>Backup and import.</b> Save the ports and VLANs of a switch to a file and put them back later.', fr: '<b>Sauvegarde et import.</b> Enregistrez les ports et VLAN d’un switch dans un fichier et remettez-les plus tard.' },
      { en: '<b>Folders.</b> Organize your switches by site or floor, drag them into the order you want, move several at once, and export or import them, with encrypted passwords if you want.', fr: '<b>Dossiers.</b> Rangez vos switchs par site ou par étage, glissez-les dans l’ordre voulu, déplacez-en plusieurs à la fois, exportez-les et importez-les, avec les mots de passe chiffrés si vous voulez.' },
      { en: '<b>Map.</b> Place your switches and folders on a floor plan or your own picture, link them with cables, add texts, and check which ones answer, in green or red. Maps can be exported and imported.', fr: '<b>Carte.</b> Placez vos switchs et vos dossiers sur un plan ou votre propre image, reliez-les avec des câbles, ajoutez des textes, et vérifiez ceux qui répondent, en vert ou en rouge. Les cartes s’exportent et s’importent.' },
      { en: '<b>Lab switches.</b> Practise safely on simulated switches of nine makers, stacks included, before touching a real one.', fr: '<b>Switchs de test.</b> Entraînez-vous sans risque sur des switchs simulés de neuf fabricants, stacks compris, avant de toucher un vrai switch.' }
    ],
    steps: [
      { en: 'Choose a download on this page. The Microsoft Store is the simplest, and each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Le Microsoft Store est le plus simple, et chaque bouton vous montre comment installer.' },
      { en: 'Add a switch with its address and login, or start with a lab switch.', fr: 'Ajoutez un switch avec son adresse et ses identifiants, ou commencez avec un switch de test.' },
      { en: 'Open Deploy, choose a template, click the ports and send.', fr: 'Ouvrez Déployer, choisissez un modèle, cliquez sur les ports et envoyez.' }
    ],
    switches: require('./switches.js'),
    downloads: { store: '9NPR7KD8WMZ4', setup: 'https://github.com/LukaLaurent/Switchsmith/releases/latest/download/Switchsmith-Setup.exe', zip: 'https://github.com/LukaLaurent/Switchsmith/archive/refs/heads/main.zip' },
    source: 'https://github.com/LukaLaurent/Switchsmith',
  },
  {
    id: 'listnook', name: 'Listnook', icon: 'listnook.svg', shots: ['listnook-1.jpg', 'listnook-2.jpg'],
    kind: { en: 'Android list app and widget', fr: 'Appli de listes et widget Android' },
    platform: 'android', langs: 'EN / FR',
    short: { en: 'Your to do and shopping lists on your home screen. Add items from the widget, tap the cross when they are done.', fr: 'Vos listes de tâches et de courses sur l’écran d’accueil. Ajoutez depuis le widget, touchez la croix quand c’est fait.' },
    about: [
      { en: 'Listnook puts a list on your home screen. Tap the bar to write, press Enter to add, and tap the cross next to an item to remove it. You do not need to open the app.', fr: 'Listnook met une liste sur votre écran d’accueil. Touchez la barre pour écrire, validez pour ajouter, et touchez la croix à côté d’un élément pour le retirer. Pas besoin d’ouvrir l’appli.' },
      { en: 'Make as many lists as you want. Shopping lists suggest products while you type: start with “pota” and it shows Potatoes. It knows about 1,400 products in English and French, from food to clothes, tools and school supplies.', fr: 'Créez autant de listes que vous voulez. Les listes de courses proposent des produits pendant la saisie : tapez « pom » et Pommes apparaît. L’appli connaît environ 1 400 produits en français et en anglais, de l’alimentation aux vêtements, outils et fournitures scolaires.' }
    ],
    features: [
      { en: '<b>Four widget sizes.</b> Bar, small, medium or large, and you can resize each one.', fr: '<b>Quatre tailles de widget.</b> Barre, petit, moyen ou grand, et chacun est redimensionnable.' },
      { en: '<b>Your look.</b> Choose the background, opacity, button colour and text size.', fr: '<b>À votre goût.</b> Choisissez le fond, l’opacité, la couleur du bouton et la taille du texte.' },
      { en: '<b>Undo.</b> Removed the wrong item? Bring it back with one tap.', fr: '<b>Annuler.</b> Mauvais élément retiré ? Il revient en un geste.' },
      { en: '<b>Stays on your device.</b> No account, no internet access, your lists are never sent to NovaFox.', fr: '<b>Reste sur votre appareil.</b> Pas de compte, pas d’accès à internet, vos listes ne sont jamais envoyées à NovaFox.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Open Listnook, tap <b>Widget</b>, pick a size, then <b>Add to home screen</b>.', fr: 'Ouvrez Listnook, touchez <b>Widget</b>, choisissez une taille, puis <b>Ajouter à l’écran d’accueil</b>.' }
    ],
    downloads: { apk: 'https://github.com/LukaLaurent/listnook/releases/latest/download/listnook.apk' },
    source: 'https://github.com/LukaLaurent/listnook'
  },
  {
    id: 'edgeview', name: 'Edgeview', icon: 'edgeview.svg', shots: ['edgeview-1.jpg', 'edgeview-2.jpg'],
    kind: { en: 'Android app for full screen websites', fr: 'Appli Android pour sites en plein écran' },
    platform: 'android', langs: 'EN / FR',
    short: { en: 'Shows your websites in full screen on your phone. Swipe down from the top to switch between them.', fr: 'Affiche vos sites en plein écran sur votre téléphone. Glissez depuis le haut pour passer de l’un à l’autre.' },
    about: [
      { en: 'Edgeview removes the address bar and the Android bars, so a website gets the whole screen. Save the sites you use most, then swipe down from the top of the screen to pick another one.', fr: 'Edgeview retire la barre d’adresse et les barres Android pour laisser tout l’écran au site. Enregistrez vos sites préférés, puis glissez depuis le haut de l’écran pour en choisir un autre.' },
      { en: 'Sites you opened stay loaded when you switch. It also works with servers on your own network, like a home dashboard or a media server.', fr: 'Les sites ouverts restent chargés quand vous changez. L’appli marche aussi avec les serveurs de votre réseau, comme un tableau de bord domotique ou un serveur multimédia.' }
    ],
    features: [
      { en: '<b>One swipe to switch.</b> The menu slides down over the page, then gets out of the way.', fr: '<b>Un geste pour changer.</b> Le menu glisse par-dessus la page, puis disparaît.' },
      { en: '<b>Works like a browser.</b> File uploads, downloads, passwords and full screen videos.', fr: '<b>Comme un navigateur.</b> Envoi de fichiers, téléchargements, mots de passe et vidéos en plein écran.' },
      { en: '<b>Your way.</b> Keep the screen on, lock the rotation, change the text size.', fr: '<b>À votre façon.</b> Gardez l’écran allumé, bloquez la rotation, changez la taille du texte.' },
      { en: '<b>Stays on your device.</b> Your sites and settings are never sent to NovaFox.', fr: '<b>Reste sur votre appareil.</b> Vos sites et réglages ne sont jamais envoyés à NovaFox.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Tap <b>Add site</b> and type an address. Swipe down from the top to switch.', fr: 'Touchez <b>Ajouter</b> et tapez une adresse. Glissez depuis le haut pour changer de site.' }
    ],
    downloads: { apk: 'https://github.com/LukaLaurent/edgeview/releases/latest/download/edgeview.apk' },
    source: 'https://github.com/LukaLaurent/edgeview'
  },
  {
    id: 'speakermap', name: 'Speakermap', icon: 'speakermap.svg', shots: ['speakermap-1.jpg', 'speakermap-2.jpg'],
    kind: { en: 'Android app for network speakers', fr: 'Appli Android pour haut-parleurs réseau' },
    platform: 'android', langs: 'EN / FR',
    short: { en: 'Plays sounds and voice messages on the Axis network speakers of a site, from buttons or a plan.', fr: 'Diffuse des sons et des messages vocaux sur les haut-parleurs réseau Axis d’un site, depuis des boutons ou un plan.' },
    about: [
      { en: 'Speakermap puts your site’s speakers on your phone. Tap one on the plan to play a sound there, or send it to all of them at once.', fr: 'Speakermap met les haut-parleurs de votre site sur votre téléphone. Touchez-en un sur le plan pour y jouer un son, ou envoyez-le à tous en même temps.' },
      { en: 'It is made for speakers that use the Axis VAPIX interface, such as the C1310-E, and can also send HTTP requests to other devices. This is an early version, so test it on your own speakers and do not rely on it as your only safety alarm. Speakermap is not affiliated with Axis Communications.', fr: 'L’appli est faite pour les haut-parleurs qui utilisent l’interface VAPIX d’Axis, comme le C1310-E, et peut aussi envoyer des requêtes HTTP à d’autres appareils. C’est une première version : testez-la sur vos haut-parleurs et n’en faites pas votre seule alarme de sécurité. Speakermap n’est pas affilié à Axis Communications.' }
    ],
    features: [
      { en: '<b>Your own buttons.</b> Each one plays a sound or sends one or more HTTP requests.', fr: '<b>Vos propres boutons.</b> Chacun joue un son ou envoie une ou plusieurs requêtes HTTP.' },
      { en: '<b>Voice messages.</b> Hold to record, listen, then send.', fr: '<b>Messages vocaux.</b> Maintenez pour enregistrer, écoutez, puis envoyez.' },
      { en: '<b>Site plan.</b> Import a picture or a PDF and place your speakers on it. It is optional.', fr: '<b>Plan du site.</b> Importez une image ou un PDF et placez-y vos haut-parleurs. C’est facultatif.' },
      { en: '<b>Stays on your network.</b> Your phone talks directly to your speakers. Nothing is sent to NovaFox.', fr: '<b>Reste sur votre réseau.</b> Votre téléphone parle directement à vos haut-parleurs. Rien n’est envoyé à NovaFox.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Connect to the same network as your speakers, then add them in the settings with their address and login.', fr: 'Connectez-vous au même réseau que vos haut-parleurs, puis ajoutez-les dans les réglages avec leur adresse et leur identifiant.' }
    ],
    downloads: { apk: 'https://github.com/LukaLaurent/speakermap/releases/latest/download/speakermap.apk' },
    source: 'https://github.com/LukaLaurent/speakermap'
  },
  {
    id: 'twinphone', name: 'Twinphone', icon: 'twinphone.svg', shots: ['twinphone-1.jpg', 'twinphone-2.jpg', 'twinphone-3.jpg'],
    kind: { en: 'Windows and Android app for a second phone', fr: 'Appli Windows et Android pour un second téléphone' },
    platform: 'pcphone', langs: 'EN / FR',
    short: { en: 'Runs Android phones on your PC and opens them full screen on your real phone, like a second phone.', fr: 'Fait tourner des téléphones Android sur votre PC et les ouvre en plein écran sur votre vrai téléphone, comme un second téléphone.' },
    about: [
      { en: 'Twinphone sits in the Windows tray and runs virtual Android phones with Google’s official emulator. Create one in a few clicks, or use one you already have, MuMu Player included.', fr: 'Twinphone se place dans la barre des tâches de Windows et fait tourner des téléphones Android virtuels avec l’émulateur officiel de Google. Créez-en un en quelques clics, ou utilisez celui que vous avez déjà, MuMu Player compris.' },
      { en: 'The phone app finds your PC on the Wi-Fi and shows the virtual phone full screen, with touch, sound and rotation. Tap with three fingers to open a small menu, and Lock me in keeps your gestures inside.', fr: 'L’appli du téléphone trouve votre PC sur le Wi-Fi et affiche le téléphone virtuel en plein écran, avec le toucher, le son et la rotation. Touchez avec trois doigts pour ouvrir un petit menu, et Me garder dedans garde vos gestes à l’intérieur.' }
    ],
    features: [
      { en: '<b>A second phone.</b> Other apps and accounts, on the phone you already carry.', fr: '<b>Un second téléphone.</b> D’autres applis et comptes, sur le téléphone que vous avez déjà.' },
      { en: '<b>Fits your screen.</b> The virtual phone takes the size and shape of your real one.', fr: '<b>À la taille de votre écran.</b> Le téléphone virtuel prend la taille et la forme du vôtre.' },
      { en: '<b>Starts when you need it.</b> Open a phone that is off and the PC starts it for you.', fr: '<b>Démarre quand il faut.</b> Ouvrez un téléphone éteint et le PC le démarre pour vous.' },
      { en: '<b>Your own keyboard.</b> Type with your phone’s keyboard, even on virtual phones that show none, like MuMu Player.', fr: '<b>Votre propre clavier.</b> Écrivez avec le clavier de votre téléphone, même sur les téléphones virtuels qui n’en affichent pas, comme MuMu Player.' },
      { en: '<b>Floating button.</b> Turn it on for keyboard, back, home and more, one tap away, and move it where you like.', fr: '<b>Bouton flottant.</b> Activez-le pour avoir clavier, retour, accueil et plus à portée de pouce, et placez-le où vous voulez.' },
      { en: '<b>Stays on your network.</b> Your phone and PC talk directly over your Wi-Fi. Nothing is sent to NovaFox.', fr: '<b>Reste sur votre réseau.</b> Votre téléphone et votre PC se parlent directement par votre Wi-Fi. Rien n’est envoyé à NovaFox.' }
    ],
    steps: [
      { en: 'Install Twinphone on your Windows PC with the setup file or the zip. Each button shows you how.', fr: 'Installez Twinphone sur votre PC Windows avec l’installateur ou le zip. Chaque bouton vous montre comment.' },
      { en: 'Install the phone app on your Android phone.', fr: 'Installez l’appli du téléphone sur votre Android.' },
      { en: 'Connect both to the same Wi-Fi, choose your PC in the app and type the code it shows.', fr: 'Connectez les deux au même Wi-Fi, choisissez votre PC dans l’appli et tapez le code qu’il affiche.' }
    ],
    downloads: { setup: 'https://github.com/LukaLaurent/twinphone/releases/latest/download/Twinphone-Setup.exe', zip: 'https://github.com/LukaLaurent/twinphone/archive/refs/heads/main.zip', apk: 'https://github.com/LukaLaurent/twinphone/releases/latest/download/twinphone.apk' },
    source: 'https://github.com/LukaLaurent/twinphone'
  },
  {
    id: 'wisekiosk', name: 'WiseKiosk', icon: 'wisekiosk.png', shots: ['wisekiosk-1.jpg'],
    kind: { en: 'Android app for kiosks', fr: 'Appli Android pour kiosques' },
    platform: 'android', langs: 'EN',
    short: { en: 'Turns an Android phone or tablet into a locked kiosk that shows one webpage, fullscreen and nothing else.', fr: 'Transforme un téléphone ou une tablette Android en kiosque verrouillé qui affiche une seule page web, en plein écran.' },
    about: [
      { en: 'WiseKiosk is for shop counters, meeting rooms, menus and info points. Choose a webpage and the device shows it fullscreen, without the usual Android buttons and notifications getting in the way.', fr: 'WiseKiosk est fait pour les comptoirs, les salles de réunion, les menus et les points d’information. Choisissez une page web et l’appareil l’affiche en plein écran, sans les boutons et notifications Android habituels.' },
      { en: 'Settings are protected by a password, and the kiosk can start on its own when the device turns on.', fr: 'Les réglages sont protégés par un mot de passe, et le kiosque peut démarrer tout seul à l’allumage de l’appareil.' }
    ],
    features: [
      { en: '<b>Saved pages.</b> Keep a list of pages and switch between them.', fr: '<b>Pages enregistrées.</b> Gardez une liste de pages et passez de l’une à l’autre.' },
      { en: '<b>Settings password.</b> Visitors cannot leave the kiosk.', fr: '<b>Mot de passe des réglages.</b> Les visiteurs ne peuvent pas quitter le kiosque.' },
      { en: '<b>Start on boot.</b> The kiosk comes back after a restart.', fr: '<b>Démarrage automatique.</b> Le kiosque revient après un redémarrage.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Open WiseKiosk, choose the page to show and set a settings password.', fr: 'Ouvrez WiseKiosk, choisissez la page à afficher et définissez un mot de passe pour les réglages.' }
    ],
    downloads: { apk: 'https://lukalaurent.github.io/WiseKiosk/WiseKiosk.apk' },
    source: 'https://github.com/LukaLaurent/WiseKiosk',
  },
  {
    id: 'taskweb', name: 'TaskWeb', icon: 'taskweb.png', shots: ['taskweb-1.jpg'],
    kind: { en: 'Chrome extension for web automation', fr: 'Extension Chrome pour automatiser le web' },
    platform: 'chrome', langs: 'EN',
    short: { en: 'Automates clicks, waits and simple conditions on any webpage with small scripts you build by pointing.', fr: 'Automatise clics, attentes et conditions simples sur une page web avec de petits scripts créés en pointant.' },
    about: [
      { en: 'TaskWeb takes care of the repetitive things you do on websites. Build a short script step by step: click this button, wait until that text appears, fill this field, repeat.', fr: 'TaskWeb s’occupe des tâches répétitives que vous faites sur les sites. Créez un petit script étape par étape : cliquer sur ce bouton, attendre que ce texte apparaisse, remplir ce champ, recommencer.' },
      { en: 'You pick elements right on the page, so there is no code to write. Scripts are kept in a library and run in one click.', fr: 'Vous choisissez les éléments directement sur la page, sans code à écrire. Les scripts sont rangés dans une bibliothèque et se lancent en un clic.' }
    ],
    features: [
      { en: '<b>Point and pick.</b> Select elements on the page instead of writing selectors.', fr: '<b>Pointer et choisir.</b> Sélectionnez les éléments sur la page au lieu d’écrire des sélecteurs.' },
      { en: '<b>Waits and conditions.</b> Wait for an element, a text or a delay before the next step.', fr: '<b>Attentes et conditions.</b> Attendez un élément, un texte ou un délai avant l’étape suivante.' },
      { en: '<b>Script library.</b> Save, rename and run your scripts in one click.', fr: '<b>Bibliothèque de scripts.</b> Enregistrez, renommez et lancez vos scripts en un clic.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Click the TaskWeb icon, build your script step by step and run it.', fr: 'Cliquez sur l’icône TaskWeb, créez votre script étape par étape et lancez-le.' }
    ],
    downloads: { zip: 'https://github.com/LukaLaurent/TaskWeb/archive/refs/heads/main.zip' },
    source: 'https://github.com/LukaLaurent/TaskWeb',
  },
  {
    id: 'taskblocks', name: 'TaskBlocks', icon: 'taskblocks.svg', shots: ['taskblocks-1.jpg', 'taskblocks-2.jpg'],
    kind: { en: 'Minecraft mod for automation scripts', fr: 'Mod Minecraft pour scripts d’automatisation' },
    platform: 'minecraft', langs: 'EN',
    short: { en: 'Write small scripts or record your moves, then replay them in Minecraft with one key.', fr: 'Écrivez de petits scripts ou enregistrez vos gestes, puis rejouez-les dans Minecraft d’une touche.' },
    about: [
      { en: 'TaskBlocks is a client-side Fabric mod that runs simple text scripts inside Minecraft. Move, mine, click, type in chat and wait, with variables, conditions, loops and functions when you need them.', fr: 'TaskBlocks est un mod Fabric côté client qui exécute de simples scripts texte dans Minecraft. Se déplacer, miner, cliquer, écrire dans le chat et attendre, avec variables, conditions, boucles et fonctions si besoin.' },
      { en: 'You do not have to write anything by hand: the macro recorder turns your own movement into a working script. Nothing is needed on the server.', fr: 'Rien ne vous oblige à écrire à la main : l’enregistreur de macro transforme vos propres gestes en script prêt à l’emploi. Rien à installer sur le serveur.' }
    ],
    features: [
      { en: '<b>In-game manager.</b> Press J to create, run and organise your scripts.', fr: '<b>Gestionnaire en jeu.</b> Appuyez sur J pour créer, lancer et ranger vos scripts.' },
      { en: '<b>A real little language.</b> Variables, if, loops, functions and maths.', fr: '<b>Un vrai petit langage.</b> Variables, conditions, boucles, fonctions et calculs.' },
      { en: '<b>Event listeners.</b> React to low health, a full inventory or a nearby mob.', fr: '<b>Écouteurs d’événements.</b> Réagissez à une vie basse, un inventaire plein ou un monstre proche.' },
      { en: '<b>Macro recorder.</b> Record your moves and camera into a script.', fr: '<b>Enregistreur de macro.</b> Enregistrez vos gestes et la caméra dans un script.' }
    ],
    steps: [
      { en: 'Choose a download on this page. Each button shows you how to install.', fr: 'Choisissez un téléchargement sur cette page. Chaque bouton vous montre comment installer.' },
      { en: 'Start the game and press <b>J</b> to open the script menu.', fr: 'Lancez le jeu et appuyez sur <b>J</b> pour ouvrir le menu des scripts.' }
    ],
    downloads: { jar: 'https://github.com/LukaLaurent/TaskBlocks/releases/latest' },
    source: 'https://github.com/LukaLaurent/TaskBlocks',
  }
];

const games = [
  {
    id: 'ninefold', name: 'Ninefold', icon: 'ninefold.svg', url: 'https://ninefold.novafox.fr', shots: ['ninefold-1.jpg', 'ninefold-2.jpg', 'ninefold-3.jpg', 'ninefold-4.jpg'],
    kind: { en: 'Daily games', fr: 'Jeux du jour' },
    genre: { en: 'Puzzle', fr: 'Réflexion' }, account: { en: 'Not needed', fr: 'Aucun compte' }, saves: { en: 'On your device', fr: 'Sur votre appareil' },
    short: { en: 'Nine small games on one board, new every day. One try each, and the board fills with colour as you play.', fr: 'Neuf petits jeux sur un plateau, renouvelés chaque jour. Un seul essai par jeu, et le plateau se colore au fil des parties.' },
    about: [
      { en: 'Ninefold brings nine quick games together on a three by three board. Each day at midnight, every game gets a new puzzle, and you have one try at each. Most take a minute or two.', fr: 'Ninefold réunit neuf jeux rapides sur un plateau de trois sur trois. Chaque jour à minuit, chaque jeu propose une nouvelle partie, avec un seul essai. La plupart durent une minute ou deux.' },
      { en: 'Some games make you think, like Lanterns, Trail, Quilt and Cipher. Others test your eye and your timing, like Hue, Stop, Stack and Putt. Word is the five-letter guessing game, in English or French.', fr: 'Certains jeux font réfléchir, comme Lanternes, Tracé, Patchwork et Code. D’autres testent l’œil et les réflexes, comme Teinte, Chrono, Pile et Golf. Mot est le jeu du mot de cinq lettres, en français ou en anglais.' }
    ],
    features: [
      { en: '<b>Nine games a day.</b> Logic, words, mini golf, reflexes and colours.', fr: '<b>Neuf jeux par jour.</b> Logique, mots, mini-golf, réflexes et couleurs.' },
      { en: '<b>The same for everyone.</b> Compare your day with friends on the same puzzles.', fr: '<b>Les mêmes pour tous.</b> Comparez votre journée avec vos amis sur les mêmes parties.' },
      { en: '<b>Stars and streaks.</b> Up to 27 stars a day, with your last 28 days at a glance.', fr: '<b>Étoiles et séries.</b> Jusqu’à 27 étoiles par jour, et vos 28 derniers jours en un coup d’œil.' },
      { en: '<b>Share your board.</b> Get a clean picture of your day and your score.', fr: '<b>Partagez votre plateau.</b> Obtenez une belle image de votre journée et de votre score.' }
    ],
    steps: [
      { en: 'Pick any tile on the board. The rules fit in a few lines.', fr: 'Choisissez une case du plateau. Les règles tiennent en quelques lignes.' },
      { en: 'Play your one try of the day. You can leave and come back to it.', fr: 'Jouez votre essai du jour. Vous pouvez quitter et reprendre plus tard.' },
      { en: 'Earn up to three stars per game and fill the board.', fr: 'Gagnez jusqu’à trois étoiles par jeu et remplissez le plateau.' },
      { en: 'Come back tomorrow to keep your streak.', fr: 'Revenez demain pour garder votre série.' }
    ],
    controls: [
      [{ en: 'Tap, click or drag', fr: 'Toucher, cliquer ou glisser' }, { en: 'Play every game', fr: 'Jouer à tous les jeux' }],
      [{ en: 'Keyboard', fr: 'Clavier' }, { en: 'Type letters in Word, arrow keys on the grids', fr: 'Taper les lettres dans Mot, flèches sur les grilles' }]
    ],
  },
  {
    id: 'vectorforge', name: 'Vectorforge', icon: 'vectorforge.svg', url: 'https://vectorforge.novafox.fr', shots: ['vectorforge-1.jpg', 'vectorforge-2.jpg', 'vectorforge-3.jpg', 'vectorforge-4.jpg'],
    kind: { en: 'Factory defence game', fr: 'Jeu de défense d’usine' },
    genre: { en: 'Strategy', fr: 'Stratégie' }, account: { en: 'Google sign-in required', fr: 'Connexion Google obligatoire' }, saves: { en: 'Online, on our server', fr: 'En ligne, sur notre serveur' }, video: 'vectorforge.webm',
    short: { en: 'Build a neon factory around the last core, power your towers with what it makes, and hold an endless grid against the rifts.', fr: 'Construisez une usine néon autour du dernier noyau, alimentez vos tours avec ce qu’elle produit et tenez une grille sans fin face aux failles.' },
    about: [
      { en: 'Vectorforge mixes a factory game with a tower defence on one big grid you can zoom in and out of. Drills mine ore, smelters and labs turn it into plates, circuits and data, and every tower you build guards the lanes that lead from the rifts to your core.', fr: 'Vectorforge mêle jeu d’usine et tower defense sur une grande grille que l’on peut zoomer à volonté. Les foreuses extraient le minerai, les fonderies et les labos le transforment en plaques, circuits et données, et chaque tour protège les chemins qui mènent des failles à votre noyau.' },
      { en: 'Grow the grid to reach richer ore, but every new ring can wake another rift. Pass exams to climb from hunter rank E to SS, raid harder rifts for runes and gear, and see how high you can push the threat. Your factory keeps working while you are away.', fr: 'Agrandissez la grille pour atteindre de meilleurs minerais, mais chaque nouvel anneau peut réveiller une faille. Passez des examens pour monter du rang de chasseur E à SS, raidez des failles plus dures pour des runes et de l’équipement, et voyez jusqu’où vous pouvez pousser la menace. Votre usine continue de tourner pendant votre absence.' }
    ],
    features: [
      { en: '<b>Factory meets defence.</b> Mine, smelt and research to make your towers stronger.', fr: '<b>Usine et défense.</b> Extrayez, fondez et recherchez pour renforcer vos tours.' },
      { en: '<b>Hunter ranks.</b> Pass an exam to open each new grade of rifts, from E to SS.', fr: '<b>Rangs de chasseur.</b> Passez un examen pour ouvrir chaque nouveau rang de failles, de E à SS.' },
      { en: '<b>Weekly leaderboard.</b> The top 100 win diamonds and sigils every Monday.', fr: '<b>Classement hebdomadaire.</b> Les 100 premiers gagnent diamants et sigils chaque lundi.' },
      { en: '<b>Runs on any computer.</b> Performance settings for older machines and phones.', fr: '<b>Tourne partout.</b> Des réglages de performances pour les machines et téléphones anciens.' }
    ],
    steps: [
      { en: 'Watch the short intro, then place your first tower. The tutorial shows each step.', fr: 'Regardez la courte introduction, puis placez votre première tour. Le tutoriel montre chaque étape.' },
      { en: 'Follow the directives to build drills, smelters and a lab.', fr: 'Suivez les directives pour construire foreuses, fonderies et un labo.' },
      { en: 'Spend data on research and raise the threat when you feel strong.', fr: 'Dépensez les données en recherche et montez la menace quand vous vous sentez fort.' },
      { en: 'Expand the grid, take your rank exams and raid the rifts.', fr: 'Agrandissez la grille, passez vos examens de rang et raidez les failles.' }
    ],
    controls: [
      [{ en: 'Click or tap', fr: 'Cliquer ou toucher' }, { en: 'Build, select and upgrade', fr: 'Construire, sélectionner et améliorer' }],
      [{ en: 'Drag and wheel (pinch)', fr: 'Glisser et molette (pincer)' }, { en: 'Move and zoom the grid', fr: 'Déplacer et zoomer la grille' }],
      [{ en: 'Right click', fr: 'Clic droit' }, { en: 'Cancel placing', fr: 'Annuler la pose' }],
      ['<kbd>R</kbd> <kbd>A</kbd> <kbd>G</kbd>', { en: 'Research, arsenal and guide', fr: 'Recherche, arsenal et guide' }]
    ],
  },
  {
    id: 'hexline', name: 'The Hexline', icon: 'hexline.svg', url: 'https://hexline.novafox.fr', shots: ['hexline-1.jpg', 'hexline-2.jpg', 'hexline-3.jpg'],
    kind: { en: 'Tower defence game', fr: 'Jeu de tower defense' },
    genre: { en: 'Strategy', fr: 'Stratégie' }, account: { en: 'Google sign-in required', fr: 'Connexion Google obligatoire' }, saves: { en: 'Online, on our server', fr: 'En ligne, sur notre serveur' }, video: 'hexline.webm',
    short: { en: 'Hold the line sector after sector, grow a huge research tree and climb the daily and weekly leaderboards.', fr: 'Tenez la ligne secteur après secteur, développez un immense arbre de recherche et grimpez dans les classements du jour et de la semaine.' },
    about: [
      { en: 'The Hexline is a top-down tower defence with a clean neon look. Enemies follow the road toward your core, and you stop them by building towers on the tiles beside it. Every level has its own main enemy and a boss every ten waves.', fr: 'The Hexline est un tower defense vu de dessus au style néon épuré. Les ennemis suivent la route vers votre noyau, et vous les arrêtez en construisant des tours sur les cases autour. Chaque niveau a son ennemi principal et un boss toutes les dix vagues.' },
      { en: 'Between runs, spend what you earned in the Star tree and the Lab to make every tower stronger. Clear a level to unlock endless mode, then test yourself in daily and weekly events where the server replays each run to keep the leaderboards fair.', fr: 'Entre deux parties, dépensez vos gains dans l’arbre des étoiles et le Labo pour renforcer chaque tour. Terminez un niveau pour débloquer le mode infini, puis mesurez-vous aux autres dans les événements du jour et de la semaine, où le serveur rejoue chaque partie pour garder des classements justes.' }
    ],
    features: [
      { en: '<b>Four towers, many paths.</b> Pulse, Burst, Stasis and Needle, each with two branches and up to ten tiers.', fr: '<b>Quatre tours, beaucoup de choix.</b> Pulse, Burst, Stasis et Needle, chacune avec deux branches et jusqu’à dix tiers.' },
      { en: '<b>Sector after sector.</b> New enemies, bosses and modifiers as you go deeper.', fr: '<b>Secteur après secteur.</b> De nouveaux ennemis, boss et modificateurs à mesure que vous avancez.' },
      { en: '<b>Big research tree.</b> A Star tree and a huge Lab full of permanent upgrades.', fr: '<b>Grand arbre de recherche.</b> Un arbre des étoiles et un immense Labo plein d’améliorations permanentes.' },
      { en: '<b>Fair leaderboards.</b> Daily, weekly and per level rankings, every run checked by the server.', fr: '<b>Classements justes.</b> Classements du jour, de la semaine et par niveau, chaque partie vérifiée par le serveur.' }
    ],
    steps: [
      { en: 'Pick a level on the sector map. The first levels teach the basics as you play.', fr: 'Choisissez un niveau sur la carte des secteurs. Les premiers niveaux expliquent les bases en jouant.' },
      { en: 'Tap or click an empty tile next to the road to build a tower, and tap a tower to upgrade it.', fr: 'Touchez ou cliquez sur une case vide près de la route pour construire une tour, et touchez une tour pour l’améliorer.' },
      { en: 'Call waves early for bonus coins, and use your abilities when a boss shows up.', fr: 'Appelez les vagues en avance pour gagner des pièces bonus, et utilisez vos capacités quand un boss arrive.' },
      { en: 'Spend your credits in research between runs, then go further.', fr: 'Dépensez vos crédits en recherche entre deux parties, puis allez plus loin.' }
    ],
    controls: [
      [{ en: 'Tap or click a tile', fr: 'Toucher ou cliquer une case' }, { en: 'Build or open a tower', fr: 'Construire ou ouvrir une tour' }],
      [{ en: 'Drag or scroll', fr: 'Glisser ou molette' }, { en: 'Move and zoom the map', fr: 'Déplacer et zoomer la carte' }],
      ['<kbd>P</kbd>', { en: 'Pause', fr: 'Pause' }]
    ],
  },
  {
    id: 'buzzworks', name: 'Buzzworks', icon: 'buzzworks.svg', url: 'https://buzzworks.novafox.fr', shots: ['buzzworks-1.jpg', 'buzzworks-2.jpg', 'buzzworks-3.jpg', 'buzzworks-4.jpg'],
    kind: { en: 'Idle game', fr: 'Jeu idle' },
    genre: { en: 'Idle', fr: 'Idle' }, account: { en: 'Google sign-in optional', fr: 'Connexion Google facultative' }, saves: { en: 'On your device, online if signed in', fr: 'Sur votre appareil, en ligne si connecté' }, video: 'buzzworks.webm',
    short: { en: 'Build a honey empire, hatch a bee collection, climb weekly leagues and open new worlds.', fr: 'Bâtissez un empire du miel, faites éclore une collection d’abeilles, grimpez dans les ligues et ouvrez de nouveaux mondes.' },
    about: [
      { en: 'Buzzworks is a relaxing honey tycoon. Your bees collect nectar and turn it into honey even while you are away. Spend that honey on new buildings and upgrades, and watch the hive grow from a single box into a buzzing city.', fr: 'Buzzworks est un jeu de gestion de miel relaxant. Vos abeilles récoltent le nectar et le transforment en miel, même quand vous n’êtes pas là. Dépensez ce miel en bâtiments et améliorations, et regardez la ruche passer d’une simple boîte à une ville bourdonnante.' },
      { en: 'When growth slows down, send out a swarm to start again stronger. Hatch rare bees with special boosts, finish daily quests, compete with real players in weekly leagues and unlock new worlds with their own look.', fr: 'Quand la croissance ralentit, lancez un essaim pour repartir plus fort. Faites éclore des abeilles rares aux bonus spéciaux, terminez les quêtes du jour, affrontez de vrais joueurs dans les ligues de la semaine et débloquez de nouveaux mondes, chacun avec son style.' }
    ],
    features: [
      { en: '<b>Grows while you are away.</b> Come back to a full jar of honey.', fr: '<b>Progresse en votre absence.</b> Revenez à un pot de miel bien rempli.' },
      { en: '<b>Bee collection.</b> Hatch common to legendary bees, each with its own boost.', fr: '<b>Collection d’abeilles.</b> Faites éclore des abeilles de communes à légendaires, chacune avec son bonus.' },
      { en: '<b>Weekly leagues.</b> Climb against real players every week.', fr: '<b>Ligues de la semaine.</b> Grimpez face à de vrais joueurs chaque semaine.' },
      { en: '<b>Five worlds.</b> Crowns open new worlds and a whole essence tree.', fr: '<b>Cinq mondes.</b> Les couronnes ouvrent de nouveaux mondes et tout un arbre d’essence.' }
    ],
    steps: [
      { en: 'Tap the comb to make honey, then buy worker bees that make it on their own.', fr: 'Touchez le rayon pour faire du miel, puis achetez des abeilles ouvrières qui en font toutes seules.' },
      { en: 'Catch lucky bees for big bonuses and buy upgrades to make more honey every second.', fr: 'Attrapez les abeilles dorées pour de gros bonus et achetez des améliorations pour faire plus de miel chaque seconde.' },
      { en: 'Send out a swarm when growth slows, and keep its rewards for the next run.', fr: 'Lancez un essaim quand la croissance ralentit, et gardez ses récompenses pour la suite.' },
      { en: 'Use egg tickets to hatch bees, then crowns to open new worlds.', fr: 'Utilisez les tickets œuf pour faire éclore des abeilles, puis les couronnes pour ouvrir de nouveaux mondes.' }
    ],
    controls: [
      [{ en: 'Tap or click', fr: 'Toucher ou cliquer' }, { en: 'Collect, buy and open menus', fr: 'Récolter, acheter et ouvrir les menus' }]
    ],
  },
  {
    id: 'emberhelm', name: 'Emberhelm', icon: 'emberhelm.svg', url: 'https://emberhelm.novafox.fr', shots: ['emberhelm-1.jpg', 'emberhelm-2.jpg', 'emberhelm-3.jpg', 'emberhelm-4.jpg'],
    kind: { en: 'Survival action game', fr: 'Jeu d’action et de survie' },
    genre: { en: 'Action', fr: 'Action' }, account: { en: 'Not needed', fr: 'Aucun compte' }, saves: { en: 'On your device', fr: 'Sur votre appareil' }, video: 'emberhelm.webm',
    short: { en: 'An empty suit of armour kept alive by its last flame. Survive the night, beat its guardian and rebuild yourself piece by piece.', fr: 'Une armure vide gardée en vie par sa dernière flamme. Survivez à la nuit, battez son gardien et reconstruisez-vous pièce par pièce.' },
    about: [
      { en: 'Emberhelm is a top-down survival game with a dark fantasy mood. Each stage is one long night: hold out against waves of creatures until dawn, then face the guardian that rules the area.', fr: 'Emberhelm est un jeu de survie vu de dessus à l’ambiance dark fantasy. Chaque étape est une longue nuit : tenez face aux vagues de créatures jusqu’à l’aube, puis affrontez le gardien des lieux.' },
      { en: 'Your sword strikes on its own, so you focus on moving, dodging and timing your two skills. Every guardian you defeat gives back a piece of your armour, and the loot you carry home makes the next night a little easier.', fr: 'Votre épée frappe toute seule : vous vous concentrez sur les déplacements, les esquives et le bon moment pour vos deux compétences. Chaque gardien vaincu vous rend une pièce d’armure, et le butin rapporté rend la nuit suivante un peu plus facile.' }
    ],
    features: [
      { en: '<b>Eight stages, then Endless Night.</b> A full campaign, then see how long you last.', fr: '<b>Huit étapes, puis la Nuit sans fin.</b> Une campagne complète, puis voyez combien de temps vous tenez.' },
      { en: '<b>Gear and forge.</b> Eight gear slots with random stats, reroll and upgrade at the forge.', fr: '<b>Équipement et forge.</b> Huit emplacements aux stats aléatoires, à relancer et améliorer à la forge.' },
      { en: '<b>Skills and blessings.</b> Two active skills, a passive and a new blessing each level.', fr: '<b>Compétences et bénédictions.</b> Deux compétences actives, un passif et une bénédiction à chaque niveau.' },
      { en: '<b>Play your way.</b> Keyboard, gamepad or touch joystick.', fr: '<b>Jouez comme vous voulez.</b> Clavier, manette ou joystick tactile.' }
    ],
    steps: [
      { en: 'Move with the keyboard, a gamepad or the touch joystick. Your sword attacks automatically.', fr: 'Déplacez-vous au clavier, à la manette ou au joystick tactile. Votre épée attaque toute seule.' },
      { en: 'Survive until dawn. Reach the shrine at half time to secure your loot and heal.', fr: 'Survivez jusqu’à l’aube. Atteignez le sanctuaire à mi-parcours pour sécuriser votre butin et vous soigner.' },
      { en: 'Defeat the guardian at dawn to win back a piece of your armour.', fr: 'Battez le gardien à l’aube pour récupérer une pièce de votre armure.' },
      { en: 'Equip better gear and visit the forge, then take on the next night.', fr: 'Équipez un meilleur matériel et passez à la forge, puis affrontez la nuit suivante.' }
    ],
    controls: [
      ['<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>', { en: 'Move (arrow keys work too)', fr: 'Se déplacer (les flèches marchent aussi)' }],
      ['<kbd>Q</kbd> <kbd>E</kbd>', { en: 'Use your two skills', fr: 'Utiliser vos deux compétences' }],
      ['<kbd>Space</kbd>', { en: 'Dash', fr: 'Esquive' }],
      ['<kbd>Esc</kbd>', { en: 'Pause', fr: 'Pause' }]
    ],
  },
  {
    id: 'deepfox', name: 'Deepfox', icon: 'deepfox.svg', url: 'https://deepfox.novafox.fr', shots: ['deepfox-1.jpg', 'deepfox-2.jpg', 'deepfox-3.jpg', 'deepfox-4.jpg'],
    kind: { en: 'Digging game', fr: 'Jeu de forage' },
    genre: { en: 'Adventure', fr: 'Aventure' }, account: { en: 'Not needed', fr: 'Aucun compte' }, saves: { en: 'On your device', fr: 'Sur votre appareil' },
    short: { en: 'Dig into alien planets, bring your ore home before the fuel runs out, and face what sleeps at each core.', fr: 'Creusez des planètes inconnues, rapportez votre minerai avant la panne sèche et affrontez ce qui dort au cœur de chacune.' },
    about: [
      { en: 'Deepfox puts you in a small drilling pod with a fox at the controls. Every trip is a choice: turn back with what you have, or go a little deeper for something rarer. The further down you go, the less you can see.', fr: 'Dans Deepfox, vous pilotez une petite capsule de forage avec un renard aux commandes. Chaque sortie est un choix : rentrer avec ce que vous avez, ou descendre un peu plus pour un minerai plus rare. Plus vous descendez, moins vous y voyez.' },
      { en: 'Each planet hides its own ground, creatures and treasures, and a boss waits at every core. Sell what you bring back, upgrade the pod, and push a little further on every trip. Your progress stays in this browser.', fr: 'Chaque planète cache son sol, ses créatures et ses trésors, et un boss attend au cœur de chacune. Vendez ce que vous rapportez, améliorez la capsule et allez un peu plus loin à chaque sortie. Votre progression reste dans ce navigateur.' }
    ],
    features: [
      { en: '<b>Four planets, four bosses.</b> Each world has its own ground, ore, creatures and dangers.', fr: '<b>Quatre planètes, quatre boss.</b> Chaque monde a son sol, ses minerais, ses créatures et ses dangers.' },
      { en: '<b>Nine upgrades.</b> Drill, jetpack, fuel, light and more, all bought with what you dig up.', fr: '<b>Neuf améliorations.</b> Foreuse, jetpack, carburant, lumière et plus, toutes payées avec votre récolte.' },
      { en: '<b>Real stakes.</b> Run dry and your cargo stays in a wreck you have to dig back to.', fr: '<b>De vrais risques.</b> En cas de panne, votre cargaison reste dans une épave qu’il faut retourner chercher.' },
      { en: '<b>Plenty to find.</b> Relics, fossils, vaults, lost miners and treasure maps.', fr: '<b>Beaucoup à découvrir.</b> Reliques, fossiles, coffres, mineurs perdus et cartes au trésor.' }
    ],
    steps: [
      { en: 'Drive off the pad and drill down. A short tutorial guides your first trip.', fr: 'Quittez la plateforme et creusez vers le bas. Un court tutoriel guide votre première sortie.' },
      { en: 'Collect ore and keep an eye on your fuel.', fr: 'Ramassez du minerai et surveillez votre carburant.' },
      { en: 'Fly back to the pad to sell everything and refuel.', fr: 'Remontez à la plateforme pour tout vendre et faire le plein.' },
      { en: 'Upgrade the pod, then go deeper.', fr: 'Améliorez la capsule, puis descendez plus bas.' }
    ],
    controls: [
      [{ en: 'Arrow keys', fr: 'Flèches' }, { en: 'Drive, drill and fly', fr: 'Rouler, forer et voler' }],
      [{ en: '1 to 4', fr: '1 à 4' }, { en: 'Use a supply', fr: 'Utiliser une provision' }],
      [{ en: 'E', fr: 'E' }, { en: 'Open the base', fr: 'Ouvrir la base' }],
      [{ en: 'Drag (phone)', fr: 'Glisser (téléphone)' }, { en: 'Move in any direction', fr: 'Se déplacer dans toutes les directions' }]
    ],
  },
  {
    id: 'moonvault', name: 'MoonVault', icon: 'moonvault.svg', url: 'https://moonvault.novafox.fr', shots: ['moonvault-1.jpg', 'moonvault-2.jpg', 'moonvault-3.jpg', 'moonvault-4.jpg', 'moonvault-5.jpg'],
    kind: { en: 'Play money casino', fr: 'Casino en argent fictif' },
    genre: { en: 'Casino, play money', fr: 'Casino, argent fictif' }, account: { en: 'Google sign-in optional', fr: 'Connexion Google facultative' }, saves: { en: 'On your device, online if signed in', fr: 'Sur votre appareil, en ligne si connecté' },
    short: { en: 'Slot machines, poker, a 3D coin pusher and live duels, all with free MoonCoins. No real money, ever.', fr: 'Machines à sous, poker, pousse-pièces en 3D et duels en direct, le tout avec des MoonCoins gratuits. Jamais d’argent réel.' },
    about: [
      { en: 'MoonVault is a casino under a night sky where every coin is free. Spin themed slot machines, sit at a poker or blackjack table, drop coins in a 3D coin pusher or try quick games like Plinko, Mines and Crash.', fr: 'MoonVault est un casino sous un ciel de nuit où chaque pièce est gratuite. Lancez des machines à sous à thème, asseyez-vous à une table de poker ou de blackjack, lâchez des pièces dans un pousse-pièces en 3D ou essayez des jeux rapides comme Plinko, Mines et Crash.' },
      { en: 'MoonCoins have no value: they cannot be bought, sold or cashed out. Play alone on your device, or sign in with Google to meet other players at live tables, in duels and on the leaderboard.', fr: 'Les MoonCoins n’ont aucune valeur : ils ne s’achètent pas, ne se vendent pas et ne s’échangent pas. Jouez seul sur votre appareil, ou connectez-vous avec Google pour retrouver d’autres joueurs aux tables en direct, en duel et au classement.' }
    ],
    features: [
      { en: '<b>Play money only.</b> Free MoonCoins and a daily gift, nothing to buy.', fr: '<b>Argent fictif uniquement.</b> Des MoonCoins gratuits et un cadeau par jour, rien à acheter.' },
      { en: '<b>Lots of slot machines.</b> Each with its own theme, bonus game and free spins.', fr: '<b>Plein de machines à sous.</b> Chacune avec son thème, son jeu bonus et ses tours gratuits.' },
      { en: '<b>Live tables and duels.</b> Poker, blackjack, roulette and quick duels against players or bots.', fr: '<b>Tables et duels en direct.</b> Poker, blackjack, roulette et duels rapides contre des joueurs ou des bots.' },
      { en: '<b>3D coin pusher.</b> Six machines with prizes, bonus coins and jackpots.', fr: '<b>Pousse-pièces en 3D.</b> Six machines avec des lots, des pièces bonus et des jackpots.' }
    ],
    steps: [
      { en: 'Pick Solo to play on your device, or sign in with Google to play online.', fr: 'Choisissez Solo pour jouer sur votre appareil, ou connectez-vous avec Google pour jouer en ligne.' },
      { en: 'Choose a game in the lobby and set your bet.', fr: 'Choisissez un jeu dans le hall et réglez votre mise.' },
      { en: 'Claim your daily gift and rewards to keep playing.', fr: 'Récupérez votre cadeau du jour et vos récompenses pour continuer à jouer.' },
      { en: 'Climb the VIP levels and the leaderboard.', fr: 'Grimpez dans les niveaux VIP et au classement.' }
    ],
    controls: [
      [{ en: 'Tap or click', fr: 'Toucher ou cliquer' }, { en: 'Bet, spin and play', fr: 'Miser, lancer et jouer' }],
      ['<kbd>Space</kbd>', { en: 'Bet or spin again', fr: 'Miser ou relancer' }]
    ],
  }
];

module.exports = { apps, games };
