const tagsWeb = (extra) => [{ en: 'Free', fr: 'Gratuit' }, { en: 'Browser', fr: 'Navigateur', teal: 1 }].concat(extra || []);

const apps = [
  {
    id: 'planizo', name: 'Planizo', icon: 'planizo.svg', shots: ['planizo-1.png'],
    kind: { en: 'Web app for site plans', fr: 'Appli web de plans de site' },
    short: { en: 'Draw a site plan, then place Wi-Fi antennas, printers or any equipment on top, each on its own layer.', fr: 'Dessinez un plan de site, puis placez antennes Wi-Fi, imprimantes ou tout autre équipement, chacun sur son calque.' },
    about: [
      { en: 'Planizo is a plan editor for offices, warehouses and industrial sites. Start from an empty grid or a picture of your building, draw the walls and rooms, then add the equipment you need to keep track of.', fr: 'Planizo est un éditeur de plans pour bureaux, entrepôts et sites industriels. Partez d’une grille vide ou d’une image de votre bâtiment, dessinez les murs et les pièces, puis ajoutez les équipements à suivre.' },
      { en: 'Each kind of equipment lives on its own layer, so you can show only the Wi-Fi antennas, only the printers or everything at once. Plans are saved as files on your computer and are never sent to a server.', fr: 'Chaque type d’équipement a son propre calque : affichez seulement les antennes Wi-Fi, seulement les imprimantes, ou tout à la fois. Les plans sont enregistrés en fichiers sur votre ordinateur et ne partent jamais sur un serveur.' }
    ],
    features: [
      { en: '<b>Layers.</b> One layer per kind of equipment, each one can be shown, hidden or locked.', fr: '<b>Calques.</b> Un calque par type d’équipement, que l’on peut afficher, masquer ou verrouiller.' },
      { en: '<b>Your files stay with you.</b> Plans are saved as files on your computer, nothing goes online.', fr: '<b>Vos fichiers restent chez vous.</b> Les plans sont des fichiers sur votre ordinateur, rien ne part en ligne.' },
      { en: '<b>Nothing to install.</b> Open it in your browser and start drawing.', fr: '<b>Rien à installer.</b> Ouvrez-le dans le navigateur et commencez à dessiner.' }
    ],
    facts: { platform: { en: 'Browser', fr: 'Navigateur' }, lang: 'EN / FR', price: { en: 'Free', fr: 'Gratuit' }, data: { en: 'Stays on your computer', fr: 'Reste sur votre ordinateur' } },
    primary: { url: 'https://planizo.novafox.fr', label: { en: 'Open Planizo', fr: 'Ouvrir Planizo' }, icon: 'open' },
    source: 'https://github.com/LukaLaurent/Planizo',
    tags: tagsWeb([{ en: 'EN / FR', fr: 'EN / FR', teal: 1 }])
  },
  {
    id: 'mousefence', name: 'MouseFence', icon: 'mousefence.svg', shots: ['mousefence-1.svg'],
    kind: { en: 'Windows app', fr: 'Appli Windows' },
    short: { en: 'Keeps your mouse on one screen. Press a shortcut to lock it, press it again to free it.', fr: 'Garde la souris sur un seul écran. Un raccourci pour la bloquer, un autre appui pour la libérer.' },
    about: [
      { en: 'With two or more screens, it is easy to lose the mouse on the wrong one, or to slip off the edge of a game or a full screen app. MouseFence fixes that with one shortcut.', fr: 'Avec deux écrans ou plus, on perd vite la souris sur le mauvais écran, ou elle glisse hors d’un jeu ou d’une appli en plein écran. MouseFence règle ça avec un seul raccourci.' },
      { en: 'Press the shortcut and the mouse stays on the screen it is on. Press it again and it moves freely. A small badge confirms each change, and the app waits quietly in the system tray.', fr: 'Appuyez sur le raccourci et la souris reste sur l’écran où elle se trouve. Un nouvel appui la libère. Un petit badge confirme chaque changement, et l’appli attend discrètement dans la zone de notification.' }
    ],
    features: [
      { en: '<b>Your shortcut.</b> Ctrl + Alt + L by default, change it to anything you like.', fr: '<b>Votre raccourci.</b> Ctrl + Alt + L par défaut, à changer comme vous voulez.' },
      { en: '<b>Stays locked.</b> The lock survives screen changes and apps that try to release it.', fr: '<b>Reste bloquée.</b> Le blocage tient malgré les changements d’écran et les applis qui essaient de le lever.' },
      { en: '<b>Light and dark.</b> English or French, light, dark or system theme.', fr: '<b>Clair et sombre.</b> Anglais ou français, thème clair, sombre ou système.' }
    ],
    steps: [
      { en: 'Download the zip from GitHub and extract it anywhere.', fr: 'Téléchargez le zip depuis GitHub et extrayez-le où vous voulez.' },
      { en: 'Double-click <b>MouseFence.cmd</b>. The app starts in the system tray.', fr: 'Double-cliquez sur <b>MouseFence.cmd</b>. L’appli démarre dans la zone de notification.' },
      { en: 'Press <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>L</kbd> to lock or free the mouse.', fr: 'Appuyez sur <kbd>Ctrl</kbd> <kbd>Alt</kbd> <kbd>L</kbd> pour bloquer ou libérer la souris.' }
    ],
    facts: { platform: { en: 'Windows 11', fr: 'Windows 11' }, lang: 'EN / FR', price: { en: 'Free, open source', fr: 'Gratuit, open source' }, data: { en: 'Stays on your PC', fr: 'Reste sur votre PC' } },
    primary: { url: 'https://github.com/LukaLaurent/MouseFence/archive/refs/heads/main.zip', label: { en: 'Download', fr: 'Télécharger' }, icon: 'download' },
    source: 'https://github.com/LukaLaurent/MouseFence',
    tags: [{ en: 'Free', fr: 'Gratuit' }, { en: 'Windows 11', fr: 'Windows 11', teal: 1 }, { en: 'EN / FR', fr: 'EN / FR', teal: 1 }]
  },
  {
    id: 'screencycle', name: 'ScreenCycle', icon: 'screencycle.svg', shots: ['screencycle-1.svg', 'screencycle-2.svg'],
    kind: { en: 'Windows app', fr: 'Appli Windows' },
    short: { en: 'Turns a Windows PC into a display screen. Websites, documents and apps take turns, each for the time you choose.', fr: 'Transforme un PC Windows en écran d’affichage. Sites, documents et applis passent à tour de rôle, chacun le temps choisi.' },
    about: [
      { en: 'ScreenCycle is made for waiting rooms, receptions, workshops and any screen that should show information on its own. Build a list of websites, documents, apps and open windows, choose how long each one stays, and let it run.', fr: 'ScreenCycle est fait pour les salles d’attente, les accueils, les ateliers et tout écran qui doit afficher des informations tout seul. Créez une liste de sites, documents, applis et fenêtres, choisissez la durée de chacun, et laissez tourner.' },
      { en: 'It starts with Windows if you want, lives in the system tray and brings each item to the front at the right time.', fr: 'Il peut démarrer avec Windows, vit dans la zone de notification et met chaque élément au premier plan au bon moment.' }
    ],
    features: [
      { en: '<b>Anything on screen.</b> Websites, files, apps or windows that are already open.', fr: '<b>Tout ce qui s’affiche.</b> Sites, fichiers, applis ou fenêtres déjà ouvertes.' },
      { en: '<b>Your timing.</b> A different duration for each item.', fr: '<b>Votre rythme.</b> Une durée différente pour chaque élément.' },
      { en: '<b>Runs by itself.</b> Optional start with Windows, controls in the system tray.', fr: '<b>Tourne tout seul.</b> Démarrage avec Windows en option, commandes dans la zone de notification.' }
    ],
    steps: [
      { en: 'Download the zip from GitHub and extract it.', fr: 'Téléchargez le zip depuis GitHub et extrayez-le.' },
      { en: 'Double-click <b>ScreenCycle.cmd</b> and add the items you want to show.', fr: 'Double-cliquez sur <b>ScreenCycle.cmd</b> et ajoutez les éléments à afficher.' },
      { en: 'Press start. ScreenCycle shows each item in turn.', fr: 'Lancez. ScreenCycle affiche chaque élément à tour de rôle.' }
    ],
    facts: { platform: { en: 'Windows 11', fr: 'Windows 11' }, lang: 'EN', price: { en: 'Free, open source', fr: 'Gratuit, open source' }, data: { en: 'Stays on your PC', fr: 'Reste sur votre PC' } },
    primary: { url: 'https://github.com/LukaLaurent/ScreenCycle/archive/refs/heads/main.zip', label: { en: 'Download', fr: 'Télécharger' }, icon: 'download' },
    source: 'https://github.com/LukaLaurent/ScreenCycle',
    tags: [{ en: 'Free', fr: 'Gratuit' }, { en: 'Windows 11', fr: 'Windows 11', teal: 1 }, { en: 'EN', fr: 'EN', teal: 1 }]
  },
  {
    id: 'switchdeck', name: 'SwitchDeck', icon: 'switchdeck.svg', shots: ['switchdeck-1.jpg', 'switchdeck-2.jpg', 'switchdeck-3.jpg', 'switchdeck-4.jpg'],
    kind: { en: 'Windows app for Cisco switches', fr: 'Appli Windows pour switchs Cisco' },
    short: { en: 'Connects to Cisco switches over SSH or the serial console and pushes saved port templates in a few clicks.', fr: 'Se connecte aux switchs Cisco en SSH ou par la console série et déploie des modèles de port en quelques clics.' },
    about: [
      { en: 'SwitchDeck is for network technicians who configure the same kind of port again and again. Save a template once, pick the ports on a picture of the switch, and SwitchDeck types the commands for you.', fr: 'SwitchDeck s’adresse aux techniciens réseau qui configurent souvent les mêmes types de ports. Enregistrez un modèle une fois, choisissez les ports sur une image du switch, et SwitchDeck tape les commandes à votre place.' },
      { en: 'It includes a full terminal for everything else, and lab switches so you can try it without any hardware.', fr: 'Il inclut un vrai terminal pour tout le reste, et des switchs de test pour l’essayer sans matériel.' }
    ],
    features: [
      { en: '<b>SSH and serial.</b> Connect over the network or with a console cable.', fr: '<b>SSH et série.</b> Connexion par le réseau ou avec un câble console.' },
      { en: '<b>Port templates.</b> Save, import and export templates with default values.', fr: '<b>Modèles de port.</b> Enregistrez, importez et exportez des modèles avec leurs valeurs par défaut.' },
      { en: '<b>Visual port picker.</b> Click the ports on a picture of the switch front.', fr: '<b>Choix visuel des ports.</b> Cliquez sur les ports d’une image de la façade du switch.' },
      { en: '<b>Lab switches.</b> Practise safely before touching a real switch.', fr: '<b>Switchs de test.</b> Entraînez-vous sans risque avant de toucher un vrai switch.' }
    ],
    steps: [
      { en: 'Download the zip from GitHub, extract it and double-click <b>SwitchDeck.cmd</b>.', fr: 'Téléchargez le zip depuis GitHub, extrayez-le et double-cliquez sur <b>SwitchDeck.cmd</b>.' },
      { en: 'Add a switch with its address and login, or start with a lab switch.', fr: 'Ajoutez un switch avec son adresse et ses identifiants, ou commencez avec un switch de test.' },
      { en: 'Open Deploy, choose a template, click the ports and send.', fr: 'Ouvrez Déployer, choisissez un modèle, cliquez sur les ports et envoyez.' }
    ],
    facts: { platform: { en: 'Windows 11', fr: 'Windows 11' }, lang: 'EN / FR', price: { en: 'Free, open source', fr: 'Gratuit, open source' }, data: { en: 'Stays on your PC', fr: 'Reste sur votre PC' } },
    primary: { url: 'https://github.com/LukaLaurent/SwitchDeck/archive/refs/heads/main.zip', label: { en: 'Download', fr: 'Télécharger' }, icon: 'download' },
    source: 'https://github.com/LukaLaurent/SwitchDeck',
    tags: [{ en: 'Free', fr: 'Gratuit' }, { en: 'Windows 11', fr: 'Windows 11', teal: 1 }, { en: 'Cisco', fr: 'Cisco', teal: 1 }]
  },
  {
    id: 'wisekiosk', name: 'WiseKiosk', icon: 'wisekiosk.png', shots: ['wisekiosk-1.jpg'],
    kind: { en: 'Android app', fr: 'Appli Android' },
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
    facts: { platform: { en: 'Android', fr: 'Android' }, lang: 'EN', price: { en: 'Free', fr: 'Gratuit' }, data: { en: 'Stays on your device', fr: 'Reste sur votre appareil' } },
    primary: { url: 'https://lukalaurent.github.io/WiseKiosk/', label: { en: 'Download', fr: 'Télécharger' }, icon: 'download' },
    source: 'https://github.com/LukaLaurent/WiseKiosk',
    tags: [{ en: 'Free', fr: 'Gratuit' }, { en: 'Android', fr: 'Android', teal: 1 }, { en: 'Kiosk', fr: 'Kiosque', teal: 1 }]
  },
  {
    id: 'taskweb', name: 'TaskWeb', icon: 'taskweb.png', shots: ['taskweb-1.jpg'],
    kind: { en: 'Chrome extension', fr: 'Extension Chrome' },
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
    facts: { platform: { en: 'Chrome', fr: 'Chrome' }, lang: 'EN', price: { en: 'Free, open source', fr: 'Gratuit, open source' }, data: { en: 'Stays in your browser', fr: 'Reste dans votre navigateur' } },
    primary: { url: 'https://github.com/LukaLaurent/TaskWeb/archive/refs/heads/main.zip', label: { en: 'Download', fr: 'Télécharger' }, icon: 'download' },
    source: 'https://github.com/LukaLaurent/TaskWeb',
    tags: [{ en: 'Free', fr: 'Gratuit' }, { en: 'Chrome', fr: 'Chrome', teal: 1 }, { en: 'Automation', fr: 'Automatisation', teal: 1 }]
  },
  {
    id: 'veyra', hidden: true, name: 'Veyra', icon: 'veyra.svg', shots: ['veyra-1.jpg', 'veyra-2.jpg', 'veyra-3.jpg'],
    kind: { en: 'OSINT toolkit', fr: 'Boîte à outils OSINT' },
    short: { en: 'A self-hosted OSINT toolkit that runs on your own computer and opens in your browser.', fr: 'Une boîte à outils OSINT qui tourne sur votre ordinateur et s’ouvre dans le navigateur.' },
    about: [{ en: 'Username, email and phone lookups, certificate, DNS and IP tools. For your own accounts and authorized research.', fr: 'Recherche de pseudo, e-mail et téléphone, outils certificats, DNS et IP. Pour vos propres comptes et des recherches autorisées.' }],
    features: [],
    facts: { platform: { en: 'Windows / macOS / Linux', fr: 'Windows / macOS / Linux' }, lang: 'EN', price: { en: 'Free, open source', fr: 'Gratuit, open source' }, data: { en: 'Stays on your computer', fr: 'Reste sur votre ordinateur' } },
    primary: { url: 'https://github.com/LukaLaurent/Veyra/archive/refs/heads/main.zip', label: { en: 'Download', fr: 'Télécharger' }, icon: 'download' },
    source: 'https://github.com/LukaLaurent/Veyra',
    tags: [{ en: 'Free', fr: 'Gratuit' }, { en: 'Python', fr: 'Python', teal: 1 }]
  }
];

const games = [
  {
    id: 'hexline', name: 'The Hexline', icon: 'hexline.svg', url: 'https://hexline.novafox.fr', shots: ['hexline-1.jpg', 'hexline-2.jpg', 'hexline-3.jpg', 'hexline-4.jpg'],
    kind: { en: 'Neon tower defence', fr: 'Tower defense néon' },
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
    facts: { platform: { en: 'Browser, phone and PC', fr: 'Navigateur, téléphone et PC' }, lang: 'EN / FR', price: { en: 'Free', fr: 'Gratuit' }, account: { en: 'Google sign-in', fr: 'Connexion Google' } },
    tags: [{ en: 'Strategy', fr: 'Stratégie' }, { en: 'Free', fr: 'Gratuit' }, { en: 'Online', fr: 'En ligne', teal: 1 }, { en: 'EN / FR', fr: 'EN / FR', teal: 1 }]
  },
  {
    id: 'buzzworks', name: 'Buzzworks', icon: 'buzzworks.svg', url: 'https://buzzworks.novafox.fr', shots: ['buzzworks-1.jpg', 'buzzworks-2.jpg', 'buzzworks-3.jpg', 'buzzworks-4.jpg'],
    kind: { en: 'Cozy idle game', fr: 'Jeu idle douillet' },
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
    facts: { platform: { en: 'Browser, phone and PC', fr: 'Navigateur, téléphone et PC' }, lang: 'EN / FR', price: { en: 'Free', fr: 'Gratuit' }, account: { en: 'Optional Google sign-in', fr: 'Connexion Google facultative' } },
    tags: [{ en: 'Idle', fr: 'Idle' }, { en: 'Free', fr: 'Gratuit' }, { en: 'Casual', fr: 'Détente', teal: 1 }, { en: 'EN / FR', fr: 'EN / FR', teal: 1 }]
  },
  {
    id: 'emberhelm', name: 'Emberhelm', icon: 'emberhelm.svg', url: 'https://emberhelm.novafox.fr', shots: ['emberhelm-1.jpg', 'emberhelm-2.jpg', 'emberhelm-3.jpg', 'emberhelm-4.jpg'],
    kind: { en: 'Survival action game', fr: 'Jeu d’action et de survie' },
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
    facts: { platform: { en: 'Browser, phone and PC', fr: 'Navigateur, téléphone et PC' }, lang: 'EN / FR', price: { en: 'Free', fr: 'Gratuit' }, account: { en: 'None needed', fr: 'Aucun' } },
    tags: [{ en: 'Action', fr: 'Action' }, { en: 'Free', fr: 'Gratuit' }, { en: 'Gamepad', fr: 'Manette', teal: 1 }, { en: 'EN / FR', fr: 'EN / FR', teal: 1 }]
  }
];

module.exports = { apps, games };
