const ORDRE = {
  "Manga & anime": [
    ["Puissance dans Naruto", "un villageois de Konoha", "Kaguya"],
    ["Puissance dans Dragon Ball", "Mr. Satan", "Zeno"],
    ["Puissance dans One Piece", "un marchand de poissons", "Imu"],
    ["Puissance dans Bleach", "Keigo", "Yhwach"],
    ["Puissance dans Jujutsu Kaisen", "Ijichi", "Sukuna"],
    ["Puissance dans Demon Slayer", "un passant", "Yoriichi"],
    ["Puissance dans Hunter x Hunter", "Tonpa", "Meruem"],
    ["Puissance dans My Hero Academia", "Mineta", "All For One"],
    ["Puissance dans L'Attaque des Titans", "un villageois de Shiganshina", "Ymir Fritz"],
    ["Puissance, tous mangas confondus", "Nobita", "Zeno"],
    ["Les épéistes", "tient son sabre à l'envers", "Yoriichi"],
    ["Le QI", "ne sait pas faire ses lacets", "Light Yagami"],
    ["Le style", "s'habille dans le noir", "la classe absolue"],
    ["Les méchants", "on lui pardonne tout", "on veut le voir mourir"],
    ["Les morts les plus tristes", "bon débarras", "on pleure encore"],
    ["Les persos les plus drôles", "aussi drôle qu'un enterrement", "mort de rire"],
    ["Les persos les plus relous", "un amour", "insupportable"],
    ["À qui tu confierais ta petite sœur", "surtout pas lui", "les yeux fermés"],
    ["Les profs", "ne t'apprend rien", "te rend dix fois plus fort"],
    ["Les parents dans les mangas", "à dénoncer", "parent de l'année"],
    ["Les techniques", "chatouille", "raye la planète"],
    ["Les transformations", "change de coiffure", "tout le monde se lève"],
    ["Les animés à regarder", "à fuir", "chef-d'œuvre"],
    ["Les openings", "on passe", "interdiction de passer"],
    ["Les combats", "on s'endort", "le combat du siècle"],
    ["Les gros mangeurs", "un appétit d'oiseau", "vide le resto"],
    ["Qui survivrait à une apocalypse zombie", "mort en dix secondes", "finit roi du monde"],
    ["Les pouvoirs que tu voudrais", "garde-le", "je signe tout de suite"],
    ["Les persos les plus connus de tes parents", "jamais entendu parler", "même mamie connaît"],
    ["Les plus grands traîtres", "fidèle à mort", "a vendu tout le monde"]
  ],
  "Jeux vidéo": [
    ["Les boss les plus durs", "battu du premier coup", "manette cassée"],
    ["Les jeux auxquels jouer à vie", "désinstallé en 5 minutes", "le jeu d'une vie"],
    ["Puissance des persos de jeux vidéo", "un Goomba", "un dieu"],
    ["Les jeux qui font rager", "relaxant", "écran cassé"],
    ["Les persos de League of Legends à affronter", "un bot", "on quitte la partie"],
    ["Les Pokémon", "Magicarpe", "Arceus"],
    ["Les jeux les plus tristes", "aucune émotion", "on pleure au générique"]
  ],
  "Culture générale": [
    ["Les animaux dangereux", "un hamster", "on est déjà mort"],
    ["Les plats", "immangeable", "le meilleur repas du monde"],
    ["Les métiers", "jamais de la vie", "le métier de rêve"],
    ["Les sports fatigants", "la sieste", "on vomit ses poumons"],
    ["Les pays où partir vivre", "sans façon", "on fait les valises"],
    ["Les films", "remboursez", "à voir dix fois"],
    ["Les inventions", "totalement inutile", "on ne peut plus vivre sans"],
    ["Ce qui fait peur", "un papillon", "on ne dort plus"],
    ["Les objets relous à transporter dans le métro", "un ticket", "un piano"],
    ["Les bruits énervants", "la pluie", "la craie sur le tableau"],
    ["Les prix", "gratuit", "milliardaires seulement"],
    ["Les cadeaux d'anniversaire", "on sourit poliment", "on pleure de joie"],
    ["Les excuses pour un retard", "personne n'y croit", "imparable"],
    ["Les choses à dire à un repas de famille", "tout va bien", "bagarre générale"],
    ["Les super-pouvoirs", "complètement pourri", "maître du monde"],
    ["Les personnes connues", "connu de son voisin", "connu de toute la planète"],
    ["Les bonbons et desserts", "beurk", "on se bat pour le dernier"],
    ["Les endroits pour un premier rendez-vous", "la pire idée du monde", "mariage direct"],
    ["Les matières à l'école", "un supplice", "on en redemande"],
    ["Les vacances", "chez le dentiste", "le paradis"]
  ],
  "Manhwa": [
    ["Puissance dans Solo Leveling", "un chasseur de rang E", "Ashborn"],
    ["Puissance dans Tower of God", "un Régulier du 2e étage", "Phantaminum"],
    ["Puissance dans Omniscient Reader", "un passager du métro", "Secretive Plotter"],
    ["Puissance dans Noblesse", "Shinwoo", "Raizel"],
    ["Puissance dans The World After the Fall", "un débutant de la Tour", "Jaehwan"],
    ["Force dans Lookism", "un élève du département mode", "Gapryong Kim"],
    ["Célébrité d'un manhwa", "personne n'en a entendu parler", "Solo Leveling"],
    ["Méchanceté d'un perso de manhwa", "un ange", "une pourriture"],
    ["Style d'un perso de manhwa", "un figurant", "Sung Jinwoo"],
    ["Paresse d'un héros de manhwa", "il s'entraîne même la nuit", "Cale Henituse"],
    ["Malhonnêteté d'un héros de manhwa", "un saint", "Lloyd Frontera"],
    ["Tristesse d'un manhwa", "une comédie", "The Horizon"]
  ]
};

const NOTES = [
  "une transformation de Dragon Ball", "une mort dans L'Attaque des Titans", "un fruit du démon", "un arc de One Piece", "un Hokage",
  "un opening de manga", "un capitaine du Gotei 13", "un membre de l'Akatsuki", "un pilier de Demon Slayer", "une technique de Naruto",
  "un méchant de Dragon Ball", "un perso de Jujutsu Kaisen", "un alter de My Hero Academia", "un combat de manga", "un sabre",
  "un membre de l'équipage de Luffy", "un manga de sport", "un film Ghibli", "un manhwa", "un Pokémon",
  "un prof dans un manga", "un parent dans un manga", "un rival", "une coupe de cheveux de manga", "un duo de manga",
  "une fin de manga", "un personnage féminin", "un animal de manga", "une arme", "un Stand de JoJo",
  "un jeu vidéo", "un boss de jeu vidéo", "un fast-food", "un plat", "un dessert", "une boisson", "un pays où partir en vacances", "un métier",
  "un film", "une série", "un super-héros", "un sport", "un animal", "une matière à l'école", "un moyen de transport", "une excuse pour sécher",
  "un cadeau de Noël", "une appli de ton téléphone", "un moment de la journée", "une punition"
];

const TELEPATHIE = {
  "Manga & anime": [
    "Le meilleur combat de Naruto", "Le plus fort de One Piece", "Un perso aux cheveux blancs", "Le méchant le plus stylé", "La mort la plus triste",
    "Le manga que tout le monde a lu", "Une technique de Dragon Ball", "Un pilier de Demon Slayer", "Un membre de l'Akatsuki", "Le meilleur prof de manga",
    "Un membre de l'équipage de Luffy", "Un fruit du démon", "Un perso de Hunter x Hunter", "Un perso qui mange trop", "Un perso qui crie tout le temps",
    "Le meilleur opening", "Un perso que tout le monde déteste", "Un perso de Jujutsu Kaisen", "Le meilleur rival", "Une transformation",
    "Un manga trop long", "Le perso avec la meilleure coupe", "Un perso de Bleach", "Le meilleur duo", "Un perso qui fait peur",
    "Un Pokémon de feu", "Un légendaire", "Un perso plus fort que Goku", "Une femme badass de manga", "Un perso avec un masque",
    "Le meilleur manga de sport", "Un perso que tu voudrais comme pote", "Un film Ghibli", "Un perso de Solo Leveling", "Un perso avec des lunettes"
  ],
  "Culture générale": [
    "Un fruit rouge", "Un animal de la savane", "Une ville de France", "Un truc qu'on trouve dans un frigo", "Une garniture de pizza",
    "Un pays d'Asie", "Un super-héros", "Un prénom qui commence par M", "Une marque de sport", "Un truc qu'on oublie toujours",
    "Un chanteur ou une chanteuse", "Un métier d'enfant", "Un sport de ballon", "Un film de Noël", "Une boisson",
    "Un truc jaune", "Un chiffre entre 1 et 10", "Un truc qui pue", "Une excuse pour un retard", "Un jeu de société",
    "Un dessin animé d'enfance", "Une destination de vacances", "Un truc dans une trousse", "Un dessert", "Un animal qui vole",
    "Un instrument de musique", "Une matière à l'école", "Un jeu vidéo", "Un truc qu'on fait le dimanche", "Une couleur"
  ],
  "Manhwa": [
    "Le manhwa le plus connu", "Le plus fort des héros de manhwa", "Une ombre de Jinwoo", "Un perso de Tower of God", "Un perso d'Omniscient Reader", "Un perso de Lookism", "Le manhwa le plus surcoté", "Un héros de manhwa qui a régressé", "Une arme de héros de manhwa", "Un manhwa de baston au lycée", "Un manhwa d'arts martiaux", "Un manhwa à adapter en animé", "Un perso de manhwa trop stylé", "Le pire traître des manhwas", "Un manhwa qui fait pleurer", "Un perso de manhwa aux cheveux blancs"
  ]
};

const CITE = {
  "Manga & anime": [
    "Un membre de l'Akatsuki", "Un perso qui a le haki des rois", "Une technique de Dragon Ball", "Un fruit du démon", "Un pilier ou une lune de Demon Slayer",
    "Un perso aux cheveux blancs", "Un perso blond", "Un perso qui se bat au sabre", "Un perso mort dans son manga", "Un méchant de Naruto",
    "Un capitaine ou un lieutenant de Bleach", "Un perso de Jujutsu Kaisen", "Un élève de la seconde A de My Hero Academia", "Un perso de Hunter x Hunter", "Un Titan ou un soldat de L'Attaque des Titans",
    "Un manga terminé", "Un manga toujours en cours", "Un manga de sport", "Un manhwa", "Un film d'animation japonais",
    "Un perso avec un animal", "Un perso qui porte un chapeau", "Un perso avec des lunettes", "Un perso avec un œil spécial", "Un perso qui a perdu un bras ou une jambe",
    "Un frère ou une sœur dans un manga", "Un prof ou un maître", "Un duo de rivaux", "Un perso qui se transforme", "Un Saiyan",
    "Un pirate de One Piece hors Chapeau de paille", "Un ninja de Konoha", "Un perso de Fairy Tail", "Un perso de JoJo", "Un Pokémon de la première génération",
    "Un Pokémon légendaire", "Un perso immortel", "Un perso qui vole", "Une arme qui a un nom", "Un mangaka"
  ],
  "Jeux vidéo": [
    "Un champion de League of Legends", "Un perso de Mario Kart", "Un jeu Nintendo", "Un jeu où on meurt tout le temps", "Un boss",
    "Une console", "Un jeu de combat", "Un perso de Super Smash Bros.", "Un bloc ou un mob de Minecraft", "Un jeu de tir",
    "Un jeu sorti il y a plus de 15 ans", "Un studio de jeux vidéo", "Un jeu en monde ouvert", "Une arme de jeu vidéo"
  ],
  "Culture générale": [
    "Une capitale d'Europe", "Un pays d'Afrique", "Un pays d'Amérique", "Un président français", "Un département français",
    "Un fromage", "Un légume", "Un fruit", "Un dieu ou une déesse grecque", "Un film Marvel",
    "Un film Disney ou Pixar", "Une série", "Un sport olympique", "Un footballeur", "Une marque de voiture",
    "Un os ou un muscle", "Une planète ou un astre", "Un rappeur français", "Un animal marin", "Un oiseau",
    "Un instrument de musique", "Une langue", "Un scientifique", "Un peintre", "Un métier en -eur",
    "Un prénom de plus de 8 lettres", "Un mot anglais utilisé en français", "Un truc qu'on trouve dans une salle de bain", "Une marque de fast-food ou de soda", "Un objet qui commence par C"
  ],
  "Manhwa": [
    "Une ombre de Jinwoo", "Un chasseur de rang S de Solo Leveling", "Un Monarque de Solo Leveling", "Un perso de Tower of God", "Une constellation d'Omniscient Reader", "Un perso de Noblesse", "Un perso de Lookism", "Un manhwa avec une tour", "Un manhwa où le héros revient dans le passé", "Un manhwa qui se passe dans un jeu", "Un manhwa d'arts martiaux", "Un manhwa de baston au lycée", "Un manhwa avec une princesse ou une impératrice", "Un manhwa d'horreur", "Un manhwa adapté en animé", "Un manhwa adapté en série", "Un héros de manhwa", "Un épéiste de manhwa", "Un méchant de manhwa", "Un dragon de manhwa"
  ]
};

const CRITERES = [
  "du plus fort au plus faible", "du plus stylé au moins stylé", "du plus drôle au moins drôle", "du plus intelligent au plus bête",
  "du premier au dernier que tu prends dans ta team", "du plus flippant au plus mignon", "du plus attachant au plus relou",
  "du meilleur coloc au pire coloc", "du dernier survivant au premier mort face aux zombies", "du meilleur prof au pire prof"
];
const TOPS = {
  "Mangas et animés": ["One Piece", "Naruto", "Dragon Ball", "Bleach", "Hunter x Hunter", "L'Attaque des Titans", "Demon Slayer", "Jujutsu Kaisen", "My Hero Academia", "Death Note", "Fullmetal Alchemist", "Chainsaw Man", "One Punch Man", "Fairy Tail", "Black Clover", "Tokyo Ghoul", "Blue Lock", "Haikyu!!", "Dr. Stone", "The Promised Neverland", "Vinland Saga", "Berserk", "JoJo's Bizarre Adventure", "Seven Deadly Sins", "Sword Art Online", "Code Geass", "Spy x Family", "Dandadan", "Frieren", "Solo Leveling", "Tokyo Revengers", "Gintama", "Kuroko's Basket", "Food Wars", "Fire Force", "Mob Psycho 100", "Re:Zero", "Monster", "Baki", "Olive et Tom", "GTO", "Detective Conan"],
  "Jeux vidéo cultes": ["Minecraft", "GTA V", "Fortnite", "League of Legends", "Zelda: Breath of the Wild", "Super Mario Odyssey", "Elden Ring", "The Last of Us", "Red Dead Redemption 2", "Mario Kart", "Super Smash Bros.", "Call of Duty", "EA Sports FC", "Rocket League", "Valorant", "Overwatch", "Among Us", "God of War", "The Witcher 3", "Animal Crossing", "Pokémon", "Clash Royale", "Skyrim", "Portal 2", "Hollow Knight", "Dark Souls", "Les Sims", "Tetris"],
  "Films et séries": ["Interstellar", "Titanic", "Le Seigneur des anneaux", "Harry Potter", "Star Wars", "Avengers: Endgame", "Matrix", "Inception", "Shrek", "Le Roi Lion", "Fight Club", "Retour vers le futur", "Jurassic Park", "Intouchables", "Astérix et Obélix : Mission Cléopâtre", "Breaking Bad", "Game of Thrones", "Stranger Things", "Squid Game", "Arcane", "The Walking Dead", "La Casa de papel", "Kaamelott", "Les Simpson", "Malcolm", "Avatar", "Joker", "Spider-Man: New Generation"],
  "À manger": ["Pizza", "Burger", "Tacos français", "Kebab", "Sushis", "Ramen", "Raclette", "Pâtes carbonara", "Lasagnes", "Couscous", "Steak-frites", "Poulet frit", "Fondue savoyarde", "Tartiflette", "Paella", "Curry", "Croque-monsieur", "Quiche lorraine", "Salade César", "Blanquette", "Huîtres", "Escargots", "Brocolis", "Épinards", "Crêpes", "Tiramisu", "Glace", "Fondant au chocolat"],
  "Super-pouvoirs": ["Voler", "Se téléporter", "Lire dans les pensées", "Arrêter le temps", "Devenir invisible", "Se soigner instantanément", "Voir le futur", "Une force infinie", "Parler aux animaux", "Respirer sous l'eau", "Ne jamais dormir", "Remonter le temps", "Se dédoubler", "Contrôler le feu", "Contrôler la glace", "Traverser les murs", "Parler toutes les langues", "Changer d'apparence", "Avoir toujours de la chance", "Ne jamais vieillir", "Manger sans grossir", "Faire apparaître n'importe quel objet"],
  "Manhwas": [
    "Solo Leveling", "Tower of God", "Omniscient Reader", "The Beginning After the End", "The God of High School", "Noblesse", "Lookism", "Eleceed", "Weak Hero", "Viral Hit", "The Boxer", "Sweet Home", "Bastard", "Wind Breaker", "Hardcore Leveling Warrior", "The World After the Fall", "Return of the Mount Hua Sect", "Nano Machine", "The Legend of the Northern Blade", "SSS-Class Revival Hunter", "The Greatest Estate Developer", "Pick Me Up", "Damn Reincarnation", "Trash of the Count's Family", "Mercenary Enrollment", "Overgeared", "Kubera", "Who Made Me a Princess", "The Horizon", "True Beauty"
  ]
};

const QUIZ = {
  "Titres inversés": [
    ["La Défense des Nains", "L'Attaque des Titans"], ["Le Cahier de la Vie", "Death Note"], ["Deux Pièces", "One Piece"], ["Tête de Sorcière", "Fairy Tail"],
    ["L'Homme aux mille coups de pied", "One Punch Man"], ["Trèfle Blanc", "Black Clover"], ["Protecteur d'Anges", "Demon Slayer"], ["Pirate Soleil", "Sailor Moon"],
    ["La Clé Rouge", "Blue Lock"], ["La Récré des Sauveteurs", "Assassination Classroom"], ["Ta Garderie de Méchants", "My Hero Academia"], ["Proie x Proie", "Hunter x Hunter"],
    ["L'Humain de Paris", "Tokyo Ghoul"], ["Les Pardonneurs de Paris", "Tokyo Revengers"], ["Bouclier Science Hors Ligne", "Sword Art Online"], ["La Paix des Boissons", "Food Wars"],
    ["Faiblesse de l'Eau", "Fire Force"], ["Les Sept Vertus Vitales", "Seven Deadly Sins"], ["Le Chimiste tout en Bois", "Fullmetal Alchemist"], ["Le Patient Plume", "Dr. Stone"],
    ["Le Pays Toujours Refusé", "The Promised Neverland"], ["Régression en Groupe", "Solo Leveling"], ["La Cave du Diable", "Tower of God"], ["L'Écrivain qui ne sait rien", "Omniscient Reader"],
    ["La Fin Avant le Début", "The Beginning After the End"], ["Le Diable de la Maternelle", "The God of High School"], ["Barbie la Défunte", "Ken le Survivant"], ["Légumes en Vrac", "Fruits Basket"],
    ["Le Possédé Orange", "Blue Exorcist"], ["Le Maître Blanc", "Black Butler"], ["Le Cracheur de Corps", "Soul Eater"], ["Détruit au Sommet", "Made in Abyss"],
    ["L'Enfer du Paradis", "Hell's Paradise"], ["Ma Vérité d'Octobre", "Your Lie in April"], ["Mon Numéro", "Your Name"], ["Chihiro Reste à la Maison", "Le Voyage de Chihiro"],
    ["La Cabane Immobile", "Le Château ambulant"], ["Le Berceau des Cafards", "Le Tombeau des lucioles"], ["Teinture Noire", "Bleach"], ["Le Cube du Lézard", "Dragon Ball"],
    ["Que du Travail, Que la Mort", "No Game No Life"], ["Paysannerie", "Noblesse"], ["Le Lancer Franc Tout Doux", "Slam Dunk"], ["La Femme Petite-Cuillère", "Chainsaw Man"],
    ["La Servante des Flammes", "La Reine des neiges"], ["Aller vers le Passé", "Retour vers le futur"], ["Les Cheveux de la Montagne", "Les Dents de la mer"], ["La Paix des Planètes", "Star Wars"],
    ["Au Revoir les Marseillais", "Bienvenue chez les Ch'tis"], ["Le Petit-déj de Génies", "Le Dîner de cons"], ["Papa, j'ai eu le train", "Maman, j'ai raté l'avion"], ["Toi, beau et gentil", "Moi, moche et méchant"],
    ["Ici-bas", "Là-haut"], ["Les Fragiles", "Les Indestructibles"], ["Lent et Calme", "Fast and Furious"], ["Le Repos Facile", "Mission impossible"],
    ["Le Bruit des Loups", "Le Silence des agneaux"], ["Les Voleurs du Quartier", "Les Gardiens de la galaxie"], ["Mouton Blanc", "Black Panther"], ["La Femme en Mousse", "Iron Man"],
    ["Le Serviteur des Colliers", "Le Seigneur des anneaux"], ["Le Travail des Tabourets", "Game of Thrones"], ["Le Vivant Assis", "The Walking Dead"], ["La Cabane en Pierre", "La Casa de papel"],
    ["Comment j'ai quitté ton père", "How I Met Your Mother"], ["Rester en Taule", "Prison Break"], ["Des Gens Plus Normaux", "Stranger Things"], ["Corps Lumineux", "Dark Souls"],
    ["Jour Faible", "Fortnite"], ["Bande d'Inconnus", "League of Legends"], ["Le Silence des Vacances", "Call of Duty"], ["Le Gentil Touriste", "Resident Evil"],
    ["Câlin de Solitaires", "Clash of Clans"], ["Petits Bisous entre Sœurs", "Super Smash Bros."], ["Le Premier d'Eux", "The Last of Us"], ["La Terre des Policiers", "Sea of Thieves"],
    ["Le Mortel de la Paix", "God of War"], ["Le Paysan Bien Rempli", "Hollow Knight"], ["Humain à l'Arrêt", "Animal Crossing"], ["Loin d'Eux", "Among Us"]
  ],
  "Ça existe ?": [
    ["Un mec se réincarne en distributeur de boissons et se fait trimballer dans un donjon", "Vrai", "Reborn as a Vending Machine, I Now Wander the Dungeon"],
    ["Un ancien yakuza devenu homme au foyer fait les courses comme s'il partait en guerre", "Vrai", "La Voie du tablier"],
    ["Jésus et Bouddha partagent un appart à Tokyo pendant leurs vacances", "Vrai", "Les Vacances de Jésus et Bouddha"],
    ["Un héros se bat avec ses poils de nez", "Vrai", "Bobobo-bo Bo-bobo"],
    ["Un architecte romain voyage dans le temps grâce aux bains publics japonais", "Vrai", "Thermae Romae"],
    ["Un shônen où tout tourne autour du pain, avec des juges qui explosent de plaisir", "Vrai", "Yakitate!! Ja-pan"],
    ["Des dentistes soignent les dents d'un dragon géant", "Vrai", "The Dragon Dentist"],
    ["Un étudiant voit les microbes à l'œil nu et discute avec eux", "Vrai", "Moyashimon"],
    ["Un employé épuisé est fou de joie quand les zombies arrivent : il n'ira plus au bureau", "Vrai", "Zom 100"],
    ["Une panda roux comptable chante du death metal au karaoké pour se calmer", "Vrai", "Aggretsuko"],
    ["Des lycéennes s'affrontent en tournoi de tanks", "Vrai", "Girls und Panzer"],
    ["Un type se réincarne en épée et se fait adopter par une fille-chat", "Vrai", "Reincarnated as a Sword"],
    ["Un lycéen passe tous les cours à jouer en cachette à son bureau", "Vrai", "Tonari no Seki-kun"],
    ["Une aventurière tue des slimes tranquillement pendant 300 ans et finit niveau max", "Vrai", "I've Been Killing Slimes for 300 Years"],
    ["Une bande explore un donjon et cuisine tous les monstres qu'elle croise", "Vrai", "Gloutons et Dragons"],
    ["Un dragon s'installe chez une employée de bureau et devient sa bonne", "Vrai", "Miss Kobayashi's Dragon Maid"],
    ["Un yakuza doit garder la petite fille de son patron", "Vrai", "The Yakuza's Guide to Babysitting"],
    ["Un tueur à gages légendaire prend du poids et ouvre une supérette", "Vrai", "Sakamoto Days"],
    ["Un tonton revient de 17 ans dans un autre monde et ne pense qu'à SEGA", "Vrai", "Uncle from Another World"],
    ["Un champion de pétanque marseillais est recruté par des samouraïs", "Faux", "Inventé, mais on le lirait"],
    ["Une baguette de pain maudite prend possession de son boulanger", "Faux", "Inventé"],
    ["Un roi démon est obligé de faire son stage de troisième dans une banque", "Faux", "Inventé"],
    ["Un tournoi mondial de sieste où le perdant ne se réveille jamais", "Faux", "Inventé"],
    ["Un escargot se réincarne en pilote de Formule 1", "Faux", "Inventé"],
    ["Une grand-mère élève des titans dans son potager", "Faux", "Inventé"],
    ["Un gardien de but aveugle lit l'avenir dans ses poteaux", "Faux", "Inventé"],
    ["Un facteur ninja doit livrer dix mille lettres avant de mourir", "Faux", "Inventé"],
    ["Un chauffeur de taxi immortel transporte des dieux en grève", "Faux", "Inventé"],
    ["Un club de lycée où les duels se règlent en courses de caddies", "Faux", "Inventé"],
    ["Un notaire hérite d'une armée de fantômes et doit partager l'héritage", "Faux", "Inventé"],
    ["Un fruit du démon qui transforme ton corps en savon", "Vrai", "L'Awa Awa no Mi de Kalifa, One Piece"],
    ["Un fruit du démon qui permet d'ouvrir des portes dans l'air", "Vrai", "Le Doa Doa no Mi de Blueno, One Piece"],
    ["Un fruit du démon qui change les gens en jouets et les fait oublier de tous", "Vrai", "Le Hobi Hobi no Mi de Sugar, One Piece"],
    ["Un fruit du démon qui fait grandir à chaque compliment reçu", "Faux", "Inventé"],
    ["Un Stand collé dans ton dos qui te tue si quelqu'un voit ton dos", "Vrai", "Cheap Trick, JoJo partie 4"],
    ["Un Stand qui soigne les gens en leur faisant manger des plats italiens", "Vrai", "Pearl Jam de Tonio, JoJo partie 4"],
    ["Un Stand qui est un pylône électrique dont on ne peut plus sortir", "Vrai", "Super Fly, JoJo partie 4"],
    ["Un Stand qui vole une heure de sommeil à chaque mensonge", "Faux", "Inventé"],
    ["Un héros professionnel qui est une machine à laver", "Vrai", "Wash, My Hero Academia"],
    ["Un pouvoir qui rend réel tout ce que son utilisateur trouve drôle", "Vrai", "Celui de Takaba, Jujutsu Kaisen"],
    ["Une technique occulte qui oblige l'ennemi à parler en rimes", "Faux", "Inventé"],
    ["Un aspirateur vivant qui avale tout, sauf ce qui est en vie", "Vrai", "Blinky de Shizuku, Hunter x Hunter"],
    ["Un pouvoir Nen qui prête de l'aura avec des intérêts, comme une banque", "Vrai", "Hakoware de Knuckle, Hunter x Hunter"],
    ["Un pouvoir Nen qui ne marche que les jours fériés", "Faux", "Inventé"],
    ["Un sabre qui double le poids de ce qu'il touche à chaque coup", "Vrai", "Wabisuke d'Izuru Kira, Bleach"],
    ["Un sabre qui téléporte son porteur à chaque éternuement", "Faux", "Inventé"],
    ["Un jutsu secret qui consiste à planter ses doigts dans les fesses de l'adversaire", "Vrai", "Mille ans de souffrance, Kakashi, Naruto"]
  ],
  "C'est qui le père ?": [
    ["Luffy", "Monkey D. Dragon"], ["Monkey D. Dragon", "Garp"], ["Gohan", "Goku"], ["Trunks", "Vegeta"], ["Goku", "Bardock"], ["Videl", "Mr. Satan"], ["Pan", "Gohan"], ["Chichi", "Gyumao"],
    ["Gon", "Ging"], ["Killua", "Silva"], ["Silva", "Zeno Zoldyck"], ["Ichigo", "Isshin Kurosaki"], ["Uryu Ishida", "Ryuken Ishida"], ["Naruto", "Minato, le 4e Hokage"], ["Boruto", "Naruto"], ["Sarada", "Sasuke"],
    ["Shikamaru", "Shikaku Nara"], ["Ino", "Inoichi Yamanaka"], ["Chôji", "Chôza Akimichi"], ["Hinata Hyuga", "Hiashi Hyuga"], ["Kakashi", "Sakumo Hatake, le Croc Blanc"], ["Sasuke et Itachi", "Fugaku Uchiha"], ["Gaara", "Rasa, le 4e Kazekage"], ["Asuma", "Hiruzen Sarutobi, le 3e Hokage"],
    ["Eren Jäger", "Grisha Jäger"], ["Historia", "Rod Reiss"], ["Shoto Todoroki", "Endeavor"], ["Portgas D. Ace", "Gol D. Roger"], ["Usopp", "Yasopp"], ["Yamato, dans One Piece", "Kaido"], ["Momonosuke", "Oden"], ["Rebecca", "Kyros"], ["Shirahoshi", "Neptune"], ["Giorno Giovanna", "Dio"], ["Jolyne Kujo", "Jotaro"], ["Josuke Higashikata, partie 4", "Joseph Joestar"],
    ["Edward Elric", "Van Hohenheim"], ["Meliodas", "Le Roi des Démons"], ["Megumi Fushiguro", "Toji"], ["Maki et Mai Zenin", "Ogi Zenin"], ["Naoya Zenin", "Naobito Zenin"], ["Rin Okumura, dans Blue Exorcist", "Satan"], ["Light Yagami", "Soichiro Yagami"], ["Shinji Ikari", "Gendo Ikari"],
    ["Natsu, son père adoptif", "Igneel"], ["Laxus", "Ivan"], ["Cana, dans Fairy Tail", "Gildarts"], ["Baki", "Yujiro Hanma"], ["Thorfinn", "Thors"], ["Zuko, dans Avatar", "Ozai"], ["Luke Skywalker", "Dark Vador"], ["Simba", "Mufasa"], ["Kylo Ren", "Han Solo"], ["Bart Simpson", "Homer"]
  ],
  "Culture manga": [
    ["Combien de Dragon Balls faut-il réunir ?", "7"], ["Quel est le prénom saiyan de Goku ?", "Kakarot"], ["Qui a créé One Piece ?", "Eiichiro Oda"], ["Qui a créé Naruto ?", "Masashi Kishimoto"], ["Qui a créé Dragon Ball ?", "Akira Toriyama"], ["Qui a créé Bleach ?", "Tite Kubo"],
    ["Qui a créé Hunter x Hunter ?", "Yoshihiro Togashi"], ["Qui a créé L'Attaque des Titans ?", "Hajime Isayama"], ["Qui a créé Berserk ?", "Kentaro Miura"], ["Qui a créé Jujutsu Kaisen ?", "Gege Akutami"], ["Qui a créé Chainsaw Man ?", "Tatsuki Fujimoto"], ["Qui a créé Demon Slayer ?", "Koyoharu Gotouge"],
    ["Comment s'appelle le bateau de Luffy après le Vogue Merry ?", "Le Thousand Sunny"], ["Quel est le vrai nom du fruit de Luffy ?", "Hito Hito no Mi, modèle Nika"], ["Combien de queues a Shukaku ?", "Une seule"], ["Qui est le 4e Hokage ?", "Minato Namikaze"], ["Combien de doigts a Sukuna en tout ?", "20"], ["Que mange Ryuk ?", "Des pommes"],
    ["En combien de temps meurt une victime du Death Note si on ne précise rien ?", "40 secondes"], ["Quel mur tombe en premier dans L'Attaque des Titans ?", "Le mur Maria"], ["Combien y a-t-il de piliers dans Demon Slayer ?", "9"], ["Combien y a-t-il de lunes supérieures ?", "6"], ["Quel souffle utilise Zenitsu ?", "Le souffle de la foudre"], ["Quel est l'alter hérité par Deku ?", "One For All"],
    ["Quelle est la devise de Yuei ?", "Plus Ultra"], ["Dans quel pays commence Vinland Saga ?", "L'Islande"], ["Comment s'appelle l'énorme épée de Guts ?", "Dragon Slayer"], ["Quelle est la règle de base de l'alchimie dans Fullmetal Alchemist ?", "L'échange équivalent"], ["Quel est l'entraînement de Saitama ?", "100 pompes, 100 abdos, 100 squats et 10 km de course, tous les jours"], ["Qui a réalisé Le Voyage de Chihiro ?", "Hayao Miyazaki"],
    ["Quel Pokémon porte le numéro 1 ?", "Bulbizarre"], ["Quel Pokémon porte le numéro 25 ?", "Pikachu"], ["Combien y a-t-il de catégories de Nen ?", "6"], ["À quelle catégorie de Nen appartient Gon ?", "Renforcement"], ["Comment s'appelle le grand tournoi d'arts martiaux de Dragon Ball ?", "Le Tenkaichi Budokai"], ["Quel était le rang de Sung Jinwoo au début ?", "E"],
    ["Comment s'appelle le sabre d'Ichigo ?", "Zangetsu"], ["Quelle division dirige Kenpachi Zaraki ?", "La 11e"], ["Qui pilote l'Eva-01 ?", "Shinji Ikari"], ["Quel est le manga le plus vendu de l'histoire ?", "One Piece"], ["Dans quel magazine sont sortis Dragon Ball, Naruto et One Piece ?", "Le Weekly Shônen Jump"], ["Que veut dire « shônen » ?", "Jeune garçon"],
    ["Quelle est la toute première prime de Chopper ?", "50 berrys"], ["Qui tue Jiraiya ?", "Pain"], ["Qui arrache le bras de Shanks ?", "Un monstre marin"], ["Comment s'appelle le chien-tronçonneuse de Denji ?", "Pochita"], ["Quel est le pouvoir d'Anya dans Spy x Family ?", "La télépathie"], ["Quel est le vrai métier de Yor Forger ?", "Tueuse à gages"],
    ["Quel frère de Luffy meurt à Marineford ?", "Ace"], ["Comment s'appelle l'organisation de Pain et Itachi ?", "L'Akatsuki"], ["De quel clan viennent les yeux écarlates ?", "Le clan Kuruta"], ["Quel est le plat préféré de Naruto ?", "Les ramens"], ["Quels membres Edward Elric a-t-il perdus ?", "Son bras droit et sa jambe gauche"], ["Dans Death Note, quel nom le public donne-t-il à Light ?", "Kira"]
  ],
  "Culture G": [
    ["Capitale de l'Australie ?", "Canberra"], ["Capitale du Canada ?", "Ottawa"], ["Capitale de la Turquie ?", "Ankara"], ["Capitale du Brésil ?", "Brasília"], ["Capitale du Maroc ?", "Rabat"], ["Capitale de la Suisse ?", "Berne"],
    ["Quel est le plus grand océan ?", "Le Pacifique"], ["Quel est le plus long fleuve de France ?", "La Loire"], ["Quelle planète est la plus proche du Soleil ?", "Mercure"], ["Quelle est la plus grosse planète du système solaire ?", "Jupiter"], ["Combien d'os a un adulte ?", "206"], ["Quel est le symbole chimique de l'or ?", "Au"],
    ["Qui a peint la Joconde ?", "Léonard de Vinci"], ["Qui a écrit Les Misérables ?", "Victor Hugo"], ["En quelle année l'homme a-t-il marché sur la Lune ?", "1969"], ["En quelle année est tombé le mur de Berlin ?", "1989"], ["En quelle année la France a-t-elle gagné sa première Coupe du monde de foot ?", "1998"], ["Combien de joueurs par équipe sur un terrain de handball ?", "7"],
    ["Combien de cœurs a une pieuvre ?", "3"], ["Quel est l'animal terrestre le plus rapide ?", "Le guépard"], ["Quel est le plus gros animal du monde ?", "La baleine bleue"], ["Quel gaz compose la majorité de l'air ?", "L'azote"], ["Qui a découvert la pénicilline ?", "Alexander Fleming"], ["Quel est le plus petit pays du monde ?", "Le Vatican"],
    ["Combien y a-t-il de départements en France ?", "101"], ["Quel est le plus grand pays du monde ?", "La Russie"], ["Quel est le pays le plus peuplé ?", "L'Inde"], ["Qui a écrit Roméo et Juliette ?", "Shakespeare"], ["Qui a écrit Le Petit Prince ?", "Antoine de Saint-Exupéry"], ["Dans quel pays est le Machu Picchu ?", "Le Pérou"],
    ["Dans quel pays est Pétra ?", "La Jordanie"], ["Dans quelle ville est la Sagrada Família ?", "Barcelone"], ["Qui est le premier président de la Ve République ?", "Charles de Gaulle"], ["Quel roi appelait-on le Roi-Soleil ?", "Louis XIV"], ["Sur quelle île est mort Napoléon ?", "Sainte-Hélène"], ["En quelle année a coulé le Titanic ?", "1912"],
    ["Qui a réalisé Titanic et Avatar ?", "James Cameron"], ["Quel acteur joue Iron Man ?", "Robert Downey Jr."], ["Racine carrée de 144 ?", "12"], ["Combien de cases a un échiquier ?", "64"], ["Combien de cartes dans un jeu classique, sans jokers ?", "52"], ["Quel pays a offert la statue de la Liberté ?", "La France"],
    ["Avec quoi fait-on le houmous ?", "Des pois chiches"], ["Quel fromage met-on dans une tartiflette ?", "Du reblochon"], ["Quel organe produit l'insuline ?", "Le pancréas"], ["Combien de temps met la lumière du Soleil pour nous atteindre ?", "Environ 8 minutes"], ["Qui est le dieu grec de la mer ?", "Poséidon"], ["Qui est le messager des dieux grecs ?", "Hermès"],
    ["Comment s'appelle le chien à trois têtes des Enfers ?", "Cerbère"], ["Comment s'appelle le petit du sanglier ?", "Le marcassin"], ["Combien de dents a un adulte, sagesse comprise ?", "32"], ["Quelle est la dernière lettre de l'alphabet grec ?", "Oméga"], ["Quelle monnaie utilise-t-on au Japon ?", "Le yen"], ["Quel sang peut-on donner à tout le monde ?", "O négatif"]
  ],
  "Manhwa": [
    ["Quel mot dit Jinwoo pour relever les morts ?", "Arise"],
    ["Sur quelle île a lieu le raid contre les fourmis dans Solo Leveling ?", "Jeju"],
    ["Comment s'appelle le chevalier rouge devenu une ombre de Jinwoo ?", "Igris"],
    ["Qui est le père de Sung Suho ?", "Sung Jinwoo"],
    ["Qui est la seule personne à avoir lu le roman jusqu'au bout dans Omniscient Reader ?", "Kim Dokja"],
    ["Dans quel moyen de transport commence Omniscient Reader ?", "Le métro"],
    ["Qui Bam veut-il rejoindre en entrant dans la Tour ?", "Rachel"],
    ["Quel objet Khun transporte-t-il partout ?", "Sa mallette"],
    ["Qui appelle les autres « tortue » dans Tower of God ?", "Rak"],
    ["Qui est le roi de la Tour dans Tower of God ?", "Jahad"],
    ["Qui est vraiment Jin Mori dans The God of High School ?", "Le Roi Singe"],
    ["Quel serviteur de Raizel porte le nom d'un monstre célèbre ?", "Frankenstein"],
    ["Quel plat Raizel adore-t-il dans Noblesse ?", "Les ramens"],
    ["En quel animal Kayden se transforme-t-il dans Eleceed ?", "En chat"],
    ["De quelle fleur vient l'épée du Mont Hua ?", "La fleur de prunier"],
    ["Qu'a de spécial Daniel Park dans Lookism ?", "Il a deux corps"],
    ["Comment s'appelait Eugene Lionheart dans sa vie d'avant ?", "Hamel"],
    ["Comment s'appelle le jeu dans Hardcore Leveling Warrior ?", "Lucid Adventure"],
    ["Comment s'appelle la dragonne d'Arthur Leywin ?", "Sylvie"],
    ["Quel objet d'école sert souvent d'arme à Gray Yeon dans Weak Hero ?", "Un stylo"],
    ["Dans quel endroit se cachent les survivants de Sweet Home ?", "Un immeuble"],
    ["Quelles études faisait Lloyd Frontera avant de changer de monde ?", "Le génie civil"]
  ]
};
