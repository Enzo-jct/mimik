const POKEDEX = `1|1|Bulbizarre|b3|45.49.49.65.65.45|1|s|Engrais/Chlorophylle|Fushigidane|フシギダネ|Bulbasaur
2|2|Herbizarre|b3|60.62.63.80.80.60|1|s|Engrais/Chlorophylle|Fushigisou|フシギソウ|Ivysaur
3|3|Florizarre|b3|80.82.83.100.100.80|1|s|Engrais/Chlorophylle|Fushigibana|フシギバナ|Venusaur
4|4|Salamèche|9|39.52.43.60.50.65|1|s|Brasier/Force Soleil|Hitokage|ヒトカゲ|Charmander
5|5|Reptincel|9|58.64.58.80.65.80|1|s|Brasier/Force Soleil|Lizardo|リザード|Charmeleon
6|6|Dracaufeu|92|78.84.78.109.85.100|1|s|Brasier/Force Soleil|Lizardon|リザードン|Charizard
7|7|Carapuce|a|44.48.65.50.64.43|1|s|Torrent/Cuvette|Zenigame|ゼニガメ|Squirtle
8|8|Carabaffe|a|59.63.80.65.80.58|1|s|Torrent/Cuvette|Kameil|カメール|Wartortle
9|9|Tortank|a|79.83.100.85.105.78|1|s|Torrent/Cuvette|Kamex|カメックス|Blastoise
10|10|Chenipan|6|45.30.35.20.20.45|1||Écran Poudre/Fuite|Caterpie|キャタピー|Caterpie
11|11|Chrysacier|6|50.20.55.25.25.30|1||Mue|Transel|トランセル|Metapod
12|12|Papilusion|62|60.45.50.90.80.70|1||Œil Composé/Lentiteintée|Butterfree|バタフリー|Butterfree
13|13|Aspicot|63|40.35.30.20.20.50|1||Écran Poudre/Fuite|Beedle|ビードル|Weedle
14|14|Coconfort|63|45.25.50.25.25.35|1||Mue|Cocoon|コクーン|Kakuna
15|15|Dardargnan|63|65.90.40.45.80.75|1||Essaim/Sniper|Spear|スピアー|Beedrill
16|16|Roucool|02|40.45.40.35.35.56|1||Regard Vif/Pieds Confus/Cœur de Coq|Poppo|ポッポ|Pidgey
17|17|Roucoups|02|63.60.55.50.50.71|1||Regard Vif/Pieds Confus/Cœur de Coq|Pigeon|ピジョン|Pidgeotto
18|18|Roucarnage|02|83.80.75.70.70.101|1||Regard Vif/Pieds Confus/Cœur de Coq|Pigeot|ピジョット|Pidgeot
19|19|Rattata|0|30.56.35.25.35.72|1||Fuite/Cran/Agitation|Koratta|コラッタ|Rattata
20|20|Rattatac|0|55.81.60.50.70.97|1||Fuite/Cran/Agitation|Ratta|ラッタ|Raticate
21|21|Piafabec|02|40.60.30.31.31.70|1||Regard Vif/Sniper|Onisuzume|オニスズメ|Spearow
22|22|Rapasdepic|02|65.90.65.61.61.100|1||Regard Vif/Sniper|Onidrill|オニドリル|Fearow
23|23|Abo|3|35.60.44.40.54.55|1||Intimidation/Mue/Tension|Arbo|アーボ|Ekans
24|24|Arbok|3|60.95.69.65.79.80|1||Intimidation/Mue/Tension|Arbok|アーボック|Arbok
25|25|Pikachu|c|35.55.40.50.50.90|1||Statik/Paratonnerre|Pikachu|ピカチュウ|Pikachu
26|26|Raichu|c|60.90.55.90.80.110|1||Statik/Paratonnerre|Raichu|ライチュウ|Raichu
27|27|Sabelette|4|50.75.85.20.30.40|1||Voile Sable/Baigne Sable|Sand|サンド|Sandshrew
28|28|Sablaireau|4|75.100.110.45.55.65|1||Voile Sable/Baigne Sable|Sandpan|サンドパン|Sandslash
29|29|Nidoran♀|3|55.47.52.40.40.41|1||Point Poison/Rivalité/Agitation|Nidoran♀|ニドラン♀|Nidoran♀
30|30|Nidorina|3|70.62.67.55.55.56|1||Point Poison/Rivalité/Agitation|Nidorina|ニドリーナ|Nidorina
31|31|Nidoqueen|34|90.92.87.75.85.76|1||Point Poison/Rivalité/Sans Limite|Nidoqueen|ニドクイン|Nidoqueen
32|32|Nidoran♂|3|46.57.40.40.40.50|1||Point Poison/Rivalité/Agitation|Nidoran♂|ニドラン♂|Nidoran♂
33|33|Nidorino|3|61.72.57.55.55.65|1||Point Poison/Rivalité/Agitation|Nidorino|ニドリーノ|Nidorino
34|34|Nidoking|34|81.102.77.85.75.85|1||Point Poison/Rivalité/Sans Limite|Nidoking|ニドキング|Nidoking
35|35|Mélofée|h|70.45.48.60.65.35|1||Joli Sourire/Garde Magik/Garde-Ami|Pippi|ピッピ|Clefairy
36|36|Mélodelfe|h|95.70.73.95.90.60|1||Joli Sourire/Garde Magik/Inconscient|Pixy|ピクシー|Clefable
37|37|Goupix|9|38.41.40.50.65.65|1||Torche/Sécheresse|Rokon|ロコン|Vulpix
38|38|Feunard|9|73.76.75.81.100.100|1||Torche/Sécheresse|Kyukon|キュウコン|Ninetales
39|39|Rondoudou|0h|115.45.20.45.25.20|1||Joli Sourire/Battant/Garde-Ami|Purin|プリン|Jigglypuff
40|40|Grodoudou|0h|140.70.45.85.50.45|1||Joli Sourire/Battant/Fouille|Pukurin|プクリン|Wigglytuff
41|41|Nosferapti|32|40.45.35.30.40.55|1||Attention/Infiltration|Zubat|ズバット|Zubat
42|42|Nosferalto|32|75.80.70.65.75.90|1||Attention/Infiltration|Golbat|ゴルバット|Golbat
43|43|Mystherbe|b3|45.50.55.75.65.30|1||Chlorophylle/Fuite|Nazonokusa|ナゾノクサ|Oddish
44|44|Ortide|b3|60.65.70.85.75.40|1||Chlorophylle/Puanteur|Kusaihana|クサイハナ|Gloom
45|45|Rafflesia|b3|75.80.85.110.90.50|1||Chlorophylle/Pose Spore|Ruffresia|ラフレシア|Vileplume
46|46|Paras|6b|35.70.55.45.55.25|1||Pose Spore/Peau Sèche/Moiteur|Paras|パラス|Paras
47|47|Parasect|6b|60.95.80.60.80.30|1||Pose Spore/Peau Sèche/Moiteur|Parasect|パラセクト|Parasect
48|48|Mimitoss|63|60.55.50.40.55.45|1||Œil Composé/Lentiteintée/Fuite|Kongpang|コンパン|Venonat
49|49|Aéromite|63|70.65.60.90.75.90|1||Écran Poudre/Lentiteintée/Peau Miracle|Morphon|モルフォン|Venomoth
50|50|Taupiqueur|4|10.55.25.35.45.95|1||Voile Sable/Piège Sable/Force Sable|Digda|ディグダ|Diglett
51|51|Triopikeur|4|35.100.50.50.70.120|1||Voile Sable/Piège Sable/Force Sable|Dugtrio|ダグトリオ|Dugtrio
52|52|Miaouss|0|40.45.35.40.40.90|1||Ramassage/Technicien/Tension|Nyarth|ニャース|Meowth
53|53|Persian|0|65.70.60.65.65.115|1||Échauffement/Technicien/Tension|Persian|ペルシアン|Persian
54|54|Psykokwak|a|50.52.48.65.50.55|1||Moiteur/Ciel Gris/Glissade|Koduck|コダック|Psyduck
55|55|Akwakwak|a|80.82.78.95.80.85|1||Moiteur/Ciel Gris/Glissade|Golduck|ゴルダック|Golduck
56|56|Férosinge|1|40.80.35.35.45.70|1||Esprit Vital/Colérique/Acharné|Mankey|マンキー|Mankey
57|57|Colossinge|1|65.105.60.60.70.95|1||Esprit Vital/Colérique/Acharné|Okorizaru|オコリザル|Primeape
58|58|Caninos|9|55.70.45.70.50.60|1||Intimidation/Torche/Cœur Noble|Gardie|ガーディ|Growlithe
59|59|Arcanin|9|90.110.80.100.80.95|1||Intimidation/Torche/Cœur Noble|Windie|ウインディ|Arcanine
60|60|Ptitard|a|40.50.40.40.40.90|1||Absorbe-Eau/Moiteur/Glissade|Nyoromo|ニョロモ|Poliwag
61|61|Têtarte|a|65.65.65.50.50.90|1||Absorbe-Eau/Moiteur/Glissade|Nyorozo|ニョロゾ|Poliwhirl
62|62|Tartard|a1|90.95.95.70.90.70|1||Absorbe-Eau/Moiteur/Glissade|Nyorobon|ニョロボン|Poliwrath
63|63|Abra|d|25.20.15.105.55.90|1||Synchro/Attention/Garde Magik|Casey|ケーシィ|Abra
64|64|Kadabra|d|40.35.30.120.70.105|1||Synchro/Attention/Garde Magik|Yungerer|ユンゲラー|Kadabra
65|65|Alakazam|d|55.50.45.135.95.120|1||Synchro/Attention/Garde Magik|Foodin|フーディン|Alakazam
66|66|Machoc|1|70.80.50.35.35.35|1||Cran/Annule Garde/Impassible|Wanriky|ワンリキー|Machop
67|67|Machopeur|1|80.100.70.50.60.45|1||Cran/Annule Garde/Impassible|Goriky|ゴーリキー|Machoke
68|68|Mackogneur|1|90.130.80.65.85.55|1||Cran/Annule Garde/Impassible|Kairiky|カイリキー|Machamp
69|69|Chétiflor|b3|50.75.35.70.30.40|1||Chlorophylle/Gloutonnerie|Madatsubomi|マダツボミ|Bellsprout
70|70|Boustiflor|b3|65.90.50.85.45.55|1||Chlorophylle/Gloutonnerie|Utsudon|ウツドン|Weepinbell
71|71|Empiflor|b3|80.105.65.100.70.70|1||Chlorophylle/Gloutonnerie|Utsubot|ウツボット|Victreebel
72|72|Tentacool|a3|40.40.35.50.100.70|1||Corps Sain/Suintement/Cuvette|Menokurage|メノクラゲ|Tentacool
73|73|Tentacruel|a3|80.70.65.80.120.100|1||Corps Sain/Suintement/Cuvette|Dokukurage|ドククラゲ|Tentacruel
74|74|Racaillou|54|40.80.100.30.30.20|1||Tête de Roc/Fermeté/Voile Sable|Isitsubute|イシツブテ|Geodude
75|75|Gravalanch|54|55.95.115.45.45.35|1||Tête de Roc/Fermeté/Voile Sable|Golone|ゴローン|Graveler
76|76|Grolem|54|80.120.130.55.65.45|1||Tête de Roc/Fermeté/Voile Sable|Golonya|ゴローニャ|Golem
77|77|Ponyta|9|50.85.55.65.65.90|1||Fuite/Torche/Corps Ardent|Ponyta|ポニータ|Ponyta
78|78|Galopa|9|65.100.70.80.80.105|1||Fuite/Torche/Corps Ardent|Gallop|ギャロップ|Rapidash
79|79|Ramoloss|ad|90.65.65.40.40.15|1||Benêt/Tempo Perso/Régé-Force|Yadon|ヤドン|Slowpoke
80|80|Flagadoss|ad|95.75.110.100.80.30|1||Benêt/Tempo Perso/Régé-Force|Yadoran|ヤドラン|Slowbro
81|81|Magnéti|c8|25.35.70.95.55.45|1||Magnépiège/Fermeté/Analyste|Coil|コイル|Magnemite
82|82|Magnéton|c8|50.60.95.120.70.70|1||Magnépiège/Fermeté/Analyste|Rarecoil|レアコイル|Magneton
83|83|Canarticho|02|52.90.55.58.62.60|1||Regard Vif/Attention/Acharné|Kamonegi|カモネギ|Farfetch’d
84|84|Doduo|02|35.85.45.35.35.75|1||Fuite/Matinal/Pieds Confus|Dodo|ドードー|Doduo
85|85|Dodrio|02|60.110.70.60.60.110|1||Fuite/Matinal/Pieds Confus|Dodorio|ドードリオ|Dodrio
86|86|Otaria|a|65.45.55.45.70.45|1||Isograisse/Hydratation/Corps Gel|Pawou|パウワウ|Seel
87|87|Lamantine|ae|90.70.80.70.95.70|1||Isograisse/Hydratation/Corps Gel|Jugon|ジュゴン|Dewgong
88|88|Tadmorv|3|80.80.50.40.50.25|1||Puanteur/Glu/Toxitouche|Betbeter|ベトベター|Grimer
89|89|Grotadmorv|3|105.105.75.65.100.50|1||Puanteur/Glu/Toxitouche|Betbeton|ベトベトン|Muk
90|90|Kokiyas|a|30.65.100.45.25.40|1||Coque Armure/Multi-Coups/Envelocape|Shellder|シェルダー|Shellder
91|91|Crustabri|ae|50.95.180.85.45.70|1||Coque Armure/Multi-Coups/Envelocape|Parshen|パルシェン|Cloyster
92|92|Fantominus|73|30.35.30.100.35.80|1||Lévitation|Ghos|ゴース|Gastly
93|93|Spectrum|73|45.50.45.115.55.95|1||Lévitation|Ghost|ゴースト|Haunter
94|94|Ectoplasma|73|60.65.60.130.75.110|1||Corps Maudit|Gangar|ゲンガー|Gengar
95|95|Onix|54|35.45.160.30.45.70|1||Tête de Roc/Fermeté/Armurouillée|Iwark|イワーク|Onix
96|96|Soporifik|d|60.48.45.43.90.42|1||Insomnia/Prédiction/Attention|Sleepe|スリープ|Drowzee
97|97|Hypnomade|d|85.73.70.73.115.67|1||Insomnia/Prédiction/Attention|Sleeper|スリーパー|Hypno
98|98|Krabby|a|30.105.90.25.25.50|1||Hyper Cutter/Coque Armure/Sans Limite|Crab|クラブ|Krabby
99|99|Krabboss|a|55.130.115.50.50.75|1||Hyper Cutter/Coque Armure/Sans Limite|Kingler|キングラー|Kingler
100|100|Voltorbe|c|40.30.50.55.55.100|1||Anti-Bruit/Statik/Boom Final|Biriridama|ビリリダマ|Voltorb
101|101|Électrode|c|60.50.70.80.80.150|1||Anti-Bruit/Statik/Boom Final|Marumine|マルマイン|Electrode
102|102|Noeunoeuf|bd|60.40.80.60.45.40|1||Chlorophylle/Récolte|Tamatama|タマタマ|Exeggcute
103|103|Noadkoko|bd|95.95.85.125.75.55|1||Chlorophylle/Récolte|Nassy|ナッシー|Exeggutor
104|104|Osselait|4|50.50.95.40.50.35|1||Tête de Roc/Paratonnerre/Armurbaston|Karakara|カラカラ|Cubone
105|105|Ossatueur|4|60.80.110.50.80.45|1||Tête de Roc/Paratonnerre/Armurbaston|Garagara|ガラガラ|Marowak
106|106|Kicklee|1|50.120.53.35.110.87|1||Échauffement/Téméraire/Délestage|Sawamular|サワムラー|Hitmonlee
107|107|Tygnon|1|50.105.79.35.110.76|1||Regard Vif/Poing de Fer/Attention|Ebiwalar|エビワラー|Hitmonchan
108|108|Excelangue|0|90.55.75.60.75.30|1||Tempo Perso/Benêt/Ciel Gris|Beroringa|ベロリンガ|Lickitung
109|109|Smogo|3|40.65.95.60.45.35|1||Lévitation/Gaz Inhibiteur/Puanteur|Dogars|ドガース|Koffing
110|110|Smogogo|3|65.90.120.85.70.60|1||Lévitation/Gaz Inhibiteur/Puanteur|Matadogas|マタドガス|Weezing
111|111|Rhinocorne|45|80.85.95.30.30.25|1||Paratonnerre/Tête de Roc/Téméraire|Sihorn|サイホーン|Rhyhorn
112|112|Rhinoféros|45|105.130.120.45.45.40|1||Paratonnerre/Tête de Roc/Téméraire|Sidon|サイドン|Rhydon
113|113|Leveinard|0|250.5.5.35.105.50|1||Médic Nature/Sérénité/Cœur Soin|Lucky|ラッキー|Chansey
114|114|Saquedeneu|b|65.55.115.100.40.60|1||Chlorophylle/Feuille Garde/Régé-Force|Monjara|モンジャラ|Tangela
115|115|Kangourex|0|105.95.80.40.80.90|1||Matinal/Querelleur/Attention|Garura|ガルーラ|Kangaskhan
116|116|Hypotrempe|a|30.40.70.70.25.60|1||Glissade/Sniper/Moiteur|Tattu|タッツー|Horsea
117|117|Hypocéan|a|55.65.95.95.45.85|1||Point Poison/Sniper/Moiteur|Seadra|シードラ|Seadra
118|118|Poissirène|a|45.67.60.35.50.63|1||Glissade/Ignifu-Voile/Paratonnerre|Tosakinto|トサキント|Goldeen
119|119|Poissoroy|a|80.92.65.65.80.68|1||Glissade/Ignifu-Voile/Paratonnerre|Azumao|アズマオウ|Seaking
120|120|Stari|a|30.45.55.70.55.85|1||Lumiattirance/Médic Nature/Analyste|Hitodeman|ヒトデマン|Staryu
121|121|Staross|ad|60.75.85.100.85.115|1||Lumiattirance/Médic Nature/Analyste|Starmie|スターミー|Starmie
122|122|M. Mime|dh|40.45.65.100.120.90|1||Anti-Bruit/Filtre/Technicien|Barrierd|バリヤード|Mr. Mime
123|123|Insécateur|62|70.110.80.55.80.105|1||Essaim/Technicien/Impassible|Strike|ストライク|Scyther
124|124|Lippoutou|ed|65.50.35.115.95.95|1||Benêt/Prédiction/Peau Sèche|Rougela|ルージュラ|Jynx
125|125|Élektek|c|65.83.57.95.85.105|1||Statik/Esprit Vital|Eleboo|エレブー|Electabuzz
126|126|Magmar|9|65.95.57.100.85.93|1||Corps Ardent/Esprit Vital|Boober|ブーバー|Magmar
127|127|Scarabrute|6|65.125.100.55.70.85|1||Hyper Cutter/Brise Moule/Impudence|Kailios|カイロス|Pinsir
128|128|Tauros|0|75.100.95.40.70.110|1||Intimidation/Colérique/Sans Limite|Kentauros|ケンタロス|Tauros
129|129|Magicarpe|a|20.10.55.15.20.80|1||Glissade/Phobique|Koiking|コイキング|Magikarp
130|130|Léviator|a2|95.125.79.60.100.81|1||Intimidation/Impudence|Gyarados|ギャラドス|Gyarados
131|131|Lokhlass|ae|130.85.80.85.95.60|1||Absorbe-Eau/Coque Armure/Hydratation|Laplace|ラプラス|Lapras
132|132|Métamorph|0|48.48.48.48.48.48|1||Échauffement/Imposteur|Metamon|メタモン|Ditto
133|133|Évoli|0|55.55.50.45.65.55|1||Fuite/Adaptabilité/Anticipation|Eievui|イーブイ|Eevee
134|134|Aquali|a|130.65.60.110.95.65|1||Absorbe-Eau/Hydratation|Showers|シャワーズ|Vaporeon
135|135|Voltali|c|65.65.60.110.95.130|1||Absorbe-Volt/Pied Véloce|Thunders|サンダース|Jolteon
136|136|Pyroli|9|65.130.60.95.110.65|1||Torche/Cran|Booster|ブースター|Flareon
137|137|Porygon|0|65.60.70.85.75.40|1||Calque/Télécharge/Analyste|Porygon|ポリゴン|Porygon
138|138|Amonita|5a|35.40.100.90.55.35|1||Glissade/Coque Armure/Armurouillée|Omnite|オムナイト|Omanyte
139|139|Amonistar|5a|70.60.125.115.70.55|1||Glissade/Coque Armure/Armurouillée|Omstar|オムスター|Omastar
140|140|Kabuto|5a|30.80.90.55.45.55|1||Glissade/Armurbaston/Armurouillée|Kabuto|カブト|Kabuto
141|141|Kabutops|5a|60.115.105.65.70.80|1||Glissade/Armurbaston/Armurouillée|Kabutops|カブトプス|Kabutops
142|142|Ptéra|52|80.105.65.60.75.130|1||Tête de Roc/Pression/Tension|Ptera|プテラ|Aerodactyl
143|143|Ronflex|0|160.110.65.65.110.30|1||Vaccin/Isograisse/Gloutonnerie|Kabigon|カビゴン|Snorlax
144|144|Artikodin|e2|90.85.100.95.125.85|1|l|Pression/Rideau Neige|Freezer|フリーザー|Articuno
145|145|Électhor|c2|90.90.85.125.90.100|1|l|Pression/Statik|Thunder|サンダー|Zapdos
146|146|Sulfura|92|90.100.90.125.85.90|1|l|Pression/Corps Ardent|Fire|ファイヤー|Moltres
147|147|Minidraco|f|41.64.45.50.50.50|1||Mue/Écaille Spéciale|Miniryu|ミニリュウ|Dratini
148|148|Draco|f|61.84.65.70.70.70|1||Mue/Écaille Spéciale|Hakuryu|ハクリュー|Dragonair
149|149|Dracolosse|f2|91.134.95.100.100.80|1||Attention/Multiécaille|Kairyu|カイリュー|Dragonite
150|150|Mewtwo|d|106.110.90.154.90.130|1|l|Pression/Tension|Mewtwo|ミュウツー|Mewtwo
151|151|Mew|d|100.100.100.100.100.100|1|f|Synchro|Mew|ミュウ|Mew
152|152|Germignon|b|45.49.65.49.65.45|2|s|Engrais/Feuille Garde|Chicorita|チコリータ|Chikorita
153|153|Macronium|b|60.62.80.63.80.60|2|s|Engrais/Feuille Garde|Bayleaf|ベイリーフ|Bayleef
154|154|Méganium|b|80.82.100.83.100.80|2|s|Engrais/Feuille Garde|Meganium|メガニウム|Meganium
155|155|Héricendre|9|39.52.43.60.50.65|2|s|Brasier/Torche|Hinoarashi|ヒノアラシ|Cyndaquil
156|156|Feurisson|9|58.64.58.80.65.80|2|s|Brasier/Torche|Magmarashi|マグマラシ|Quilava
157|157|Typhlosion|9|78.84.78.109.85.100|2|s|Brasier/Torche|Bakphoon|バクフーン|Typhlosion
158|158|Kaiminus|a|50.65.64.44.48.43|2|s|Torrent/Sans Limite|Waninoko|ワニノコ|Totodile
159|159|Crocrodil|a|65.80.80.59.63.58|2|s|Torrent/Sans Limite|Alligates|アリゲイツ|Croconaw
160|160|Aligatueur|a|85.105.100.79.83.78|2|s|Torrent/Sans Limite|Ordile|オーダイル|Feraligatr
161|161|Fouinette|0|35.46.34.35.45.20|2||Fuite/Regard Vif/Fouille|Otachi|オタチ|Sentret
162|162|Fouinar|0|85.76.64.45.55.90|2||Fuite/Regard Vif/Fouille|Ootachi|オオタチ|Furret
163|163|Hoothoot|02|60.30.30.36.56.50|2||Insomnia/Regard Vif/Lentiteintée|Hoho|ホーホー|Hoothoot
164|164|Noarfang|02|100.50.50.86.96.70|2||Insomnia/Regard Vif/Lentiteintée|Yorunozuku|ヨルノズク|Noctowl
165|165|Coxy|62|40.20.30.40.80.55|2||Essaim/Matinal/Phobique|Rediba|レディバ|Ledyba
166|166|Coxyclaque|62|55.35.50.55.110.85|2||Essaim/Matinal/Poing de Fer|Redian|レディアン|Ledian
167|167|Mimigal|63|40.60.40.40.40.30|2||Essaim/Insomnia/Sniper|Itomaru|イトマル|Spinarak
168|168|Migalos|63|70.90.70.60.70.40|2||Essaim/Insomnia/Sniper|Ariados|アリアドス|Ariados
169|169|Nostenfer|32|85.90.80.70.80.130|2||Attention/Infiltration|Crobat|クロバット|Crobat
170|170|Loupio|ac|75.38.38.56.56.67|2||Absorbe-Volt/Lumiattirance/Absorbe-Eau|Chonchie|チョンチー|Chinchou
171|171|Lanturn|ac|125.58.58.76.76.67|2||Absorbe-Volt/Lumiattirance/Absorbe-Eau|Lantern|ランターン|Lanturn
172|172|Pichu|c|20.40.15.35.35.60|2||Statik/Paratonnerre|Pichu|ピチュー|Pichu
173|173|Mélo|h|50.25.28.45.55.15|2||Joli Sourire/Garde Magik/Garde-Ami|Py|ピィ|Cleffa
174|174|Toudoudou|0h|90.30.15.40.20.15|2||Joli Sourire/Battant/Garde-Ami|Pupurin|ププリン|Igglybuff
175|175|Togepi|h|35.20.65.40.65.20|2||Agitation/Sérénité/Chanceux|Togepy|トゲピー|Togepi
176|176|Togetic|h2|55.40.85.80.105.40|2||Agitation/Sérénité/Chanceux|Togechick|トゲチック|Togetic
177|177|Natu|d2|40.50.45.70.45.70|2||Synchro/Matinal/Miroir Magik|Naty|ネイティ|Natu
178|178|Xatu|d2|65.75.70.95.70.95|2||Synchro/Matinal/Miroir Magik|Natio|ネイティオ|Xatu
179|179|Wattouat|c|55.40.40.65.45.35|2||Statik/Plus|Merriep|メリープ|Mareep
180|180|Lainergie|c|70.55.55.80.60.45|2||Statik/Plus|Mokoko|モココ|Flaaffy
181|181|Pharamp|c|90.75.85.115.90.55|2||Statik/Plus|Denryu|デンリュウ|Ampharos
182|182|Joliflor|b|75.80.95.90.100.50|2||Chlorophylle/Cœur Soin|Kireihana|キレイハナ|Bellossom
183|183|Marill|ah|70.20.50.20.50.40|2||Isograisse/Coloforce/Herbivore|Maril|マリル|Marill
184|184|Azumarill|ah|100.50.80.60.80.50|2||Isograisse/Coloforce/Herbivore|Marilli|マリルリ|Azumarill
185|185|Simularbre|5|70.100.115.30.65.30|2||Fermeté/Tête de Roc/Phobique|Usokkie|ウソッキー|Sudowoodo
186|186|Tarpaud|a|90.75.75.90.100.70|2||Absorbe-Eau/Moiteur/Crachin|Nyorotono|ニョロトノ|Politoed
187|187|Granivol|b2|35.35.40.35.55.50|2||Chlorophylle/Feuille Garde/Infiltration|Hanecco|ハネッコ|Hoppip
188|188|Floravol|b2|55.45.50.45.65.80|2||Chlorophylle/Feuille Garde/Infiltration|Popocco|ポポッコ|Skiploom
189|189|Cotovol|b2|75.55.70.55.95.110|2||Chlorophylle/Feuille Garde/Infiltration|Watacco|ワタッコ|Jumpluff
190|190|Capumain|0|55.70.55.40.55.85|2||Fuite/Ramassage/Multi-Coups|Eipam|エイパム|Aipom
191|191|Tournegrin|b|30.30.30.30.30.30|2||Chlorophylle/Force Soleil/Matinal|Himanuts|ヒマナッツ|Sunkern
192|192|Héliatronc|b|75.75.55.105.85.30|2||Chlorophylle/Force Soleil/Matinal|Kimawari|キマワリ|Sunflora
193|193|Yanma|62|65.65.45.75.45.95|2||Turbo/Œil Composé/Fouille|Yanyanma|ヤンヤンマ|Yanma
194|194|Axoloto|a4|55.45.45.25.25.15|2||Moiteur/Absorbe-Eau/Inconscient|Upah|ウパー|Wooper
195|195|Maraiste|a4|95.85.85.65.65.35|2||Moiteur/Absorbe-Eau/Inconscient|Nuoh|ヌオー|Quagsire
196|196|Mentali|d|65.65.60.130.95.110|2||Synchro/Miroir Magik|Eifie|エーフィ|Espeon
197|197|Noctali|g|95.65.110.60.130.65|2||Synchro/Attention|Bracky|ブラッキー|Umbreon
198|198|Cornèbre|g2|60.85.42.85.42.91|2||Insomnia/Chanceux/Farceur|Yamikarasu|ヤミカラス|Murkrow
199|199|Roigada|ad|95.75.80.100.110.30|2||Benêt/Tempo Perso/Régé-Force|Yadoking|ヤドキング|Slowking
200|200|Feuforêve|7|60.60.60.85.85.85|2||Lévitation|Muma|ムウマ|Misdreavus
201|201|Zarbi|d|48.72.48.72.48.48|2||Lévitation|Unknown|アンノーン|Unown
202|202|Qulbutoké|d|190.33.58.33.58.33|2||Marque Ombre/Télépathe|Sonans|ソーナンス|Wobbuffet
203|203|Girafarig|0d|70.80.65.90.65.85|2||Attention/Matinal/Herbivore|Kirinriki|キリンリキ|Girafarig
204|204|Pomdepik|6|50.65.90.35.35.15|2||Fermeté/Envelocape|Kunugidama|クヌギダマ|Pineco
205|205|Foretress|68|75.90.140.60.60.40|2||Fermeté/Envelocape|Foretos|フォレトス|Forretress
206|206|Insolourdo|0|100.70.70.65.65.45|2||Sérénité/Fuite/Phobique|Nokocchi|ノコッチ|Dunsparce
207|207|Scorplane|42|65.75.105.35.65.85|2||Hyper Cutter/Voile Sable/Vaccin|Gliger|グライガー|Gligar
208|208|Steelix|84|75.85.200.55.65.30|2||Tête de Roc/Fermeté/Sans Limite|Haganeil|ハガネール|Steelix
209|209|Snubbull|h|60.80.50.40.40.30|2||Intimidation/Fuite/Phobique|Bulu|ブルー|Snubbull
210|210|Granbull|h|90.120.75.60.60.45|2||Intimidation/Pied Véloce/Phobique|Granbulu|グランブル|Granbull
211|211|Qwilfish|a3|65.95.85.55.55.85|2||Point Poison/Glissade/Intimidation|Harysen|ハリーセン|Qwilfish
212|212|Cizayox|68|70.130.100.55.80.65|2||Essaim/Technicien/Light Metal|Hassam|ハッサム|Scizor
213|213|Caratroc|65|20.10.230.10.230.5|2||Fermeté/Gloutonnerie/Contestation|Tsubotsubo|ツボツボ|Shuckle
214|214|Scarhino|61|80.125.75.40.95.85|2||Essaim/Cran/Impudence|Heracros|ヘラクロス|Heracross
215|215|Farfuret|ge|55.95.55.35.75.115|2||Attention/Regard Vif/Pickpocket|Nyula|ニューラ|Sneasel
216|216|Teddiursa|0|60.80.50.50.50.40|2||Ramassage/Pied Véloce/Cherche Miel|Himeguma|ヒメグマ|Teddiursa
217|217|Ursaring|0|90.130.75.75.75.55|2||Cran/Pied Véloce/Tension|Ringuma|リングマ|Ursaring
218|218|Limagma|9|40.40.40.70.40.20|2||Armumagma/Corps Ardent/Armurouillée|Magmag|マグマッグ|Slugma
219|219|Volcaropod|95|60.50.120.90.80.30|2||Armumagma/Corps Ardent/Armurouillée|Magcargot|マグカルゴ|Magcargo
220|220|Marcacrin|e4|50.50.40.30.30.50|2||Benêt/Rideau Neige/Isograisse|Urimoo|ウリムー|Swinub
221|221|Cochignon|e4|100.100.80.60.60.50|2||Benêt/Rideau Neige/Isograisse|Inomoo|イノムー|Piloswine
222|222|Corayon|a5|65.55.95.65.95.35|2||Agitation/Médic Nature/Régé-Force|Sunnygo|サニーゴ|Corsola
223|223|Rémoraid|a|35.65.35.65.35.65|2||Agitation/Sniper/Lunatique|Teppouo|テッポウオ|Remoraid
224|224|Octillery|a|75.105.75.105.75.45|2||Ventouse/Sniper/Lunatique|Okutank|オクタン|Octillery
225|225|Cadoizo|e2|45.55.45.65.45.75|2||Esprit Vital/Agitation/Insomnia|Delibird|デリバード|Delibird
226|226|Démanta|a2|85.40.70.80.140.70|2||Glissade/Absorbe-Eau/Ignifu-Voile|Mantain|マンタイン|Mantine
227|227|Airmure|82|65.80.140.40.70.70|2||Regard Vif/Fermeté/Armurouillée|Airmd|エアームド|Skarmory
228|228|Malosse|g9|45.60.30.80.50.65|2||Matinal/Torche/Tension|Delvil|デルビル|Houndour
229|229|Démolosse|g9|75.90.50.110.80.95|2||Matinal/Torche/Tension|Hellgar|ヘルガー|Houndoom
230|230|Hyporoi|af|75.95.95.95.95.85|2||Glissade/Sniper/Moiteur|Kingdra|キングドラ|Kingdra
231|231|Phanpy|4|90.60.60.40.40.40|2||Ramassage/Voile Sable|Gomazou|ゴマゾウ|Phanpy
232|232|Donphan|4|90.120.120.60.60.50|2||Fermeté/Voile Sable|Donfan|ドンファン|Donphan
233|233|Porygon2|0|85.80.90.105.95.60|2||Calque/Télécharge/Analyste|Porygon2|ポリゴン２|Porygon2
234|234|Cerfrousse|0|73.95.62.85.65.85|2||Intimidation/Fouille/Herbivore|Odoshishi|オドシシ|Stantler
235|235|Queulorior|0|55.20.35.20.45.75|2||Tempo Perso/Technicien/Lunatique|Doble|ドーブル|Smeargle
236|236|Debugant|1|35.35.35.35.35.35|2||Cran/Impassible/Esprit Vital|Balkie|バルキー|Tyrogue
237|237|Kapoera|1|50.95.95.35.110.70|2||Intimidation/Technicien/Impassible|Kapoerer|カポエラー|Hitmontop
238|238|Lippouti|ed|45.30.15.85.65.65|2||Benêt/Prédiction/Hydratation|Muchul|ムチュール|Smoochum
239|239|Élekid|c|45.63.37.65.55.95|2||Statik/Esprit Vital|Elekid|エレキッド|Elekid
240|240|Magby|9|45.75.37.70.55.83|2||Corps Ardent/Esprit Vital|Buby|ブビィ|Magby
241|241|Écrémeuh|0|95.80.105.40.70.100|2||Isograisse/Querelleur/Herbivore|Miltank|ミルタンク|Miltank
242|242|Leuphorie|0|255.10.10.75.135.55|2||Médic Nature/Sérénité/Cœur Soin|Happinas|ハピナス|Blissey
243|243|Raikou|c|90.85.75.115.100.115|2|l|Pression/Attention|Raikou|ライコウ|Raikou
244|244|Entei|9|115.115.85.90.75.100|2|l|Pression/Attention|Entei|エンテイ|Entei
245|245|Suicune|a|100.75.115.90.115.85|2|l|Pression/Attention|Suicune|スイクン|Suicune
246|246|Embrylex|54|50.64.50.45.50.41|2||Cran/Voile Sable|Yogiras|ヨーギラス|Larvitar
247|247|Ymphect|54|70.84.70.65.70.51|2||Mue|Sanagiras|サナギラス|Pupitar
248|248|Tyranocif|5g|100.134.110.95.100.61|2||Sable Volant/Tension|Bangiras|バンギラス|Tyranitar
249|249|Lugia|d2|106.90.130.90.154.110|2|l|Pression/Multiécaille|Lugia|ルギア|Lugia
250|250|Ho-Oh|92|106.130.90.110.154.90|2|l|Pression/Régé-Force|Houou|ホウオウ|Ho-Oh
251|251|Celebi|db|100.100.100.100.100.100|2|f|Médic Nature|Celebi|セレビィ|Celebi
252|252|Arcko|b|40.45.35.65.55.70|3|s|Engrais/Délestage|Kimori|キモリ|Treecko
253|253|Massko|b|50.65.45.85.65.95|3|s|Engrais/Délestage|Juptile|ジュプトル|Grovyle
254|254|Jungko|b|70.85.65.105.85.120|3|s|Engrais/Délestage|Jukain|ジュカイン|Sceptile
255|255|Poussifeu|9|45.60.40.70.50.45|3|s|Brasier/Turbo|Achamo|アチャモ|Torchic
256|256|Galifeu|91|60.85.60.85.60.55|3|s|Brasier/Turbo|Wakasyamo|ワカシャモ|Combusken
257|257|Braségali|91|80.120.70.110.70.80|3|s|Brasier/Turbo|Bursyamo|バシャーモ|Blaziken
258|258|Gobou|a|50.70.50.50.50.40|3|s|Torrent/Moiteur|Mizugorou|ミズゴロウ|Mudkip
259|259|Flobio|a4|70.85.70.60.70.50|3|s|Torrent/Moiteur|Numacraw|ヌマクロー|Marshtomp
260|260|Laggron|a4|100.110.90.85.90.60|3|s|Torrent/Moiteur|Laglarge|ラグラージ|Swampert
261|261|Medhyèna|g|35.55.35.30.30.35|3||Fuite/Pied Véloce/Phobique|Pochiena|ポチエナ|Poochyena
262|262|Grahyèna|g|70.90.70.60.60.70|3||Intimidation/Pied Véloce/Impudence|Graena|グラエナ|Mightyena
263|263|Zigzaton|0|38.30.41.30.41.60|3||Ramassage/Gloutonnerie/Pied Véloce|Jiguzaguma|ジグザグマ|Zigzagoon
264|264|Linéon|0|78.70.61.50.61.100|3||Ramassage/Gloutonnerie/Pied Véloce|Massuguma|マッスグマ|Linoone
265|265|Chenipotte|6|45.45.35.20.30.20|3||Écran Poudre/Fuite|Kemusso|ケムッソ|Wurmple
266|266|Armulys|6|50.35.55.25.25.15|3||Mue|Karasalis|カラサリス|Silcoon
267|267|Charmillon|62|60.70.50.100.50.65|3||Essaim/Rivalité|Agehunt|アゲハント|Beautifly
268|268|Blindalys|6|50.35.55.25.25.15|3||Mue|Mayuld|マユルド|Cascoon
269|269|Papinox|63|60.50.70.50.90.65|3||Écran Poudre/Œil Composé|Dokucale|ドクケイル|Dustox
270|270|Nénupiot|ab|40.30.30.40.50.30|3||Glissade/Cuvette/Tempo Perso|Hassboh|ハスボー|Lotad
271|271|Lombre|ab|60.50.50.60.70.50|3||Glissade/Cuvette/Tempo Perso|Hasubrero|ハスブレロ|Lombre
272|272|Ludicolo|ab|80.70.70.90.100.70|3||Glissade/Cuvette/Tempo Perso|Runpappa|ルンパッパ|Ludicolo
273|273|Grainipiot|b|40.40.50.30.30.30|3||Chlorophylle/Matinal/Pickpocket|Taneboh|タネボー|Seedot
274|274|Pifeuil|bg|70.70.40.60.40.60|3||Chlorophylle/Matinal/Pickpocket|Konohana|コノハナ|Nuzleaf
275|275|Tengalice|bg|90.100.60.90.60.80|3||Chlorophylle/Aéroporté/Pickpocket|Dirteng|ダーテング|Shiftry
276|276|Nirondelle|02|40.55.30.30.30.85|3||Cran/Querelleur|Subame|スバメ|Taillow
277|277|Hélédelle|02|60.85.60.75.50.125|3||Cran/Querelleur|Ohsubame|オオスバメ|Swellow
278|278|Goélise|a2|40.30.30.55.30.85|3||Regard Vif/Hydratation/Cuvette|Camome|キャモメ|Wingull
279|279|Bekipan|a2|60.50.100.95.70.65|3||Regard Vif/Crachin/Cuvette|Pelipper|ペリッパー|Pelipper
280|280|Tarsal|dh|28.25.25.45.35.40|3||Synchro/Calque/Télépathe|Ralts|ラルトス|Ralts
281|281|Kirlia|dh|38.35.35.65.55.50|3||Synchro/Calque/Télépathe|Kirlia|キルリア|Kirlia
282|282|Gardevoir|dh|68.65.65.125.115.80|3||Synchro/Calque/Télépathe|Sirnight|サーナイト|Gardevoir
283|283|Arakdo|6a|40.30.32.50.52.65|3||Glissade/Cuvette|Ametama|アメタマ|Surskit
284|284|Maskadra|62|70.60.62.100.82.80|3||Intimidation/Tension|Amemoth|アメモース|Masquerain
285|285|Balignon|b|60.40.60.40.60.35|3||Pose Spore/Soin Poison/Pied Véloce|Kinococo|キノココ|Shroomish
286|286|Chapignon|b1|60.130.80.60.60.70|3||Pose Spore/Soin Poison/Technicien|Kinogassa|キノガッサ|Breloom
287|287|Parecool|0|60.60.60.35.35.30|3||Absentéisme|Namakero|ナマケロ|Slakoth
288|288|Vigoroth|0|80.80.80.55.55.90|3||Esprit Vital|Yarukimono|ヤルキモノ|Vigoroth
289|289|Monaflèmit|0|150.160.100.95.65.100|3||Absentéisme|Kekking|ケッキング|Slaking
290|290|Ningale|64|31.45.90.30.30.40|3||Œil Composé/Fuite|Tutinin|ツチニン|Nincada
291|291|Ninjask|62|61.90.45.50.50.160|3||Turbo/Infiltration|Tekkanin|テッカニン|Ninjask
292|292|Munja|67|1.90.45.30.30.40|3||Garde Mystik|Nukenin|ヌケニン|Shedinja
293|293|Chuchmur|0|64.51.23.51.23.28|3||Anti-Bruit/Phobique|Gonyonyo|ゴニョニョ|Whismur
294|294|Ramboum|0|84.71.43.71.43.48|3||Anti-Bruit/Querelleur|Dogohmb|ドゴーム|Loudred
295|295|Brouhabam|0|104.91.63.91.73.68|3||Anti-Bruit/Querelleur|Bakuong|バクオング|Exploud
296|296|Makuhita|1|72.60.30.20.30.25|3||Isograisse/Cran/Sans Limite|Makunoshita|マクノシタ|Makuhita
297|297|Hariyama|1|144.120.60.40.60.50|3||Isograisse/Cran/Sans Limite|Hariteyama|ハリテヤマ|Hariyama
298|298|Azurill|0h|50.20.40.20.40.20|3||Isograisse/Coloforce/Herbivore|Ruriri|ルリリ|Azurill
299|299|Tarinor|5|30.45.135.45.90.30|3||Fermeté/Magnépiège/Force Sable|Nosepass|ノズパス|Nosepass
300|300|Skitty|0|50.45.45.35.35.50|3||Joli Sourire/Normalise/Peau Miracle|Eneco|エネコ|Skitty
301|301|Delcatty|0|70.65.65.55.55.90|3||Joli Sourire/Normalise/Peau Miracle|Enekororo|エネコロロ|Delcatty
302|302|Ténéfix|g7|50.75.75.65.65.50|3||Regard Vif/Frein/Farceur|Yamirami|ヤミラミ|Sableye
303|303|Mysdibule|8h|50.85.85.55.55.50|3||Hyper Cutter/Intimidation/Sans Limite|Kucheat|クチート|Mawile
304|304|Galekid|85|50.70.100.40.40.30|3||Fermeté/Tête de Roc/Heavy Metal|Cokodora|ココドラ|Aron
305|305|Galegon|85|60.90.140.50.50.40|3||Fermeté/Tête de Roc/Heavy Metal|Kodora|コドラ|Lairon
306|306|Galeking|85|70.110.180.60.60.50|3||Fermeté/Tête de Roc/Heavy Metal|Bossgodora|ボスゴドラ|Aggron
307|307|Méditikka|1d|30.40.55.40.55.60|3||Force Pure/Télépathe|Asanan|アサナン|Meditite
308|308|Charmina|1d|60.60.75.60.75.80|3||Force Pure/Télépathe|Charem|チャーレム|Medicham
309|309|Dynavolt|c|40.45.40.65.40.65|3||Statik/Paratonnerre/Moins|Rakurai|ラクライ|Electrike
310|310|Élecsprint|c|70.75.60.105.60.105|3||Statik/Paratonnerre/Moins|Livolt|ライボルト|Manectric
311|311|Posipi|c|60.50.40.85.75.95|3||Plus/Paratonnerre|Prasle|プラスル|Plusle
312|312|Négapi|c|60.40.50.75.85.95|3||Moins/Absorbe-Volt|Minun|マイナン|Minun
313|313|Muciole|6|65.73.75.47.85.85|3||Lumiattirance/Essaim/Farceur|Barubeat|バルビート|Volbeat
314|314|Lumivole|6|65.47.75.73.85.85|3||Benêt/Lentiteintée/Farceur|Illumise|イルミーゼ|Illumise
315|315|Rosélia|b3|50.60.45.100.80.65|3||Médic Nature/Point Poison/Feuille Garde|Roselia|ロゼリア|Roselia
316|316|Gloupti|3|70.43.53.43.53.40|3||Suintement/Glu/Gloutonnerie|Gokulin|ゴクリン|Gulpin
317|317|Avaltout|3|100.73.83.73.83.55|3||Suintement/Glu/Gloutonnerie|Marunoom|マルノーム|Swalot
318|318|Carvanha|ag|45.90.20.65.20.65|3||Peau Dure/Turbo|Kibanha|キバニア|Carvanha
319|319|Sharpedo|ag|70.120.40.95.40.95|3||Peau Dure/Turbo|Samehader|サメハダー|Sharpedo
320|320|Wailmer|a|130.70.35.70.35.60|3||Ignifu-Voile/Benêt/Pression|Hoeruko|ホエルコ|Wailmer
321|321|Wailord|a|170.90.45.90.45.60|3||Ignifu-Voile/Benêt/Pression|Whaloh|ホエルオー|Wailord
322|322|Chamallot|94|60.60.40.65.45.35|3||Benêt/Simple/Tempo Perso|Donmel|ドンメル|Numel
323|323|Camérupt|94|70.100.70.105.75.40|3||Armumagma/Solide Roc/Colérique|Bakuuda|バクーダ|Camerupt
324|324|Chartor|9|70.85.140.85.70.20|3||Écran Fumée/Sécheresse/Coque Armure|Cotoise|コータス|Torkoal
325|325|Spoink|d|60.25.35.70.80.60|3||Isograisse/Tempo Perso/Gloutonnerie|Baneboo|バネブー|Spoink
326|326|Groret|d|80.45.65.90.110.80|3||Isograisse/Tempo Perso/Gloutonnerie|Boopig|ブーピッグ|Grumpig
327|327|Spinda|0|60.60.60.60.60.60|3||Tempo Perso/Pieds Confus/Contestation|Patcheel|パッチール|Spinda
328|328|Kraknoix|4|45.100.45.45.45.10|3||Hyper Cutter/Piège Sable/Sans Limite|Nuckrar|ナックラー|Trapinch
329|329|Vibraninf|4f|50.70.50.50.50.70|3||Lévitation|Vibrava|ビブラーバ|Vibrava
330|330|Libégon|4f|80.100.80.80.80.100|3||Lévitation|Flygon|フライゴン|Flygon
331|331|Cacnea|b|50.85.40.85.40.35|3||Voile Sable/Absorbe-Eau|Sabonea|サボネア|Cacnea
332|332|Cacturne|bg|70.115.60.115.60.55|3||Voile Sable/Absorbe-Eau|Noctus|ノクタス|Cacturne
333|333|Tylton|02|45.40.60.40.75.50|3||Médic Nature/Ciel Gris|Tyltto|チルット|Swablu
334|334|Altaria|f2|75.70.90.70.105.80|3||Médic Nature/Ciel Gris|Tyltalis|チルタリス|Altaria
335|335|Mangriff|0|73.115.60.60.60.90|3||Vaccin/Rage Poison|Zangoose|ザングース|Zangoose
336|336|Séviper|3|73.100.60.100.60.65|3||Mue/Infiltration|Habunake|ハブネーク|Seviper
337|337|Séléroc|5d|90.55.65.95.85.70|3||Lévitation|Lunatone|ルナトーン|Lunatone
338|338|Solaroc|5d|90.95.85.55.65.70|3||Lévitation|Solrock|ソルロック|Solrock
339|339|Barloche|a4|50.48.43.46.41.60|3||Benêt/Anticipation/Hydratation|Dojoach|ドジョッチ|Barboach
340|340|Barbicha|a4|110.78.73.76.71.60|3||Benêt/Anticipation/Hydratation|Namazun|ナマズン|Whiscash
341|341|Écrapince|a|43.80.65.50.35.35|3||Hyper Cutter/Coque Armure/Adaptabilité|Heigani|ヘイガニ|Corphish
342|342|Colhomard|ag|63.120.85.90.55.55|3||Hyper Cutter/Coque Armure/Adaptabilité|Shizariger|シザリガー|Crawdaunt
343|343|Balbuto|4d|40.40.55.40.70.55|3||Lévitation|Yajilon|ヤジロン|Baltoy
344|344|Kaorine|4d|60.70.105.70.120.75|3||Lévitation|Nendoll|ネンドール|Claydol
345|345|Lilia|5b|66.41.77.61.87.23|3||Ventouse/Lavabo|Lilyla|リリーラ|Lileep
346|346|Vacilys|5b|86.81.97.81.107.43|3||Ventouse/Lavabo|Yuradle|ユレイドル|Cradily
347|347|Anorith|56|45.95.50.40.50.75|3||Armurbaston/Glissade|Anopth|アノプス|Anorith
348|348|Armaldo|56|75.125.100.70.80.45|3||Armurbaston/Glissade|Armaldo|アーマルド|Armaldo
349|349|Barpau|a|20.15.20.10.55.80|3||Glissade/Benêt/Adaptabilité|Hinbass|ヒンバス|Feebas
350|350|Milobellus|a|95.60.79.100.125.81|3||Écaille Spéciale/Battant/Joli Sourire|Milokaross|ミロカロス|Milotic
351|351|Morphéo|0|70.70.70.70.70.70|3||Météo|Powalen|ポワルン|Castform
352|352|Kecleon|0|60.90.70.60.120.40|3||Homochromie/Protéen|Kakureon|カクレオン|Kecleon
353|353|Polichombr|7|44.75.35.63.33.45|3||Insomnia/Fouille/Corps Maudit|Kagebouzu|カゲボウズ|Shuppet
354|354|Branette|7|64.115.65.83.63.65|3||Insomnia/Fouille/Corps Maudit|Juppeta|ジュペッタ|Banette
355|355|Skelénox|7|20.40.90.30.90.25|3||Lévitation/Fouille|Yomawaru|ヨマワル|Duskull
356|356|Téraclope|7|40.70.130.60.130.25|3||Pression/Fouille|Samayouru|サマヨール|Dusclops
357|357|Tropius|b2|99.68.83.72.87.51|3||Chlorophylle/Force Soleil/Récolte|Tropius|トロピウス|Tropius
358|358|Éoko|d|75.50.80.95.90.65|3||Lévitation|Chirean|チリーン|Chimecho
359|359|Absol|g|65.130.60.75.60.75|3||Pression/Chanceux/Cœur Noble|Absol|アブソル|Absol
360|360|Okéoké|d|95.23.48.23.48.23|3||Marque Ombre/Télépathe|Sohnano|ソーナノ|Wynaut
361|361|Stalgamin|e|50.50.50.50.50.50|3||Attention/Corps Gel/Lunatique|Yukiwarashi|ユキワラシ|Snorunt
362|362|Oniglali|e|80.80.80.80.80.80|3||Attention/Corps Gel/Lunatique|Onigohri|オニゴーリ|Glalie
363|363|Obalie|ea|70.40.50.55.50.25|3||Isograisse/Corps Gel/Benêt|Tamazarashi|タマザラシ|Spheal
364|364|Phogleur|ea|90.60.70.75.70.45|3||Isograisse/Corps Gel/Benêt|Todoggler|トドグラー|Sealeo
365|365|Kaimorse|ea|110.80.90.95.90.65|3||Isograisse/Corps Gel/Benêt|Todoseruga|トドゼルガ|Walrein
366|366|Coquiperl|a|35.64.85.74.55.32|3||Coque Armure/Phobique|Pearlulu|パールル|Clamperl
367|367|Serpang|a|55.104.105.94.75.52|3||Glissade/Ignifu-Voile|Huntail|ハンテール|Huntail
368|368|Rosabyss|a|55.84.105.114.75.52|3||Glissade/Hydratation|Sakurabyss|サクラビス|Gorebyss
369|369|Relicanth|a5|100.90.130.45.65.55|3||Glissade/Tête de Roc/Fermeté|Glanth|ジーランス|Relicanth
370|370|Lovdisc|a|43.30.55.40.65.97|3||Glissade/Hydratation|Lovecus|ラブカス|Luvdisc
371|371|Draby|f|45.75.60.40.30.50|3||Tête de Roc/Sans Limite|Tatsubay|タツベイ|Bagon
372|372|Drackhaus|f|65.95.100.60.50.50|3||Tête de Roc/Envelocape|Komoruu|コモルー|Shelgon
373|373|Drattak|f2|95.135.80.110.80.100|3||Intimidation/Impudence|Bohmander|ボーマンダ|Salamence
374|374|Terhal|8d|40.55.80.35.60.30|3||Corps Sain/Light Metal|Dumbber|ダンバル|Beldum
375|375|Métang|8d|60.75.100.55.80.50|3||Corps Sain/Light Metal|Metang|メタング|Metang
376|376|Métalosse|8d|80.135.130.95.90.70|3||Corps Sain/Light Metal|Metagross|メタグロス|Metagross
377|377|Regirock|5|80.100.200.50.100.50|3|l|Corps Sain/Fermeté|Regirock|レジロック|Regirock
378|378|Regice|e|80.50.100.100.200.50|3|l|Corps Sain/Corps Gel|Regice|レジアイス|Regice
379|379|Registeel|8|80.75.150.75.150.50|3|l|Corps Sain/Light Metal|Registeel|レジスチル|Registeel
380|380|Latias|fd|80.80.90.110.130.110|3|l|Lévitation|Latias|ラティアス|Latias
381|381|Latios|fd|80.90.80.130.110.110|3|l|Lévitation|Latios|ラティオス|Latios
382|382|Kyogre|a|100.100.90.150.140.90|3|l|Crachin|Kyogre|カイオーガ|Kyogre
383|383|Groudon|4|100.150.140.100.90.90|3|l|Sécheresse|Groudon|グラードン|Groudon
384|384|Rayquaza|f2|105.150.90.150.90.95|3|l|Air Lock|Rayquaza|レックウザ|Rayquaza
385|385|Jirachi|8d|100.100.100.100.100.100|3|f|Sérénité|Jirachi|ジラーチ|Jirachi
386|386|Deoxys|d|50.150.50.150.50.150|3|f|Pression|Deoxys|デオキシス|Deoxys
387|387|Tortipouss|b|55.68.64.45.55.31|4|s|Engrais/Coque Armure|Naetle|ナエトル|Turtwig
388|388|Boskara|b|75.89.85.55.65.36|4|s|Engrais/Coque Armure|Hayashigame|ハヤシガメ|Grotle
389|389|Torterra|b4|95.109.105.75.85.56|4|s|Engrais/Coque Armure|Dodaitose|ドダイトス|Torterra
390|390|Ouisticram|9|44.58.44.58.44.61|4|s|Brasier/Poing de Fer|Hikozaru|ヒコザル|Chimchar
391|391|Chimpenfeu|91|64.78.52.78.52.81|4|s|Brasier/Poing de Fer|Moukazaru|モウカザル|Monferno
392|392|Simiabraz|91|76.104.71.104.71.108|4|s|Brasier/Poing de Fer|Goukazaru|ゴウカザル|Infernape
393|393|Tiplouf|a|53.51.53.61.56.40|4|s|Torrent/Battant|Pochama|ポッチャマ|Piplup
394|394|Prinplouf|a|64.66.68.81.76.50|4|s|Torrent/Battant|Pottaishi|ポッタイシ|Prinplup
395|395|Pingoléon|a8|84.86.88.111.101.60|4|s|Torrent/Battant|Emperte|エンペルト|Empoleon
396|396|Étourmi|02|40.55.30.30.30.60|4||Regard Vif/Téméraire|Mukkuru|ムックル|Starly
397|397|Étourvol|02|55.75.50.40.40.80|4||Intimidation/Téméraire|Mukubird|ムクバード|Staravia
398|398|Étouraptor|02|85.120.70.50.60.100|4||Intimidation/Téméraire|Mukuhawk|ムクホーク|Staraptor
399|399|Keunotor|0|59.45.40.35.40.31|4||Simple/Inconscient/Lunatique|Bippa|ビッパ|Bidoof
400|400|Castorno|0a|79.85.60.55.60.71|4||Simple/Inconscient/Lunatique|Beadaru|ビーダル|Bibarel
401|401|Crikzik|6|37.25.41.25.41.25|4||Mue/Fuite|Korobohshi|コロボーシ|Kricketot
402|402|Mélokrik|6|77.85.51.55.51.65|4||Essaim/Technicien|Korotock|コロトック|Kricketune
403|403|Lixy|c|45.65.34.40.34.45|4||Rivalité/Intimidation/Cran|Kolink|コリンク|Shinx
404|404|Luxio|c|60.85.49.60.49.60|4||Rivalité/Intimidation/Cran|Luxio|ルクシオ|Luxio
405|405|Luxray|c|80.120.79.95.79.70|4||Rivalité/Intimidation/Cran|Rentorar|レントラー|Luxray
406|406|Rozbouton|b3|40.30.35.50.70.55|4||Médic Nature/Point Poison/Feuille Garde|Subomie|スボミー|Budew
407|407|Roserade|b3|60.70.65.125.105.90|4||Médic Nature/Point Poison/Technicien|Roserade|ロズレイド|Roserade
408|408|Kranidos|5|67.125.40.30.30.58|4||Brise Moule/Sans Limite|Zugaidos|ズガイドス|Cranidos
409|409|Charkos|5|97.165.60.65.50.58|4||Brise Moule/Sans Limite|Rampald|ラムパルド|Rampardos
410|410|Dinoclier|58|30.42.118.42.88.30|4||Fermeté/Anti-Bruit|Tatetops|タテトプス|Shieldon
411|411|Bastiodon|58|60.52.168.47.138.30|4||Fermeté/Anti-Bruit|Torideps|トリデプス|Bastiodon
412|412|Cheniti|6|40.29.45.29.45.36|4||Mue/Envelocape|Minomucchi|ミノムッチ|Burmy
413|413|Cheniselle|6b|60.59.85.79.105.36|4||Anticipation/Envelocape|Minomadam|ミノマダム|Wormadam
414|414|Papilord|62|70.94.50.94.50.66|4||Essaim/Lentiteintée|Gamale|ガーメイル|Mothim
415|415|Apitrini|62|30.30.42.30.42.70|4||Cherche Miel/Agitation|Mitsuhoney|ミツハニー|Combee
416|416|Apireine|62|70.80.102.80.102.40|4||Pression/Tension|Beequen|ビークイン|Vespiquen
417|417|Pachirisu|c|60.45.70.45.90.95|4||Fuite/Ramassage/Absorbe-Volt|Pachirisu|パチリス|Pachirisu
418|418|Mustébouée|a|55.65.35.60.30.85|4||Glissade/Ignifu-Voile|Buoysel|ブイゼル|Buizel
419|419|Mustéflott|a|85.105.55.85.50.115|4||Glissade/Ignifu-Voile|Floazel|フローゼル|Floatzel
420|420|Ceribou|b|45.35.45.62.53.35|4||Chlorophylle|Cherinbo|チェリンボ|Cherubi
421|421|Ceriflor|b|70.60.70.87.78.85|4||Don Floral|Cherrim|チェリム|Cherrim
422|422|Sancoki|a|76.48.48.57.62.34|4||Glu/Lavabo/Force Sable|Karanakushi|カラナクシ|Shellos
423|423|Tritosor|a4|111.83.68.92.82.39|4||Glu/Lavabo/Force Sable|Tritodon|トリトドン|Gastrodon
424|424|Capidextre|0|75.100.66.60.66.115|4||Technicien/Ramassage/Multi-Coups|Eteboth|エテボース|Ambipom
425|425|Baudrive|72|90.50.34.60.44.70|4||Boom Final/Délestage/Rage Brûlure|Fuwante|フワンテ|Drifloon
426|426|Grodrive|72|150.80.44.90.54.80|4||Boom Final/Délestage/Rage Brûlure|Fuwaride|フワライド|Drifblim
427|427|Laporeille|0|55.66.44.44.56.85|4||Fuite/Maladresse/Échauffement|Mimirol|ミミロル|Buneary
428|428|Lockpin|0|65.76.84.54.96.105|4||Joli Sourire/Maladresse/Échauffement|Mimilop|ミミロップ|Lopunny
429|429|Magirêve|7|60.60.60.105.105.105|4||Lévitation|Mumargi|ムウマージ|Mismagius
430|430|Corboss|g2|100.125.52.105.52.71|4||Insomnia/Chanceux/Impudence|Dongkarasu|ドンカラス|Honchkrow
431|431|Chaglam|0|49.55.42.42.37.85|4||Échauffement/Tempo Perso/Regard Vif|Nyarmar|ニャルマー|Glameow
432|432|Chaffreux|0|71.82.64.64.59.112|4||Isograisse/Tempo Perso/Acharné|Bunyatto|ブニャット|Purugly
433|433|Korillon|d|45.30.50.65.50.45|4||Lévitation|Lisyan|リーシャン|Chingling
434|434|Moufouette|3g|63.63.47.41.41.74|4||Puanteur/Boom Final/Regard Vif|Skunpuu|スカンプー|Stunky
435|435|Moufflair|3g|103.93.67.71.61.84|4||Puanteur/Boom Final/Regard Vif|Skutank|スカタンク|Skuntank
436|436|Archéomire|8d|57.24.86.24.86.23|4||Lévitation/Ignifugé/Heavy Metal|Dohmirror|ドーミラー|Bronzor
437|437|Archéodong|8d|67.89.116.79.116.33|4||Lévitation/Ignifugé/Heavy Metal|Dohtakun|ドータクン|Bronzong
438|438|Manzaï|5|50.80.95.10.45.10|4||Fermeté/Tête de Roc/Phobique|Usohachi|ウソハチ|Bonsly
439|439|Mime Jr.|dh|20.25.45.70.90.60|4||Anti-Bruit/Filtre/Technicien|Manene|マネネ|Mime Jr.
440|440|Ptiravi|0|100.5.5.15.65.30|4||Médic Nature/Sérénité/Garde-Ami|Pinpuku|ピンプク|Happiny
441|441|Pijako|02|76.65.45.92.42.91|4||Regard Vif/Pieds Confus/Cœur de Coq|Perap|ペラップ|Chatot
442|442|Spiritomb|7g|50.92.108.92.108.35|4||Pression/Infiltration|Mikaruge|ミカルゲ|Spiritomb
443|443|Griknot|f4|58.70.45.40.45.42|4||Voile Sable/Peau Dure|Fukamaru|フカマル|Gible
444|444|Carmache|f4|68.90.65.50.55.82|4||Voile Sable/Peau Dure|Gabite|ガバイト|Gabite
445|445|Carchacrok|f4|108.130.95.80.85.102|4||Voile Sable/Peau Dure|Gaburias|ガブリアス|Garchomp
446|446|Goinfrex|0|135.85.40.40.85.5|4||Ramassage/Isograisse/Gloutonnerie|Gonbe|ゴンベ|Munchlax
447|447|Riolu|1|40.70.40.35.40.60|4||Impassible/Attention/Farceur|Riolu|リオル|Riolu
448|448|Lucario|18|70.110.70.115.70.90|4||Impassible/Attention/Cœur Noble|Lucario|ルカリオ|Lucario
449|449|Hippopotas|4|68.72.78.38.42.32|4||Sable Volant/Force Sable|Hippopotas|ヒポポタス|Hippopotas
450|450|Hippodocus|4|108.112.118.68.72.47|4||Sable Volant/Force Sable|Kabaldon|カバルドン|Hippowdon
451|451|Rapion|36|40.50.90.30.55.65|4||Armurbaston/Sniper/Regard Vif|Scorupi|スコルピ|Skorupi
452|452|Drascore|3g|70.90.110.60.75.95|4||Armurbaston/Sniper/Regard Vif|Dorapion|ドラピオン|Drapion
453|453|Cradopaud|31|48.61.40.61.40.50|4||Anticipation/Peau Sèche/Toxitouche|Gureggru|グレッグル|Croagunk
454|454|Coatox|31|83.106.65.86.65.85|4||Anticipation/Peau Sèche/Toxitouche|Dokurog|ドクロッグ|Toxicroak
455|455|Vortente|b|74.100.72.90.72.46|4||Lévitation|Muskippa|マスキッパ|Carnivine
456|456|Écayon|a|49.49.56.49.61.66|4||Glissade/Lavabo/Ignifu-Voile|Keikouo|ケイコウオ|Finneon
457|457|Luminéon|a|69.69.76.69.86.91|4||Glissade/Lavabo/Ignifu-Voile|Neolant|ネオラント|Lumineon
458|458|Babimanta|a2|45.20.50.60.120.50|4||Glissade/Absorbe-Eau/Ignifu-Voile|Tamanta|タマンタ|Mantyke
459|459|Blizzi|be|60.62.50.62.60.40|4||Alerte Neige/Anti-Bruit|Yukikaburi|ユキカブリ|Snover
460|460|Blizzaroi|be|90.92.75.92.85.60|4||Alerte Neige/Anti-Bruit|Yukinooh|ユキノオー|Abomasnow
461|461|Dimoret|ge|70.120.65.45.85.125|4||Pression/Pickpocket|Manyula|マニューラ|Weavile
462|462|Magnézone|c8|70.70.115.130.90.60|4||Magnépiège/Fermeté/Analyste|Jibacoil|ジバコイル|Magnezone
463|463|Coudlangue|0|110.85.95.80.95.50|4||Tempo Perso/Benêt/Ciel Gris|Berobelt|ベロベルト|Lickilicky
464|464|Rhinastoc|45|115.140.130.55.55.40|4||Paratonnerre/Solide Roc/Téméraire|Dosidon|ドサイドン|Rhyperior
465|465|Bouldeneu|b|100.100.125.110.50.50|4||Chlorophylle/Feuille Garde/Régé-Force|Mojumbo|モジャンボ|Tangrowth
466|466|Élekable|c|75.123.67.95.85.95|4||Motorisé/Esprit Vital|Elekible|エレキブル|Electivire
467|467|Maganon|9|75.95.67.125.95.83|4||Corps Ardent/Esprit Vital|Booburn|ブーバーン|Magmortar
468|468|Togekiss|h2|85.50.95.120.115.80|4||Agitation/Sérénité/Chanceux|Togekiss|トゲキッス|Togekiss
469|469|Yanmega|62|86.76.86.116.56.95|4||Turbo/Lentiteintée/Fouille|Megayanma|メガヤンマ|Yanmega
470|470|Phyllali|b|65.110.130.60.65.95|4||Feuille Garde/Chlorophylle|Leafia|リーフィア|Leafeon
471|471|Givrali|e|65.60.110.130.95.65|4||Rideau Neige/Corps Gel|Glacia|グレイシア|Glaceon
472|472|Scorvol|42|75.95.125.45.75.95|4||Hyper Cutter/Voile Sable/Soin Poison|Glion|グライオン|Gliscor
473|473|Mammochon|e4|110.130.80.70.60.80|4||Benêt/Rideau Neige/Isograisse|Mammoo|マンムー|Mamoswine
474|474|Porygon-Z|0|85.80.70.135.75.90|4||Adaptabilité/Télécharge/Analyste|Porygon-Z|ポリゴンＺ|Porygon-Z
475|475|Gallame|d1|68.125.65.65.115.80|4||Impassible/Incisif/Cœur Noble|Erureido|エルレイド|Gallade
476|476|Tarinorme|58|60.55.145.75.150.40|4||Fermeté/Magnépiège/Force Sable|Dainose|ダイノーズ|Probopass
477|477|Noctunoir|7|45.100.135.65.135.45|4||Pression/Fouille|Yonoir|ヨノワール|Dusknoir
478|478|Momartik|e7|70.80.70.80.70.110|4||Rideau Neige/Corps Maudit|Yukimenoko|ユキメノコ|Froslass
479|479|Motisma|c7|50.50.77.95.77.91|4||Lévitation|Rotom|ロトム|Rotom
480|480|Créhelf|d|75.75.130.75.130.95|4|l|Lévitation|Yuxie|ユクシー|Uxie
481|481|Créfollet|d|80.105.105.105.105.80|4|l|Lévitation|Emrit|エムリット|Mesprit
482|482|Créfadet|d|75.125.70.125.70.115|4|l|Lévitation|Agnome|アグノム|Azelf
483|483|Dialga|8f|100.120.120.150.100.90|4|l|Pression/Télépathe|Dialga|ディアルガ|Dialga
484|484|Palkia|af|90.120.100.150.120.100|4|l|Pression/Télépathe|Palkia|パルキア|Palkia
485|485|Heatran|98|91.90.106.130.106.77|4|l|Torche/Corps Ardent|Heatran|ヒードラン|Heatran
486|486|Regigigas|0|110.160.110.80.110.100|4|l|Début Calme|Regigigas|レジギガス|Regigigas
487|487|Giratina|7f|150.100.120.100.120.90|4|l|Pression/Télépathe|Giratina|ギラティナ|Giratina
488|488|Cresselia|d|120.70.110.75.120.85|4|l|Lévitation|Cresselia|クレセリア|Cresselia
489|489|Phione|a|80.80.80.80.80.80|4|f|Hydratation|Phione|フィオネ|Phione
490|490|Manaphy|a|100.100.100.100.100.100|4|f|Hydratation|Manaphy|マナフィ|Manaphy
491|491|Darkrai|g|70.90.90.135.90.125|4|f|Mauvais Rêve|Darkrai|ダークライ|Darkrai
492|492|Shaymin|b|100.100.100.100.100.100|4|f|Médic Nature|Shaymin|シェイミ|Shaymin
493|493|Arceus|0|120.120.120.120.120.120|4|f|Multi-Type|Arceus|アルセウス|Arceus
494|494|Victini|d9|100.100.100.100.100.100|5|f|Victorieux|Victini|ビクティニ|Victini
495|495|Vipélierre|b|45.45.55.45.55.63|5|s|Engrais/Contestation|Tsutarja|ツタージャ|Snivy
496|496|Lianaja|b|60.60.75.60.75.83|5|s|Engrais/Contestation|Janovy|ジャノビー|Servine
497|497|Majaspic|b|75.75.95.75.95.113|5|s|Engrais/Contestation|Jalorda|ジャローダ|Serperior
498|498|Gruikui|9|65.63.45.45.45.45|5|s|Brasier/Isograisse|Pokabu|ポカブ|Tepig
499|499|Grotichon|91|90.93.55.70.55.55|5|s|Brasier/Isograisse|Chaoboo|チャオブー|Pignite
500|500|Roitiflam|91|110.123.65.100.65.65|5|s|Brasier/Téméraire|Enbuoh|エンブオー|Emboar
501|501|Moustillon|a|55.55.45.63.45.45|5|s|Torrent/Coque Armure|Mijumaru|ミジュマル|Oshawott
502|502|Mateloutre|a|75.75.60.83.60.60|5|s|Torrent/Coque Armure|Futachimaru|フタチマル|Dewott
503|503|Clamiral|a|95.100.85.108.70.70|5|s|Torrent/Coque Armure|Daikenki|ダイケンキ|Samurott
504|504|Ratentif|0|45.55.39.35.39.42|5||Fuite/Regard Vif/Analyste|Minezumi|ミネズミ|Patrat
505|505|Miradar|0|60.85.69.60.69.77|5||Lumiattirance/Regard Vif/Analyste|Miruhog|ミルホッグ|Watchog
506|506|Ponchiot|0|45.60.45.25.45.55|5||Esprit Vital/Ramassage/Fuite|Yorterrie|ヨーテリー|Lillipup
507|507|Ponchien|0|65.80.65.35.65.60|5||Intimidation/Baigne Sable/Querelleur|Herderrie|ハーデリア|Herdier
508|508|Mastouffe|0|85.110.90.45.90.80|5||Intimidation/Baigne Sable/Querelleur|Mooland|ムーランド|Stoutland
509|509|Chacripan|g|41.50.37.50.37.66|5||Échauffement/Délestage/Farceur|Choroneko|チョロネコ|Purrloin
510|510|Léopardus|g|64.88.50.88.50.106|5||Échauffement/Délestage/Farceur|Lepardas|レパルダス|Liepard
511|511|Feuillajou|b|50.53.48.53.48.64|5||Gloutonnerie/Engrais|Yanappu|ヤナップ|Pansage
512|512|Feuiloutan|b|75.98.63.98.63.101|5||Gloutonnerie/Engrais|Yanakkie|ヤナッキー|Simisage
513|513|Flamajou|9|50.53.48.53.48.64|5||Gloutonnerie/Brasier|Baoppu|バオップ|Pansear
514|514|Flamoutan|9|75.98.63.98.63.101|5||Gloutonnerie/Brasier|Baokkie|バオッキー|Simisear
515|515|Flotajou|a|50.53.48.53.48.64|5||Gloutonnerie/Torrent|Hiyappu|ヒヤップ|Panpour
516|516|Flotoutan|a|75.98.63.98.63.101|5||Gloutonnerie/Torrent|Hiyakkie|ヒヤッキー|Simipour
517|517|Munna|d|76.25.45.67.55.24|5||Prédiction/Synchro/Télépathe|Munna|ムンナ|Munna
518|518|Mushana|d|116.55.85.107.95.29|5||Prédiction/Synchro/Télépathe|Musharna|ムシャーナ|Musharna
519|519|Poichigeon|02|50.55.50.36.30.43|5||Cœur de Coq/Chanceux/Rivalité|Mamepato|マメパト|Pidove
520|520|Colombeau|02|62.77.62.50.42.65|5||Cœur de Coq/Chanceux/Rivalité|Hatoboh|ハトーボー|Tranquill
521|521|Déflaisan|02|80.115.80.65.55.93|5||Cœur de Coq/Chanceux/Rivalité|Kenhallow|ケンホロウ|Unfezant
522|522|Zébibron|c|45.60.32.50.32.76|5||Paratonnerre/Motorisé/Herbivore|Shimama|シママ|Blitzle
523|523|Zéblitz|c|75.100.63.80.63.116|5||Paratonnerre/Motorisé/Herbivore|Zebraika|ゼブライカ|Zebstrika
524|524|Nodulithe|5|55.75.85.25.25.15|5||Fermeté/Armurouillée/Force Sable|Dangoro|ダンゴロ|Roggenrola
525|525|Géolithe|5|70.105.105.50.40.20|5||Fermeté/Armurouillée/Force Sable|Gantle|ガントル|Boldore
526|526|Gigalithe|5|85.135.130.60.80.25|5||Fermeté/Sable Volant/Force Sable|Gigaiath|ギガイアス|Gigalith
527|527|Chovsourir|d2|65.45.43.55.43.72|5||Inconscient/Maladresse/Simple|Koromori|コロモリ|Woobat
528|528|Rhinolove|d2|67.57.55.77.55.114|5||Inconscient/Maladresse/Simple|Kokoromori|ココロモリ|Swoobat
529|529|Rototaupe|4|60.85.40.30.45.68|5||Baigne Sable/Force Sable/Brise Moule|Mogurew|モグリュー|Drilbur
530|530|Minotaupe|48|110.135.60.50.65.88|5||Baigne Sable/Force Sable/Brise Moule|Doryuzu|ドリュウズ|Excadrill
531|531|Nanméouïe|0|103.60.86.60.86.50|5||Cœur Soin/Régé-Force/Maladresse|Tabunne|タブンネ|Audino
532|532|Charpenti|1|75.80.55.25.35.35|5||Cran/Sans Limite/Poing de Fer|Dokkorer|ドッコラー|Timburr
533|533|Ouvrifier|1|85.105.85.40.50.40|5||Cran/Sans Limite/Poing de Fer|Dotekkotsu|ドテッコツ|Gurdurr
534|534|Bétochef|1|105.140.95.55.65.45|5||Cran/Sans Limite/Poing de Fer|Roubushin|ローブシン|Conkeldurr
535|535|Tritonde|a|50.50.40.50.40.64|5||Glissade/Hydratation/Absorbe-Eau|Otamaro|オタマロ|Tympole
536|536|Batracné|a4|75.65.55.65.55.69|5||Glissade/Hydratation/Absorbe-Eau|Gamagaru|ガマガル|Palpitoad
537|537|Crapustule|a4|105.95.75.85.75.74|5||Glissade/Toxitouche/Absorbe-Eau|Gamageroge|ガマゲロゲ|Seismitoad
538|538|Judokrak|1|120.100.85.30.85.45|5||Cran/Attention/Brise Moule|Nageki|ナゲキ|Throh
539|539|Karaclée|1|75.125.75.30.75.85|5||Fermeté/Attention/Brise Moule|Dageki|ダゲキ|Sawk
540|540|Larveyette|6b|45.53.70.40.60.42|5||Essaim/Chlorophylle/Envelocape|Kurumiru|クルミル|Sewaddle
541|541|Couverdure|6b|55.63.90.50.80.42|5||Feuille Garde/Chlorophylle/Envelocape|Kurumayu|クルマユ|Swadloon
542|542|Manternel|6b|75.103.80.70.80.92|5||Essaim/Chlorophylle/Envelocape|Hahakomori|ハハコモリ|Leavanny
543|543|Venipatte|63|30.45.59.30.39.57|5||Point Poison/Essaim/Turbo|Fushide|フシデ|Venipede
544|544|Scobolide|63|40.55.99.40.79.47|5||Point Poison/Essaim/Turbo|Wheega|ホイーガ|Whirlipede
545|545|Brutapode|63|60.100.89.55.69.112|5||Point Poison/Essaim/Turbo|Pendror|ペンドラー|Scolipede
546|546|Doudouvet|bh|40.27.60.37.50.66|5||Farceur/Infiltration/Chlorophylle|Monmen|モンメン|Cottonee
547|547|Farfaduvet|bh|60.67.85.77.75.116|5||Farceur/Infiltration/Chlorophylle|Elfuun|エルフーン|Whimsicott
548|548|Chlorobule|b|45.35.50.70.50.30|5||Chlorophylle/Tempo Perso/Feuille Garde|Churine|チュリネ|Petilil
549|549|Fragilady|b|70.60.75.110.75.90|5||Chlorophylle/Tempo Perso/Feuille Garde|Dredear|ドレディア|Lilligant
550|550|Bargantua|a|70.92.65.80.55.98|5||Téméraire/Adaptabilité/Brise Moule|Bassrao|バスラオ|Basculin
551|551|Mascaïman|4g|50.72.35.35.35.65|5||Intimidation/Impudence/Colérique|Meguroco|メグロコ|Sandile
552|552|Escroco|4g|60.82.45.45.45.74|5||Intimidation/Impudence/Colérique|Waruvile|ワルビル|Krokorok
553|553|Crocorible|4g|95.117.80.65.70.92|5||Intimidation/Impudence/Colérique|Waruvial|ワルビアル|Krookodile
554|554|Darumarond|9|70.90.45.15.45.50|5||Agitation/Attention|Darumakka|ダルマッカ|Darumaka
555|555|Darumacho|9|105.140.55.30.55.95|5||Sans Limite/Mode Transe|Hihidaruma|ヒヒダルマ|Darmanitan
556|556|Maracachi|b|75.86.67.106.67.60|5||Absorbe-Eau/Chlorophylle/Lavabo|Maracacchi|マラカッチ|Maractus
557|557|Crabicoque|65|50.65.85.35.35.55|5||Fermeté/Coque Armure/Armurouillée|Ishizumai|イシズマイ|Dwebble
558|558|Crabaraque|65|70.105.125.65.75.45|5||Fermeté/Coque Armure/Armurouillée|Iwapalace|イワパレス|Crustle
559|559|Baggiguane|g1|50.75.70.35.70.48|5||Mue/Impudence/Intimidation|Zuruggu|ズルッグ|Scraggy
560|560|Baggaïd|g1|65.90.115.45.115.58|5||Mue/Impudence/Intimidation|Zuruzukin|ズルズキン|Scrafty
561|561|Cryptéro|d2|72.58.80.103.80.97|5||Peau Miracle/Garde Magik/Lentiteintée|Symboler|シンボラー|Sigilyph
562|562|Tutafeh|7|38.30.85.55.65.30|5||Momie|Desumasu|デスマス|Yamask
563|563|Tutankafer|7|58.50.145.95.105.30|5||Momie|Desukarn|デスカーン|Cofagrigus
564|564|Carapagos|a5|54.78.103.53.45.22|5||Solide Roc/Fermeté/Glissade|Protoga|プロトーガ|Tirtouga
565|565|Mégapagos|a5|74.108.133.83.65.32|5||Solide Roc/Fermeté/Glissade|Abagoura|アバゴーラ|Carracosta
566|566|Arkéapti|52|55.112.45.74.45.70|5||Défaitiste|Archen|アーケン|Archen
567|567|Aéroptéryx|52|75.140.65.112.65.110|5||Défaitiste|Archeos|アーケオス|Archeops
568|568|Miamiasme|3|50.50.62.40.62.65|5||Puanteur/Glu/Boom Final|Yabukuron|ヤブクロン|Trubbish
569|569|Miasmax|3|80.95.82.60.82.75|5||Puanteur/Armurouillée/Boom Final|Dustdas|ダストダス|Garbodor
570|570|Zorua|g|40.65.40.80.40.65|5||Illusion|Zorua|ゾロア|Zorua
571|571|Zoroark|g|60.105.60.120.60.105|5||Illusion|Zoroark|ゾロアーク|Zoroark
572|572|Chinchidou|0|55.50.40.40.40.75|5||Joli Sourire/Technicien/Multi-Coups|Chillarmy|チラーミィ|Minccino
573|573|Pashmilla|0|75.95.60.65.60.115|5||Joli Sourire/Technicien/Multi-Coups|Chillaccino|チラチーノ|Cinccino
574|574|Scrutella|d|45.30.50.55.65.45|5||Fouille/Battant/Marque Ombre|Gothimu|ゴチム|Gothita
575|575|Mesmérella|d|60.45.70.75.85.55|5||Fouille/Battant/Marque Ombre|Gothimiru|ゴチミル|Gothorita
576|576|Sidérella|d|70.55.95.95.110.65|5||Fouille/Battant/Marque Ombre|Gothiruselle|ゴチルゼル|Gothitelle
577|577|Nucléos|d|45.30.40.105.50.20|5||Envelocape/Garde Magik/Régé-Force|Uniran|ユニラン|Solosis
578|578|Méios|d|65.40.50.125.60.30|5||Envelocape/Garde Magik/Régé-Force|Doublan|ダブラン|Duosion
579|579|Symbios|d|110.65.75.125.85.30|5||Envelocape/Garde Magik/Régé-Force|Lanculus|ランクルス|Reuniclus
580|580|Couaneton|a2|62.44.50.44.50.55|5||Regard Vif/Cœur de Coq/Hydratation|Koaruhie|コアルヒー|Ducklett
581|581|Lakmécygne|a2|75.87.63.87.63.98|5||Regard Vif/Cœur de Coq/Hydratation|Swanna|スワンナ|Swanna
582|582|Sorbébé|e|36.50.50.65.60.44|5||Corps Gel/Rideau Neige/Armurouillée|Vanipeti|バニプッチ|Vanillite
583|583|Sorboul|e|51.65.65.80.75.59|5||Corps Gel/Rideau Neige/Armurouillée|Vanirich|バニリッチ|Vanillish
584|584|Sorbouboul|e|71.95.85.110.95.79|5||Corps Gel/Alerte Neige/Armurouillée|Baivanilla|バイバニラ|Vanilluxe
585|585|Vivaldaim|0b|60.60.50.40.50.75|5||Chlorophylle/Herbivore/Sérénité|Shikijika|シキジカ|Deerling
586|586|Haydaim|0b|80.100.70.60.70.95|5||Chlorophylle/Herbivore/Sérénité|Mebukijika|メブキジカ|Sawsbuck
587|587|Emolga|c2|55.75.60.75.60.103|5||Statik/Motorisé|Emolga|エモンガ|Emolga
588|588|Carabing|6|50.75.45.40.45.60|5||Essaim/Mue/Annule Garde|Kaburumo|カブルモ|Karrablast
589|589|Lançargot|68|70.135.105.60.105.20|5||Essaim/Coque Armure/Envelocape|Chevargo|シュバルゴ|Escavalier
590|590|Trompignon|b3|69.55.45.55.55.15|5||Pose Spore/Régé-Force|Tamagetake|タマゲタケ|Foongus
591|591|Gaulet|b3|114.85.70.85.80.30|5||Pose Spore/Régé-Force|Morobareru|モロバレル|Amoonguss
592|592|Viskuse|a7|55.40.50.65.85.40|5||Absorbe-Eau/Corps Maudit/Moiteur|Pururill|プルリル|Frillish
593|593|Moyade|a7|100.60.70.85.105.60|5||Absorbe-Eau/Corps Maudit/Moiteur|Burungel|ブルンゲル|Jellicent
594|594|Mamanbo|a|165.75.80.40.45.65|5||Cœur Soin/Hydratation/Régé-Force|Mamanbou|ママンボウ|Alomomola
595|595|Statitik|6c|50.47.50.57.50.65|5||Œil Composé/Tension/Essaim|Bachuru|バチュル|Joltik
596|596|Mygavolt|6c|70.77.60.97.60.108|5||Œil Composé/Tension/Essaim|Dentula|デンチュラ|Galvantula
597|597|Grindur|b8|44.50.91.24.86.10|5||Épine de Fer|Tesseed|テッシード|Ferroseed
598|598|Noacier|b8|74.94.131.54.116.20|5||Épine de Fer/Anticipation|Nutrey|ナットレイ|Ferrothorn
599|599|Tic|8|40.55.70.45.60.30|5||Plus/Moins/Corps Sain|Giaru|ギアル|Klink
600|600|Clic|8|60.80.95.70.85.50|5||Plus/Moins/Corps Sain|Gigiaru|ギギアル|Klang
601|601|Cliticlic|8|60.100.115.70.85.90|5||Plus/Moins/Corps Sain|Gigigiaru|ギギギアル|Klinklang
602|602|Anchwatt|c|35.55.40.45.40.60|5||Lévitation|Shibishirasu|シビシラス|Tynamo
603|603|Lampéroie|c|65.85.70.75.70.40|5||Lévitation|Shibibeel|シビビール|Eelektrik
604|604|Ohmassacre|c|85.115.80.105.80.50|5||Lévitation|Shibirudon|シビルドン|Eelektross
605|605|Lewsor|d|55.55.55.85.55.30|5||Télépathe/Synchro/Analyste|Ligray|リグレー|Elgyem
606|606|Neitram|d|75.75.75.125.95.40|5||Télépathe/Synchro/Analyste|Ohbem|オーベム|Beheeyem
607|607|Funécire|79|50.30.55.65.55.20|5||Torche/Corps Ardent/Infiltration|Hitomoshi|ヒトモシ|Litwick
608|608|Mélancolux|79|60.40.60.95.60.55|5||Torche/Corps Ardent/Infiltration|Lampler|ランプラー|Lampent
609|609|Lugulabre|79|60.55.90.145.90.80|5||Torche/Corps Ardent/Infiltration|Chandela|シャンデラ|Chandelure
610|610|Coupenotte|f|46.87.60.30.40.57|5||Rivalité/Brise Moule/Tension|Kibago|キバゴ|Axew
611|611|Incisache|f|66.117.70.40.50.67|5||Rivalité/Brise Moule/Tension|Onondo|オノンド|Fraxure
612|612|Tranchodon|f|76.147.90.60.70.97|5||Rivalité/Brise Moule/Tension|Ononokus|オノノクス|Haxorus
613|613|Polarhume|e|55.70.40.60.40.40|5||Rideau Neige/Chasse-Neige/Phobique|Kumasyun|クマシュン|Cubchoo
614|614|Polagriffe|e|95.130.80.70.80.50|5||Rideau Neige/Chasse-Neige/Glissade|Tunbear|ツンベアー|Beartic
615|615|Hexagel|e|80.50.50.95.135.105|5||Lévitation|Freegeo|フリージオ|Cryogonal
616|616|Escargaume|6|50.40.85.40.65.25|5||Hydratation/Coque Armure/Envelocape|Chobomaki|チョボマキ|Shelmet
617|617|Limaspeed|6|80.70.40.100.60.145|5||Hydratation/Glu/Délestage|Agilder|アギルダー|Accelgor
618|618|Limonde|4c|109.66.84.81.99.32|5||Statik/Échauffement/Voile Sable|Maggyo|マッギョ|Stunfisk
619|619|Kungfouine|1|45.85.50.55.50.65|5||Attention/Régé-Force/Téméraire|Kojofu|コジョフー|Mienfoo
620|620|Shaofouine|1|65.125.60.95.60.105|5||Attention/Régé-Force/Téméraire|Kojondo|コジョンド|Mienshao
621|621|Drakkarmin|f|77.120.90.60.90.48|5||Peau Dure/Sans Limite/Brise Moule|Crimgan|クリムガン|Druddigon
622|622|Gringolem|47|59.74.50.35.50.35|5||Poing de Fer/Maladresse/Annule Garde|Gobit|ゴビット|Golett
623|623|Golemastoc|47|89.124.80.55.80.55|5||Poing de Fer/Maladresse/Annule Garde|Goloog|ゴルーグ|Golurk
624|624|Scalpion|g8|45.85.70.40.40.60|5||Acharné/Attention/Pression|Komatana|コマタナ|Pawniard
625|625|Scalproie|g8|65.125.100.60.70.70|5||Acharné/Attention/Pression|Kirikizan|キリキザン|Bisharp
626|626|Frison|0|95.110.95.40.95.55|5||Téméraire/Herbivore/Anti-Bruit|Buffron|バッフロン|Bouffalant
627|627|Furaiglon|02|70.83.50.37.50.60|5||Regard Vif/Sans Limite/Agitation|Washibon|ワシボン|Rufflet
628|628|Gueriaigle|02|100.123.75.57.75.80|5||Regard Vif/Sans Limite/Acharné|Warrgle|ウォーグル|Braviary
629|629|Vostourno|g2|70.55.75.45.65.60|5||Cœur de Coq/Envelocape/Armurouillée|Valchai|バルチャイ|Vullaby
630|630|Vaututrice|g2|110.65.105.55.95.80|5||Cœur de Coq/Envelocape/Armurouillée|Vulgina|バルジーナ|Mandibuzz
631|631|Aflamanoir|9|85.97.66.105.66.65|5||Gloutonnerie/Torche/Écran Fumée|Kuitaran|クイタラン|Heatmor
632|632|Fermite|68|58.109.112.48.48.109|5||Essaim/Agitation/Absentéisme|Aiant|アイアント|Durant
633|633|Solochi|gf|52.65.50.45.50.38|5||Agitation|Monozu|モノズ|Deino
634|634|Diamat|gf|72.85.70.65.70.58|5||Agitation|Dihead|ジヘッド|Zweilous
635|635|Trioxhydre|gf|92.105.90.125.90.98|5||Lévitation|Sazandora|サザンドラ|Hydreigon
636|636|Pyronille|69|55.85.55.50.55.60|5||Corps Ardent/Essaim|Merlarva|メラルバ|Larvesta
637|637|Pyrax|69|85.60.65.135.105.100|5||Corps Ardent/Essaim|Ulgamoth|ウルガモス|Volcarona
638|638|Cobaltium|81|91.90.129.90.72.108|5|l|Cœur Noble|Cobalon|コバルオン|Cobalion
639|639|Terrakium|51|91.129.90.72.90.108|5|l|Cœur Noble|Terrakion|テラキオン|Terrakion
640|640|Viridium|b1|91.90.72.90.129.108|5|l|Cœur Noble|Virizion|ビリジオン|Virizion
641|641|Boréas|2|79.115.70.125.80.111|5|l|Farceur/Acharné|Tornelos|トルネロス|Tornadus
642|642|Fulguris|c2|79.115.70.125.80.111|5|l|Farceur/Acharné|Voltolos|ボルトロス|Thundurus
643|643|Reshiram|f9|100.120.100.150.120.90|5|l|Turbo Brasier|Reshiram|レシラム|Reshiram
644|644|Zekrom|fc|100.150.120.120.100.90|5|l|Téra-Voltage|Zekrom|ゼクロム|Zekrom
645|645|Démétéros|42|89.125.90.115.80.101|5|l|Force Sable/Sans Limite|Landlos|ランドロス|Landorus
646|646|Kyurem|fe|125.130.90.130.90.95|5|l|Pression|Kyurem|キュレム|Kyurem
647|647|Keldeo|a1|91.72.90.129.90.108|5|f|Cœur Noble|Keldeo|ケルディオ|Keldeo
648|648|Meloetta|0d|100.77.77.128.128.90|5|f|Sérénité|Meloetta|メロエッタ|Meloetta
649|649|Genesect|68|71.120.95.120.95.99|5|f|Télécharge|Genesect|ゲノセクト|Genesect
650|650|Marisson|b|56.61.65.48.45.38|6|s|Engrais/Pare-Balles|Harimaron|ハリマロン|Chespin
651|651|Boguérisse|b|61.78.95.56.58.57|6|s|Engrais/Pare-Balles|Hariborg|ハリボーグ|Quilladin
652|652|Blindépique|b1|88.107.122.74.75.64|6|s|Engrais/Pare-Balles|Brigarron|ブリガロン|Chesnaught
653|653|Feunnec|9|40.45.40.62.60.60|6|s|Brasier/Magicien|Fokko|フォッコ|Fennekin
654|654|Roussil|9|59.59.58.90.70.73|6|s|Brasier/Magicien|Tairenar|テールナー|Braixen
655|655|Goupelin|9d|75.69.72.114.100.104|6|s|Brasier/Magicien|Mahoxy|マフォクシー|Delphox
656|656|Grenousse|a|41.56.40.62.44.71|6|s|Torrent/Protéen|Keromatsu|ケロマツ|Froakie
657|657|Croâporal|a|54.63.52.83.56.97|6|s|Torrent/Protéen|Gekogashira|ゲコガシラ|Frogadier
658|658|Amphinobi|ag|72.95.67.103.71.122|6|s|Torrent/Protéen|Gekkouga|ゲッコウガ|Greninja
659|659|Sapereau|0|38.36.38.32.36.57|6||Ramassage/Bajoues/Coloforce|Horubee|ホルビー|Bunnelby
660|660|Excavarenne|04|85.56.77.50.77.78|6||Ramassage/Bajoues/Coloforce|Horudo|ホルード|Diggersby
661|661|Passerouge|02|45.50.43.40.38.62|6||Cœur de Coq/Ailes Bourrasque|Yayakoma|ヤヤコマ|Fletchling
662|662|Braisillon|92|62.73.55.56.52.84|6||Corps Ardent/Ailes Bourrasque|Hinoyakoma|ヒノヤコマ|Fletchinder
663|663|Flambusard|92|78.81.71.74.69.126|6||Corps Ardent/Ailes Bourrasque|Fiarrow|ファイアロー|Talonflame
664|664|Lépidonille|6|38.35.40.27.25.35|6||Écran Poudre/Œil Composé/Garde-Ami|Kofukimushi|コフキムシ|Scatterbug
665|665|Pérégrain|6|45.22.60.27.30.29|6||Mue/Garde-Ami|Kofuurai|コフーライ|Spewpa
666|666|Prismillon|62|80.52.50.90.50.89|6||Écran Poudre/Œil Composé/Garde-Ami|Viviyon|ビビヨン|Vivillon
667|667|Hélionceau|90|62.50.58.73.54.72|6||Rivalité/Tension/Impudence|Shishiko|シシコ|Litleo
668|668|Némélios|90|86.68.72.109.66.106|6||Rivalité/Tension/Impudence|Kaenjishi|カエンジシ|Pyroar
669|669|Flabébé|h|44.38.39.61.79.42|6||Flora-Voile/Symbiose|Flabebe|フラベベ|Flabébé
670|670|Floette|h|54.45.47.75.98.52|6||Flora-Voile/Symbiose|Floette|フラエッテ|Floette
671|671|Florges|h|78.65.68.112.154.75|6||Flora-Voile/Symbiose|Florges|フラージェス|Florges
672|672|Cabriolaine|b|66.65.48.62.57.52|6||Herbivore/Toison Herbue|Meecle|メェークル|Skiddo
673|673|Chevroum|b|123.100.62.97.81.68|6||Herbivore/Toison Herbue|Gogoat|ゴーゴート|Gogoat
674|674|Pandespiègle|1|67.82.62.46.48.43|6||Poing de Fer/Brise Moule/Querelleur|Yancham|ヤンチャム|Pancham
675|675|Pandarbare|1g|95.124.78.69.71.58|6||Poing de Fer/Brise Moule/Querelleur|Goronda|ゴロンダ|Pangoro
676|676|Couafarel|0|75.80.60.65.90.102|6||Toison Épaisse|Trimmien|トリミアン|Furfrou
677|677|Psystigri|d|62.48.54.63.60.68|6||Regard Vif/Infiltration/Tempo Perso|Nyasper|ニャスパー|Espurr
678|678|Mistigrix|d|74.48.76.83.81.104|6||Regard Vif/Infiltration/Farceur|Nyaonix|ニャオニクス|Meowstic
679|679|Monorpale|87|45.80.100.35.37.28|6||Annule Garde|Hitotsuki|ヒトツキ|Honedge
680|680|Dimoclès|87|59.110.150.45.49.35|6||Annule Garde|Nidangill|ニダンギル|Doublade
681|681|Exagide|87|60.50.140.50.140.60|6||Déclic Tactique|Gillgard|ギルガルド|Aegislash
682|682|Fluvetin|h|78.52.60.63.65.23|6||Cœur Soin/Aroma-Voile|Shushupu|シュシュプ|Spritzee
683|683|Cocotine|h|101.72.72.99.89.29|6||Cœur Soin/Aroma-Voile|Frefuwan|フレフワン|Aromatisse
684|684|Sucroquin|h|62.48.66.59.57.49|6||Gluco-Voile/Délestage|Peroppafu|ペロッパフ|Swirlix
685|685|Cupcanaille|h|82.80.86.85.75.72|6||Gluco-Voile/Délestage|Peroream|ペロリーム|Slurpuff
686|686|Sepiatop|gd|53.54.53.37.46.45|6||Contestation/Ventouse/Infiltration|Maaiika|マーイーカ|Inkay
687|687|Sepiatroce|gd|86.92.88.68.75.73|6||Contestation/Ventouse/Infiltration|Calamanero|カラマネロ|Malamar
688|688|Opermine|5a|42.52.67.39.56.50|6||Griffe Dure/Sniper/Pickpocket|Kametete|カメテテ|Binacle
689|689|Golgopathe|5a|72.105.115.54.86.68|6||Griffe Dure/Sniper/Pickpocket|Gamenodes|ガメノデス|Barbaracle
690|690|Venalgue|3a|50.60.60.60.60.30|6||Point Poison/Toxitouche/Adaptabilité|Kuzumo|クズモー|Skrelp
691|691|Kravarech|3f|65.75.90.97.123.44|6||Point Poison/Toxitouche/Adaptabilité|Dramidoro|ドラミドロ|Dragalge
692|692|Flingouste|a|50.53.62.58.63.44|6||Méga Blaster|Udeppou|ウデッポウ|Clauncher
693|693|Gamblast|a|71.73.88.120.89.59|6||Méga Blaster|Bloster|ブロスター|Clawitzer
694|694|Galvaran|c0|44.38.33.61.43.70|6||Peau Sèche/Voile Sable/Force Soleil|Erikiteru|エリキテル|Helioptile
695|695|Iguolta|c0|62.55.52.109.94.109|6||Peau Sèche/Voile Sable/Force Soleil|Elezard|エレザード|Heliolisk
696|696|Ptyranidur|5f|58.89.77.45.45.48|6||Prognathe/Fermeté|Chigoras|チゴラス|Tyrunt
697|697|Rexillius|5f|82.121.119.69.59.71|6||Prognathe/Tête de Roc|Gachigoras|ガチゴラス|Tyrantrum
698|698|Amagara|5e|77.59.50.67.63.46|6||Peau Gelée/Alerte Neige|Amarus|アマルス|Amaura
699|699|Dragmara|5e|123.77.72.99.92.58|6||Peau Gelée/Alerte Neige|Amaruruga|アマルルガ|Aurorus
700|700|Nymphali|h|95.65.65.110.130.60|6||Joli Sourire/Peau Féérique|Nymphia|ニンフィア|Sylveon
701|701|Brutalibré|12|78.92.75.74.63.118|6||Échauffement/Délestage/Brise Moule|Luchabull|ルチャブル|Hawlucha
702|702|Dedenne|ch|67.58.57.81.67.101|6||Bajoues/Ramassage/Plus|Dedenne|デデンネ|Dedenne
703|703|Strassie|5h|50.50.150.50.150.50|6||Corps Sain/Fermeté|Melecie|メレシー|Carbink
704|704|Mucuscule|f|45.50.35.55.75.40|6||Herbivore/Hydratation/Poisseux|Numera|ヌメラ|Goomy
705|705|Colimucus|f|68.75.53.83.113.60|6||Herbivore/Hydratation/Poisseux|Numeil|ヌメイル|Sliggoo
706|706|Muplodocus|f|90.100.70.110.150.80|6||Herbivore/Hydratation/Poisseux|Numelgon|ヌメルゴン|Goodra
707|707|Trousselin|8h|57.80.91.80.87.75|6||Farceur/Magicien|Cleffy|クレッフィ|Klefki
708|708|Brocélôme|7b|43.70.48.50.60.38|6||Médic Nature/Fouille/Récolte|Bokurei|ボクレー|Phantump
709|709|Desséliande|7b|85.110.76.65.82.56|6||Médic Nature/Fouille/Récolte|Ohrot|オーロット|Trevenant
710|710|Pitrouille|7b|49.66.70.44.55.51|6||Ramassage/Fouille/Insomnia|Bakeccha|バケッチャ|Pumpkaboo
711|711|Banshitrouye|7b|65.90.122.58.75.84|6||Ramassage/Fouille/Insomnia|Pumpjin|パンプジン|Gourgeist
712|712|Grelaçon|e|55.69.85.32.35.28|6||Tempo Perso/Corps Gel/Fermeté|Kachikohru|カチコール|Bergmite
713|713|Séracrawl|e|95.117.184.44.46.28|6||Tempo Perso/Corps Gel/Fermeté|Crebase|クレベース|Avalugg
714|714|Sonistrelle|2f|40.30.35.45.40.55|6||Fouille/Infiltration/Télépathe|Onbat|オンバット|Noibat
715|715|Bruyverne|2f|85.70.80.97.80.123|6||Fouille/Infiltration/Télépathe|Onvern|オンバーン|Noivern
716|716|Xerneas|h|126.131.95.131.98.99|6|l|Aura Féérique|Xerneas|ゼルネアス|Xerneas
717|717|Yveltal|g2|126.131.95.131.98.99|6|l|Aura Ténébreuse|Yveltal|イベルタル|Yveltal
718|718|Zygarde|f4|108.100.121.81.95.95|6|l|Aura Inversée|Zygarde|ジガルデ|Zygarde
719|719|Diancie|5h|50.100.150.100.150.50|6|f|Corps Sain|Diancie|ディアンシー|Diancie
720|720|Hoopa|d7|80.110.60.150.130.70|6|f|Magicien|Hoopa|フーパ|Hoopa
721|721|Volcanion|9a|80.110.120.130.90.70|6|f|Absorbe-Eau|Volcanion|ボルケニオン|Volcanion
722|722|Brindibou|b2|68.55.55.50.50.42|7|s|Engrais/Longue Portée|Mokuroh|モクロー|Rowlet
723|723|Efflèche|b2|78.75.75.70.70.52|7|s|Engrais/Longue Portée|Fukuthrow|フクスロー|Dartrix
724|724|Archéduc|b7|78.107.75.100.100.70|7|s|Engrais/Longue Portée|Junaiper|ジュナイパー|Decidueye
725|725|Flamiaou|9|45.65.40.60.40.70|7|s|Brasier/Intimidation|Nyabby|ニャビー|Litten
726|726|Matoufeu|9|65.85.50.80.50.90|7|s|Brasier/Intimidation|Nyaheat|ニャヒート|Torracat
727|727|Félinferno|9g|95.115.90.80.90.60|7|s|Brasier/Intimidation|Gaogaen|ガオガエン|Incineroar
728|728|Otaquin|a|50.54.54.66.56.40|7|s|Torrent/Hydrata-Son|Ashimari|アシマリ|Popplio
729|729|Otarlette|a|60.69.69.91.81.50|7|s|Torrent/Hydrata-Son|Osyamari|オシャマリ|Brionne
730|730|Oratoria|ah|80.74.74.126.116.60|7|s|Torrent/Hydrata-Son|Ashirene|アシレーヌ|Primarina
731|731|Picassaut|02|35.75.30.30.30.65|7||Regard Vif/Multi-Coups/Ramassage|Tsutsukera|ツツケラ|Pikipek
732|732|Piclairon|02|55.85.50.40.50.75|7||Regard Vif/Multi-Coups/Ramassage|Kerarappa|ケララッパ|Trumbeak
733|733|Bazoucan|02|80.120.75.75.75.60|7||Regard Vif/Multi-Coups/Sans Limite|Dodekabashi|ドデカバシ|Toucannon
734|734|Manglouton|0|48.70.30.30.30.45|7||Filature/Prognathe/Adaptabilité|Youngoose|ヤングース|Yungoos
735|735|Argouste|0|88.110.60.55.60.45|7||Filature/Prognathe/Adaptabilité|Dekagoose|デカグース|Gumshoos
736|736|Larvibule|6|47.62.45.55.45.46|7||Essaim|Agojimushi|アゴジムシ|Grubbin
737|737|Chrysapile|6c|57.82.95.55.75.36|7||Batterie|Dendimushi|デンヂムシ|Charjabug
738|738|Lucanon|6c|77.70.90.145.75.43|7||Lévitation|Kuwagannon|クワガノン|Vikavolt
739|739|Crabagarre|1|47.82.57.42.47.63|7||Hyper Cutter/Poing de Fer/Colérique|Makenkani|マケンカニ|Crabrawler
740|740|Crabominable|1e|97.132.77.62.67.43|7||Hyper Cutter/Poing de Fer/Colérique|Kekenkani|ケケンカニ|Crabominable
741|741|Plumeline|92|75.70.70.98.70.93|7||Danseuse|Odoridori|オドリドリ|Oricorio
742|742|Bombydou|6h|40.45.40.55.40.84|7||Cherche Miel/Écran Poudre/Gluco-Voile|Abuly|アブリー|Cutiefly
743|743|Rubombelle|6h|60.55.60.95.70.124|7||Cherche Miel/Écran Poudre/Gluco-Voile|Aburibbon|アブリボン|Ribombee
744|744|Rocabot|5|45.65.40.30.40.60|7||Regard Vif/Esprit Vital/Impassible|Iwanko|イワンコ|Rockruff
745|745|Lougaroc|5|75.115.65.55.65.112|7||Regard Vif/Baigne Sable/Impassible|Lugarugan|ルガルガン|Lycanroc
746|746|Froussardine|a|45.20.20.25.25.40|7||Banc|Yowashi|ヨワシ|Wishiwashi
747|747|Vorastérie|3a|50.53.62.43.52.45|7||Cruauté/Échauffement/Régé-Force|Hidoide|ヒドイデ|Mareanie
748|748|Prédastérie|3a|50.63.152.53.142.35|7||Cruauté/Échauffement/Régé-Force|Dohidoide|ドヒドイデ|Toxapex
749|749|Tiboudet|4|70.100.70.45.55.45|7||Tempo Perso/Endurance/Attention|Dorobanko|ドロバンコ|Mudbray
750|750|Bourrinos|4|100.125.100.55.85.35|7||Tempo Perso/Endurance/Attention|Banbadoro|バンバドロ|Mudsdale
751|751|Araqua|a6|38.40.52.40.72.27|7||Aquabulle/Absorbe-Eau|Shizukumo|シズクモ|Dewpider
752|752|Tarenbulle|a6|68.70.92.50.132.42|7||Aquabulle/Absorbe-Eau|Onishizukumo|オニシズクモ|Araquanid
753|753|Mimantis|b|40.55.35.50.35.35|7||Feuille Garde/Contestation|Karikiri|カリキリ|Fomantis
754|754|Floramantis|b|70.105.90.80.90.45|7||Feuille Garde/Contestation|Lalantes|ラランテス|Lurantis
755|755|Spododo|bh|40.35.55.65.75.15|7||Lumiattirance/Pose Spore/Cuvette|Nemasyu|ネマシュ|Morelull
756|756|Lampignon|bh|60.45.80.90.100.30|7||Lumiattirance/Pose Spore/Cuvette|Mashade|マシェード|Shiinotic
757|757|Tritox|39|48.44.40.71.40.77|7||Corrosion/Benêt|Yatoumori|ヤトウモリ|Salandit
758|758|Malamandre|39|68.64.60.111.60.117|7||Corrosion/Benêt|Ennewt|エンニュート|Salazzle
759|759|Nounourson|01|70.75.50.45.50.50|7||Boule de Poils/Maladresse/Joli Sourire|Nuikoguma|ヌイコグマ|Stufful
760|760|Chelours|01|120.125.80.55.60.60|7||Boule de Poils/Maladresse/Tension|Kiteruguma|キテルグマ|Bewear
761|761|Croquine|b|42.30.38.30.38.32|7||Feuille Garde/Benêt/Gluco-Voile|Amakaji|アマカジ|Bounsweet
762|762|Candine|b|52.40.48.40.48.62|7||Feuille Garde/Benêt/Gluco-Voile|Amamaiko|アママイコ|Steenee
763|763|Sucreine|b|72.120.98.50.98.72|7||Feuille Garde/Prestance Royale/Gluco-Voile|Amajo|アマージョ|Tsareena
764|764|Guérilande|h|51.52.90.82.110.100|7||Flora-Voile/Prioguérison/Médic Nature|Cuwawa|キュワワー|Comfey
765|765|Gouroutan|0d|90.60.80.90.110.60|7||Attention/Télépathe/Symbiose|Yareyuutan|ヤレユータン|Oranguru
766|766|Quartermac|1|100.120.90.40.60.80|7||Receveur/Acharné|Nagetukesaru|ナゲツケサル|Passimian
767|767|Sovkipou|6a|25.35.40.20.30.80|7||Escampette|Kosokumushi|コソクムシ|Wimpod
768|768|Sarmuraï|6a|75.125.140.60.90.40|7||Repli Tactique|Gusokumusha|グソクムシャ|Golisopod
769|769|Bacabouh|74|55.55.80.70.45.15|7||Sable Humide/Voile Sable|Sunaba|スナバァ|Sandygast
770|770|Trépassable|74|85.75.110.100.75.35|7||Sable Humide/Voile Sable|Sirodethna|シロデスナ|Palossand
771|771|Concombaffe|a|55.60.130.30.130.5|7||Expuls’Organes/Inconscient|Namakobushi|ナマコブシ|Pyukumuku
772|772|Type:0|0|95.95.95.95.95.59|7|l|Armurbaston|Type:Null|タイプ：ヌル|Type: Null
773|773|Silvallié|0|95.95.95.95.95.95|7|l|Système Alpha|Silvady|シルヴァディ|Silvally
774|774|Météno|52|60.60.100.60.100.60|7||Bouclier-Carcan|Meteno|メテノ|Minior
775|775|Dodoala|0|65.115.65.75.95.65|7||Hypersommeil|Nekkoara|ネッコアラ|Komala
776|776|Boumata|9f|60.78.135.91.85.36|7||Coque Armure|Bakugames|バクガメス|Turtonator
777|777|Togedemaru|c8|65.98.63.40.73.96|7||Épine de Fer/Paratonnerre/Fermeté|Togedemaru|トゲデマル|Togedemaru
778|778|Mimiqui|7h|55.90.80.50.105.96|7||Fantômasque|Mimikkyu|ミミッキュ|Mimikyu
779|779|Denticrisse|ad|68.105.70.70.70.92|7||Corps Coloré/Prognathe/Peau Miracle|Hagigishiri|ハギギシリ|Bruxish
780|780|Draïeul|0f|78.60.85.135.91.36|7||Folle Furie/Herbivore/Ciel Gris|Jijilong|ジジーロン|Drampa
781|781|Sinistrail|7b|70.131.100.86.90.40|7||Expert Acier|Dadarin|ダダリン|Dhelmise
782|782|Bébécaille|f|45.55.65.45.45.45|7||Pare-Balles/Anti-Bruit/Envelocape|Jyarako|ジャラコ|Jangmo-o
783|783|Écaïd|f1|55.75.90.65.70.65|7||Pare-Balles/Anti-Bruit/Envelocape|Jyarango|ジャランゴ|Hakamo-o
784|784|Ékaïser|f1|75.110.125.100.105.85|7||Pare-Balles/Anti-Bruit/Envelocape|Jyararanga|ジャラランガ|Kommo-o
785|785|Tokorico|ch|70.115.85.95.75.130|7|l|Créa-Élec/Télépathe|Kapu-Kokeko|カプ・コケコ|Tapu Koko
786|786|Tokopiyon|dh|70.85.75.130.115.95|7|l|Créa-Psy/Télépathe|Kapu-Tetefu|カプ・テテフ|Tapu Lele
787|787|Tokotoro|bh|70.130.115.85.95.75|7|l|Créa-Herbe/Télépathe|Kapu-Bulul|カプ・ブルル|Tapu Bulu
788|788|Tokopisco|ah|70.75.115.95.130.85|7|l|Créa-Brume/Télépathe|Kapu-Rehire|カプ・レヒレ|Tapu Fini
789|789|Cosmog|d|43.29.31.29.31.37|7|l|Inconscient|Cosmog|コスモッグ|Cosmog
790|790|Cosmovum|d|43.29.131.29.131.37|7|l|Fermeté|Cosmovum|コスモウム|Cosmoem
791|791|Solgaleo|d8|137.137.107.113.89.97|7|l|Métallo-Garde|Solgaleo|ソルガレオ|Solgaleo
792|792|Lunala|d7|137.113.89.137.107.97|7|l|Spectro-Bouclier|Lunala|ルナアーラ|Lunala
793|793|Zéroïd|53|109.53.47.127.131.103|7|u|Boost Chimère|Uturoid|ウツロイド|Nihilego
794|794|Mouscoto|61|107.139.139.53.53.79|7|u|Boost Chimère|Massivoon|マッシブーン|Buzzwole
795|795|Cancrelove|61|71.137.37.137.37.151|7|u|Boost Chimère|Pheroache|フェローチェ|Pheromosa
796|796|Câblifère|c|83.89.71.173.71.83|7|u|Boost Chimère|Denjyumoku|デンジュモク|Xurkitree
797|797|Bamboiselle|82|97.101.103.107.101.61|7|u|Boost Chimère|Tekkaguya|テッカグヤ|Celesteela
798|798|Katagami|b8|59.181.131.59.31.109|7|u|Boost Chimère|Kamiturugi|カミツルギ|Kartana
799|799|Engloutyran|gf|223.101.53.97.53.43|7|u|Boost Chimère|Akuziking|アクジキング|Guzzlord
800|800|Necrozma|d|97.107.101.127.89.79|7|l|Prisme-Armure|Necrozma|ネクロズマ|Necrozma
801|801|Magearna|8h|80.95.115.130.115.65|7|f|Animacœur|Magearna|マギアナ|Magearna
802|802|Marshadow|17|90.125.80.90.90.125|7|f|Technicien|Marshadow|マーシャドー|Marshadow
803|803|Vémini|3|67.73.67.73.67.73|7|u|Boost Chimère|Bevenom|ベベノム|Poipole
804|804|Mandrillon|3f|73.73.73.127.73.121|7|u|Boost Chimère|Agoyon|アーゴヨン|Naganadel
805|805|Ama-Ama|58|61.131.211.53.101.13|7|u|Boost Chimère|Tundetunde|ツンデツンデ|Stakataka
806|806|Pierroteknik|97|53.127.53.151.79.107|7|u|Boost Chimère|Zugadoon|ズガドーン|Blacephalon
807|807|Zeraora|c|88.112.75.102.80.143|7|f|Absorbe-Volt|Zeraora|ゼラオラ|Zeraora
808|808|Meltan|8|46.65.65.55.35.34|7|f|Magnépiège|Meltan|メルタン|Meltan
809|809|Melmetal|8|135.143.143.80.65.34|7|f|Poing de Fer|Melmetal|メルメタル|Melmetal
810|810|Ouistempo|b|50.65.50.40.40.65|8|s|Engrais/Créa-Herbe|Sarunori|サルノリ|Grookey
811|811|Badabouin|b|70.85.70.55.60.80|8|s|Engrais/Créa-Herbe|Bachinkey|バチンキー|Thwackey
812|812|Gorythmic|b|100.125.90.60.70.85|8|s|Engrais/Créa-Herbe|Gorirander|ゴリランダー|Rillaboom
813|813|Flambino|9|50.71.40.40.40.69|8|s|Brasier/Libéro|Hibanny|ヒバニー|Scorbunny
814|814|Lapyro|9|65.86.60.55.60.94|8|s|Brasier/Libéro|Rabbifuto|ラビフット|Raboot
815|815|Pyrobut|9|80.116.75.65.75.119|8|s|Brasier/Libéro|Aceburn|エースバーン|Cinderace
816|816|Larméléon|a|50.40.40.70.40.70|8|s|Torrent/Sniper|Messon|メッソン|Sobble
817|817|Arrozard|a|65.60.55.95.55.90|8|s|Torrent/Sniper|Jimereon|ジメレオン|Drizzile
818|818|Lézargus|a|70.85.65.125.65.120|8|s|Torrent/Sniper|Intereon|インテレオン|Inteleon
819|819|Rongourmand|0|70.55.55.35.35.25|8||Bajoues/Gloutonnerie|Hoshigarisu|ホシガリス|Skwovet
820|820|Rongrigou|0|120.95.95.55.75.20|8||Bajoues/Gloutonnerie|Yokubarisu|ヨクバリス|Greedent
821|821|Minisange|2|38.47.35.33.35.57|8||Regard Vif/Tension/Cœur de Coq|Kokogara|ココガラ|Rookidee
822|822|Bleuseille|2|68.67.55.43.55.77|8||Regard Vif/Tension/Cœur de Coq|Aogarasu|アオガラス|Corvisquire
823|823|Corvaillus|28|98.87.105.53.85.67|8||Pression/Tension/Armure Miroir|Armorga|アーマーガア|Corviknight
824|824|Larvadar|6|25.20.20.25.45.45|8||Essaim/Œil Composé/Télépathe|Sacchimushi|サッチムシ|Blipbug
825|825|Coléodôme|6d|50.35.80.50.90.30|8||Essaim/Œil Composé/Télépathe|Redomushi|レドームシ|Dottler
826|826|Astronelle|6d|60.45.110.80.120.90|8||Essaim/Fouille/Télépathe|Eolb|イオルブ|Orbeetle
827|827|Goupilou|g|40.28.28.47.52.50|8||Fuite/Délestage/Filature|Kusune|クスネ|Nickit
828|828|Roublenard|g|70.58.58.87.92.90|8||Fuite/Délestage/Filature|Foxly|フォクスライ|Thievul
829|829|Tournicoton|b|40.40.60.40.60.10|8||Effilochage/Régé-Force/Pose Spore|Himenka|ヒメンカ|Gossifleur
830|830|Blancoton|b|60.50.90.80.120.60|8||Effilochage/Régé-Force/Pose Spore|Watashiraga|ワタシラガ|Eldegoss
831|831|Moumouton|0|42.40.55.40.45.48|8||Boule de Poils/Fuite/Pare-Balles|Wooluu|ウールー|Wooloo
832|832|Moumouflon|0|72.80.100.60.90.88|8||Boule de Poils/Impassible/Pare-Balles|Baiwooluu|バイウールー|Dubwool
833|833|Khélocrok|a|50.64.50.38.38.44|8||Prognathe/Coque Armure/Glissade|Kamukame|カムカメ|Chewtle
834|834|Torgamord|a5|90.115.90.48.68.74|8||Prognathe/Coque Armure/Glissade|Kajirigame|カジリガメ|Drednaw
835|835|Voltoutou|c|59.45.50.40.50.26|8||Ramasse Ball/Phobique|Wanpachi|ワンパチ|Yamper
836|836|Fulgudog|c|69.90.60.90.60.121|8||Prognathe/Battant|Pulsewan|パルスワン|Boltund
837|837|Charbi|5|30.40.50.40.50.30|8||Turbine/Ignifugé/Torche|Tandon|タンドン|Rolycoly
838|838|Wagomine|59|80.60.90.60.70.50|8||Turbine/Corps Ardent/Torche|Toroggon|トロッゴン|Carkol
839|839|Monthracite|59|110.80.120.80.90.30|8||Turbine/Corps Ardent/Torche|Sekitanzan|セキタンザン|Coalossal
840|840|Verpom|bf|40.40.80.40.40.20|8||Mûrissement/Gloutonnerie/Pare-Balles|Kajicchu|カジッチュ|Applin
841|841|Pomdrapi|bf|70.110.80.95.60.70|8||Mûrissement/Gloutonnerie/Agitation|Appryu|アップリュー|Flapple
842|842|Dratatin|bf|110.85.80.100.80.30|8||Mûrissement/Gloutonnerie/Isograisse|Tarupple|タルップル|Appletun
843|843|Dunaja|4|52.57.75.35.50.46|8||Expul’Sable/Mue/Voile Sable|Sunahebi|スナヘビ|Silicobra
844|844|Dunaconda|4|72.107.125.65.70.71|8||Expul’Sable/Mue/Voile Sable|Sadaija|サダイジャ|Sandaconda
845|845|Nigosier|2a|70.85.55.85.95.85|8||Dégobage|Uu|ウッウ|Cramorant
846|846|Embrochet|a|41.63.40.40.30.66|8||Glissade/Propulseur|Sasikamasu|サシカマス|Arrokuda
847|847|Hastacuda|a|61.123.60.60.50.136|8||Glissade/Propulseur|Kamasujaw|カマスジョー|Barraskewda
848|848|Toxizap|c3|40.38.35.54.35.40|8||Phobique/Statik/Maladresse|Eleson|エレズン|Toxel
849|849|Salarsen|c3|75.98.70.114.70.75|8||Punk Rock/Plus/Technicien|Strinder|ストリンダー|Toxtricity
850|850|Grillepattes|96|50.65.45.50.50.45|8||Torche/Écran Fumée/Corps Ardent|Yakude|ヤクデ|Sizzlipede
851|851|Scolocendre|96|100.115.65.90.90.65|8||Torche/Écran Fumée/Corps Ardent|Maruyakude|マルヤクデ|Centiskorch
852|852|Poulpaf|1|50.68.60.50.50.32|8||Échauffement/Technicien|Tatakko|タタッコ|Clobbopus
853|853|Krakos|1|80.118.90.70.80.42|8||Échauffement/Technicien|Otosupus|オトスパス|Grapploct
854|854|Théffroi|7|40.45.45.74.54.50|8||Armurouillée/Corps Maudit|Yabacha|ヤバチャ|Sinistea
855|855|Polthégeist|7|60.65.65.134.114.70|8||Armurouillée/Corps Maudit|Potdeath|ポットデス|Polteageist
856|856|Bibichut|d|42.30.45.56.53.39|8||Cœur Soin/Anticipation/Miroir Magik|Mibrim|ミブリム|Hatenna
857|857|Chapotus|d|57.40.65.86.73.49|8||Cœur Soin/Anticipation/Miroir Magik|Tebrim|テブリム|Hattrem
858|858|Sorcilence|dh|57.90.95.136.103.29|8||Cœur Soin/Anticipation/Miroir Magik|Brimuon|ブリムオン|Hatterene
859|859|Grimalin|gh|45.45.30.55.40.50|8||Farceur/Fouille/Pickpocket|Beroba|ベロバー|Impidimp
860|860|Fourbelin|gh|65.60.45.75.55.70|8||Farceur/Fouille/Pickpocket|Gimoh|ギモー|Morgrem
861|861|Angoliath|gh|95.120.65.95.75.60|8||Farceur/Fouille/Pickpocket|Ohlonge|オーロンゲ|Grimmsnarl
862|862|Ixon|g0|93.90.101.60.81.95|8||Téméraire/Cran/Acharné|Tachifusaguma|タチフサグマ|Obstagoon
863|863|Berserkatt|8|70.110.100.50.60.50|8||Armurbaston/Griffe Dure/Boost Acier|Nyaiking|ニャイキング|Perrserker
864|864|Corayôme|7|60.95.50.145.130.30|8||Armurouillée/Corps Condamné|Sunigoon|サニゴーン|Cursola
865|865|Palarticho|1|62.135.95.68.82.65|8||Impassible/Querelleur|Negigaknight|ネギガナイト|Sirfetch’d
866|866|M. Glaquette|ed|80.85.75.110.100.70|8||Pieds Confus/Brise-Barrière/Corps Gel|Barrikohru|バリコオル|Mr. Rime
867|867|Tutétékri|47|58.95.145.50.105.30|8||Âme Vagabonde|Deathbarn|デスバーン|Runerigus
868|868|Crèmy|h|45.40.40.50.61.34|8||Gluco-Voile/Aroma-Voile|Mahomil|マホミル|Milcery
869|869|Charmilly|h|65.60.75.110.121.64|8||Gluco-Voile/Aroma-Voile|Mawhip|マホイップ|Alcremie
870|870|Hexadron|1|65.100.100.70.60.75|8||Armurbaston/Acharné|Tairetsu|タイレーツ|Falinks
871|871|Wattapik|c|48.101.95.91.85.15|8||Paratonnerre/Créa-Élec|Bachinuni|バチンウニ|Pincurchin
872|872|Frissonille|e6|30.25.35.45.30.20|8||Écran Poudre/Écailles Glacées|Yukihami|ユキハミ|Snom
873|873|Beldeneige|e6|70.65.60.125.90.65|8||Écran Poudre/Écailles Glacées|Mothnow|モスノウ|Frosmoth
874|874|Dolman|5|100.125.135.20.20.70|8||Cercle d’Énergie|Ishihengin|イシヘンジン|Stonjourner
875|875|Bekaglaçon|e|75.80.110.65.90.50|8||Tête de Gel|Korippo|コオリッポ|Eiscue
876|876|Wimessir|d0|60.65.55.105.95.95|8||Attention/Synchro/Créa-Psy|Yessan|イエッサン|Indeedee
877|877|Morpeko|cg|58.95.58.70.58.97|8||Déclic Fringale|Morpeko|モルペコ|Morpeko
878|878|Charibari|8|72.80.49.40.49.40|8||Sans Limite/Heavy Metal|Zoudou|ゾウドウ|Cufant
879|879|Pachyradjah|8|122.130.69.80.69.30|8||Sans Limite/Heavy Metal|Daioudou|ダイオウドウ|Copperajah
880|880|Galvagon|cf|90.100.90.80.70.75|8||Absorbe-Volt/Agitation/Baigne Sable|Patchiragon|パッチラゴン|Dracozolt
881|881|Galvagla|ce|90.100.90.90.80.55|8||Absorbe-Volt/Statik/Chasse-Neige|Patchilldon|パッチルドン|Arctozolt
882|882|Hydragon|af|90.90.100.70.80.75|8||Absorbe-Eau/Prognathe/Baigne Sable|Uonoragon|ウオノラゴン|Dracovish
883|883|Hydragla|ae|90.90.100.80.90.55|8||Absorbe-Eau/Corps Gel/Chasse-Neige|Uochilldon|ウオチルドン|Arctovish
884|884|Duralugon|8f|70.95.115.120.50.85|8||Light Metal/Heavy Metal/Nerfs d’Acier|Duraludon|ジュラルドン|Duraludon
885|885|Fantyrm|f7|28.60.30.40.30.82|8||Corps Sain/Infiltration/Corps Maudit|Dorameshiya|ドラメシヤ|Dreepy
886|886|Dispareptil|f7|68.80.50.60.50.102|8||Corps Sain/Infiltration/Corps Maudit|Doronch|ドロンチ|Drakloak
887|887|Lanssorien|f7|88.120.75.100.75.142|8||Corps Sain/Infiltration/Corps Maudit|Dorapult|ドラパルト|Dragapult
888|888|Zacian|h|92.120.115.80.115.138|8|l|Lame Indomptable|Zacian|ザシアン|Zacian
889|889|Zamazenta|1|92.120.115.80.115.138|8|l|Égide Inflexible|Zamazenta|ザマゼンタ|Zamazenta
890|890|Éthernatos|3f|140.85.95.145.95.130|8|l|Pression|Mugendina|ムゲンダイナ|Eternatus
891|891|Wushours|1|60.90.60.53.50.72|8|l|Attention|Dakuma|ダクマ|Kubfu
892|892|Shifours|1g|100.130.100.63.60.97|8|l|Poing Invisible|Wulaosu|ウーラオス|Urshifu
893|893|Zarude|gb|105.120.105.70.95.105|8|f|Feuille Garde|Zarude|ザルード|Zarude
894|894|Regieleki|c|80.100.50.100.50.200|8|l|Transistor|Regieleki|レジエレキ|Regieleki
895|895|Regidrago|f|200.100.50.100.50.80|8|l|Dent de Dragon|Regidorago|レジドラゴ|Regidrago
896|896|Blizzeval|e|100.145.130.65.110.30|8|l|Blanche Ruade|Blizzapos|ブリザポス|Glastrier
897|897|Spectreval|7|100.65.60.145.80.130|8|l|Sombre Ruade|Wraithpos|レイスポス|Spectrier
898|898|Sylveroy|db|100.80.80.80.80.80|8|l|Tension|Budrex|バドレックス|Calyrex
899|899|Cerbyllin|0d|103.105.72.105.75.65|8||Intimidation/Fouille/Herbivore|Ayashishi|アヤシシ|Wyrdeer
900|900|Hachécateur|65|70.135.95.45.70.85|8||Essaim/Sans Limite/Incisif|Basagiri|バサギリ|Kleavor
901|901|Ursaking|40|130.140.105.45.80.50|8||Cran/Pare-Balles/Tension|Gachiguma|ガチグマ|Ursaluna
902|902|Paragruel|a7|120.112.65.80.75.78|8||Glissade/Adaptabilité/Brise Moule|Idaitou|イダイトウ|Basculegion
903|903|Farfurex|13|80.130.60.40.80.120|8||Pression/Délestage/Toxitouche|Ohnyula|オオニューラ|Sneasler
904|904|Qwilpik|g3|85.115.95.65.65.85|8||Point Poison/Glissade/Intimidation|Haryman|ハリーマン|Overqwil
905|905|Amovénus|h2|74.115.70.135.80.106|8|l|Joli Sourire/Contestation|Lovetolos|ラブトロス|Enamorus
906|906|Poussacha|b|40.61.54.45.45.65|9|s|Engrais/Protéen|Nyahoja|ニャオハ|Sprigatito
907|907|Matourgeon|b|61.80.63.60.63.83|9|s|Engrais/Protéen|Nyarote|ニャローテ|Floragato
908|908|Miascarade|bg|76.110.70.81.70.123|9|s|Engrais/Protéen|Masquernya|マスカーニャ|Meowscarada
909|909|Chochodile|9|67.45.59.63.40.36|9|s|Brasier/Inconscient|Hogator|ホゲータ|Fuecoco
910|910|Crocogril|9|81.55.78.90.58.49|9|s|Brasier/Inconscient|Achigator|アチゲータ|Crocalor
911|911|Flâmigator|97|104.75.100.110.75.66|9|s|Brasier/Inconscient|Laudbon|ラウドボーン|Skeledirge
912|912|Coiffeton|a|55.65.45.50.45.50|9|s|Torrent/Impudence|Kuwassu|クワッス|Quaxly
913|913|Canarbello|a|70.85.65.65.60.65|9|s|Torrent/Impudence|Welkamo|ウェルカモ|Quaxwell
914|914|Palmaval|a1|85.120.80.85.75.85|9|s|Torrent/Impudence|Wanival|ウェーニバル|Quaquaval
915|915|Gourmelet|0|54.45.40.35.45.35|9||Aroma-Voile/Gloutonnerie/Isograisse|Gourton|グルトン|Lechonk
916|916|Fragroin|0|110.100.75.59.80.65|9||Odeur Tenace/Gloutonnerie/Isograisse|Perfuton|パフュートン|Oinkologne
917|917|Tissenboule|6|35.41.45.29.40.20|9||Insomnia/Filature|Tamantula|タマンチュラ|Tarountula
918|918|Filentrappe|6|60.79.92.52.86.35|9||Insomnia/Filature|Wanaider|ワナイダー|Spidops
919|919|Lilliterelle|6|33.46.40.21.25.45|9||Essaim/Lentiteintée|Mamebatta|マメバッタ|Nymble
920|920|Gambex|6g|71.102.78.52.55.92|9||Essaim/Lentiteintée|Exleg|エクスレッグ|Lokix
921|921|Pohm|c|45.50.20.40.25.60|9||Statik/Médic Nature/Poing de Fer|Pamo|パモ|Pawmi
922|922|Pohmotte|c1|60.75.40.50.40.85|9||Absorbe-Volt/Médic Nature/Poing de Fer|Pamot|パモット|Pawmo
923|923|Pohmarmotte|c1|70.115.70.70.60.105|9||Absorbe-Volt/Médic Nature/Poing de Fer|Parmot|パーモット|Pawmot
924|924|Compagnol|0|50.50.45.40.45.75|9||Fuite/Ramassage/Tempo Perso|Wakkanezumi|ワッカネズミ|Tandemaus
925|925|Famignol|0|74.75.70.65.75.111|9||Garde-Ami/Bajoues/Technicien|Ikkanezumi|イッカネズミ|Maushold
926|926|Pâtachiot|h|37.55.70.30.55.65|9||Tempo Perso/Maladresse|Pupimocchi|パピモッチ|Fidough
927|927|Briochien|h|57.80.115.50.80.95|9||Bien Cuit/Aroma-Voile|Bowtzel|バウッツェル|Dachsbun
928|928|Olivini|b0|41.35.45.58.51.30|9||Matinal/Récolte|Minive|ミニーブ|Smoliv
929|929|Olivado|b0|52.53.60.78.78.33|9||Matinal/Récolte|Olinyo|オリーニョ|Dolliv
930|930|Arboliva|b0|78.69.90.125.109.39|9||Semencier/Récolte|Oliva|オリーヴァ|Arboliva
931|931|Tapatoès|02|82.96.51.45.51.92|9||Intimidation/Agitation/Cran|Ikirinko|イキリンコ|Squawkabilly
932|932|Selutin|5|55.55.75.35.35.25|9||Sel Purificateur/Fermeté/Corps Sain|Kojio|コジオ|Nacli
933|933|Amassel|5|60.60.100.35.65.35|9||Sel Purificateur/Fermeté/Corps Sain|Jiodumu|ジオヅム|Naclstack
934|934|Gigansel|5|100.100.130.45.90.35|9||Sel Purificateur/Fermeté/Corps Sain|Kyojiohn|キョジオーン|Garganacl
935|935|Charbambin|9|40.50.40.50.40.35|9||Torche/Corps Ardent|Carbou|カルボウ|Charcadet
936|936|Carmadura|9d|85.60.100.125.80.75|9||Torche/Armurouillée|Gurenarma|グレンアルマ|Armarouge
937|937|Malvalame|97|75.125.80.60.100.85|9||Torche/Armurouillée|Soublades|ソウブレイズ|Ceruledge
938|938|Têtampoule|c|61.31.41.59.35.45|9||Tempo Perso/Statik/Moiteur|Zupika|ズピカ|Tadbulb
939|939|Ampibidou|c|109.64.91.103.83.45|9||Grecharge/Statik/Moiteur|Harabarie|ハラバリー|Bellibolt
940|940|Zapétrel|c2|40.40.35.55.40.70|9||Turbine Éolienne/Absorbe-Volt/Battant|Kaiden|カイデン|Wattrel
941|941|Fulgulairo|c2|70.70.60.105.60.125|9||Turbine Éolienne/Absorbe-Volt/Battant|Taikaiden|タイカイデン|Kilowattrel
942|942|Grondogue|g|60.78.60.40.51.51|9||Intimidation/Fuite/Filature|Orachifu|オラチフ|Maschiff
943|943|Dogrino|g|80.120.90.60.70.85|9||Intimidation/Chien de Garde/Filature|Mafitiff|マフィティフ|Mabosstiff
944|944|Gribouraigne|30|40.65.35.40.35.75|9||Délestage/Pickpocket/Farceur|Shirushrew|シルシュルー|Shroodle
945|945|Tag-Tag|30|63.95.65.80.72.110|9||Délestage/Toxitouche/Farceur|Taggingru|タギングル|Grafaiai
946|946|Virovent|b7|40.65.30.45.35.60|9||Aéroporté/Infiltration|Anokusa|アノクサ|Bramblin
947|947|Virevorreur|b7|55.115.70.80.70.90|9||Aéroporté/Infiltration|Anohoragusa|アノホラグサ|Brambleghast
948|948|Terracool|4b|40.40.35.50.100.70|9||Force Fongique|Nonokurage|ノノクラゲ|Toedscool
949|949|Terracruel|4b|80.70.65.80.120.100|9||Force Fongique|Rikukurage|リククラゲ|Toedscruel
950|950|Craparoi|5|70.100.115.35.55.75|9||Courroupace/Coque Armure/Régé-Force|Gakegani|ガケガニ|Klawf
951|951|Pimito|b|50.62.40.62.40.50|9||Chlorophylle/Insomnia/Maladresse|Capsaiji|カプサイジ|Capsakid
952|952|Scovilain|b9|65.108.65.108.65.75|9||Chlorophylle/Insomnia/Lunatique|Scovillain|スコヴィラン|Scovillain
953|953|Léboulérou|6|41.50.60.31.58.30|9||Œil Composé/Mue|Shigaroko|シガロコ|Rellor
954|954|Bérasca|6d|75.50.85.115.100.45|9||Synchro/Télépathe|Beracas|ベラカス|Rabsca
955|955|Flotillon|d|30.35.30.55.30.75|9||Anticipation/Fouille/Turbo|Hirahina|ヒラヒナ|Flittle
956|956|Cléopsytra|d|95.60.60.101.60.105|9||Opportuniste/Fouille/Turbo|Cuespatra|クエスパトラ|Espathra
957|957|Forgerette|h8|50.45.45.35.64.58|9||Brise Moule/Tempo Perso/Pickpocket|Kanuchan|カヌチャン|Tinkatink
958|958|Forgella|h8|65.55.55.45.82.78|9||Brise Moule/Tempo Perso/Pickpocket|Nakanuchan|ナカヌチャン|Tinkatuff
959|959|Forgelina|h8|85.75.77.70.105.94|9||Brise Moule/Tempo Perso/Pickpocket|Dekanuchan|デカヌチャン|Tinkaton
960|960|Taupikeau|a|10.55.25.35.25.95|9||Poisseux/Phobique/Voile Sable|Umidigda|ウミディグダ|Wiglett
961|961|Triopikeau|a|35.100.50.50.70.120|9||Poisseux/Phobique/Voile Sable|Umitrio|ウミトリオ|Wugtrio
962|962|Lestombaile|2g|70.103.85.60.85.82|9||Cœur de Coq/Regard Vif/Porte-Roche|Otoshidori|オトシドリ|Bombirdier
963|963|Dofin|a|70.45.40.45.40.75|9||Ignifu-Voile|Namiiruka|ナミイルカ|Finizen
964|964|Superdofin|a|100.70.72.53.62.100|9||Supermutation|Irukaman|イルカマン|Palafin
965|965|Vrombi|83|45.70.63.30.45.47|9||Envelocape/Début Calme|Buroron|ブロロン|Varoom
966|966|Vrombotor|83|80.119.90.54.67.90|9||Envelocape/Filtre|Burororoom|ブロロローム|Revavroom
967|967|Motorizard|f0|70.95.65.85.65.121|9||Mue/Régé-Force|Mototokage|モトトカゲ|Cyclizar
968|968|Ferdeter|8|70.85.145.60.55.65|9||Absorbe-Terre/Voile Sable|Mimizuzu|ミミズズ|Orthworm
969|969|Germéclat|53|48.35.42.105.60.60|9||Dépôt Toxique/Corrosion|Kirame|キラーメ|Glimmet
970|970|Floréclat|53|83.55.90.130.81.86|9||Dépôt Toxique/Corrosion|Kiraflor|キラフロル|Glimmora
971|971|Toutombe|7|50.61.60.30.55.34|9||Ramassage/Boule de Poils|Bochi|ボチ|Greavard
972|972|Tomberro|7|72.101.100.50.97.68|9||Baigne Sable/Boule de Poils|Hakadog|ハカドッグ|Houndstone
973|973|Flamenroule|21|82.115.74.75.64.90|9||Querelleur/Pieds Confus/Collab|Karamingo|カラミンゴ|Flamigo
974|974|Piétacé|e|108.68.45.30.40.43|9||Isograisse/Rideau Neige/Sans Limite|Arukujira|アルクジラ|Cetoddle
975|975|Balbalèze|e|170.113.65.45.55.73|9||Isograisse/Chasse-Neige/Sans Limite|Hulkujira|ハルクジラ|Cetitan
976|976|Délestin|ad|90.102.73.78.65.70|9||Brise Moule/Incisif|Migalusa|ミガルーサ|Veluza
977|977|Oyacata|a|150.100.115.65.65.35|9||Inconscient/Benêt/Ignifu-Voile|Heyrusher|ヘイラッシャ|Dondozo
978|978|Nigirigon|fa|68.50.60.120.95.82|9||Commandant/Lavabo|Syaritatsu|シャリタツ|Tatsugiri
979|979|Courrousinge|17|110.115.80.50.90.90|9||Esprit Vital/Attention/Acharné|Konoyozaru|コノヨザル|Annihilape
980|980|Terraiste|34|130.75.60.45.100.20|9||Point Poison/Absorbe-Eau/Inconscient|Dooh|ドオー|Clodsire
981|981|Farigiraf|0d|120.90.70.110.70.60|9||Ruminant/Armure Caudale/Herbivore|Rikikirin|リキキリン|Farigiraf
982|982|Deusolourdo|0|125.100.80.85.75.55|9||Sérénité/Fuite/Phobique|Nokokocchi|ノココッチ|Dudunsparce
983|983|Scalpereur|g8|100.135.120.60.85.50|9||Acharné/Général Suprême/Pression|Dodogezan|ドドゲザン|Kingambit
984|984|Fort-Ivoire|41|115.131.131.53.53.87|9|p|Paléosynthèse|Idainakiba|イダイナキバ|Great Tusk
985|985|Hurle-Queue|hd|115.65.99.65.115.111|9|p|Paléosynthèse|Sakebushippo|サケブシッポ|Scream Tail
986|986|Fongus-Furie|bg|111.127.99.79.99.55|9|p|Paléosynthèse|Araburutake|アラブルタケ|Brute Bonnet
987|987|Flotte-Mèche|7h|55.55.55.135.135.135|9|p|Paléosynthèse|Habatakukami|ハバタクカミ|Flutter Mane
988|988|Rampe-Ailes|61|85.135.79.85.105.81|9|p|Paléosynthèse|Chiwohauhane|チヲハウハネ|Slither Wing
989|989|Pelage-Sablé|c4|85.81.97.121.85.101|9|p|Paléosynthèse|Sunanokegawa|スナノケガワ|Sandy Shocks
990|990|Roue-de-Fer|48|90.112.120.72.70.106|9|p|Charge Quantique|Tetsunowadachi|テツノワダチ|Iron Treads
991|991|Hotte-de-Fer|ea|56.80.114.124.60.136|9|p|Charge Quantique|Tetsunotsutsumi|テツノツツミ|Iron Bundle
992|992|Paume-de-Fer|1c|154.140.108.50.68.50|9|p|Charge Quantique|Tetsunokaina|テツノカイナ|Iron Hands
993|993|Têtes-de-Fer|g2|94.80.86.122.80.108|9|p|Charge Quantique|Tetsunokoube|テツノコウベ|Iron Jugulis
994|994|Mite-de-Fer|93|80.70.60.140.110.110|9|p|Charge Quantique|Tetsunodokuga|テツノドクガ|Iron Moth
995|995|Épine-de-Fer|5c|100.134.110.70.84.72|9|p|Charge Quantique|Tetsunoibara|テツノイバラ|Iron Thorns
996|996|Frigodo|fe|65.75.45.35.45.55|9||Thermodynamique/Corps Gel|Sebie|セビエ|Frigibax
997|997|Cryodo|fe|90.95.66.45.65.62|9||Thermodynamique/Corps Gel|Segohru|セゴール|Arctibax
998|998|Glaivodo|fe|115.145.92.75.86.87|9||Thermodynamique/Corps Gel|Seglaive|セグレイブ|Baxcalibur
999|999|Mordudor|7|45.30.70.75.70.10|9||Phobique|Collecurei|コレクレー|Gimmighoul
1000|1000|Gromago|87|87.60.95.133.91.84|9||Corps en Or|Surfugo|サーフゴー|Gholdengo
1001|1001|Chongjian|gb|85.85.100.95.135.70|9|l|Bois du Fléau|Chionjen|チオンジェン|Wo-Chien
1002|1002|Baojian|ge|80.120.80.90.65.135|9|l|Épée du Fléau|Paojian|パオジアン|Chien-Pao
1003|1003|Dinglu|g4|155.110.125.55.80.45|9|l|Urne du Fléau|Dinlu|ディンルー|Ting-Lu
1004|1004|Yuyu|g9|55.80.80.135.120.100|9|l|Perles du Fléau|Yiyui|イーユイ|Chi-Yu
1005|1005|Rugit-Lune|fg|105.139.71.55.101.119|9|p|Paléosynthèse|Todorokutsuki|トドロクツキ|Roaring Moon
1006|1006|Garde-de-Fer|h1|74.130.90.120.60.116|9|p|Charge Quantique|Tetsunobujin|テツノブジン|Iron Valiant
1007|1007|Koraidon|1f|100.135.115.85.100.135|9|lp|Pouls Orichalque|Koraidon|コライドン|Koraidon
1008|1008|Miraidon|cf|100.85.100.135.115.135|9|lp|Moteur à Hadrons|Miraidon|ミライドン|Miraidon
1009|1009|Serpente-Eau|af|99.83.91.125.83.109|9|p|Paléosynthèse|Uneruminamo|ウネルミナモ|Walking Wake
1010|1010|Vert-de-Fer|bd|90.130.88.70.108.104|9|p|Charge Quantique|Tetsunoisaha|テツノイサハ|Iron Leaves
1011|1011|Pomdramour|bf|80.80.110.95.80.40|9||Nectar Mielleux/Gloutonnerie/Glu|Kamicchu|カミッチュ|Dipplin
1012|1012|Poltchageist|b7|40.45.45.74.54.50|9||Aux Petits Soins/Ignifugé|Chadeath|チャデス|Poltchageist
1013|1013|Théffroyable|b7|71.60.106.121.80.70|9||Aux Petits Soins/Ignifugé|Yabasocha|ヤバソチャ|Sinistcha
1014|1014|Félicanis|31|88.128.115.58.86.80|9|l|Chaîne Toxique/Chien de Garde|Iineinu|イイネイヌ|Okidogi
1015|1015|Fortusimia|3d|88.75.66.130.90.106|9|l|Chaîne Toxique/Fouille|Mashimashira|マシマシラ|Munkidori
1016|1016|Favianos|3h|88.91.82.70.125.99|9|l|Chaîne Toxique/Technicien|Kichikigisu|キチキギス|Fezandipiti
1017|1017|Ogerpon|b|80.120.84.60.96.110|9|l|Acharné|Ogerpon|オーガポン|Ogerpon
1018|1018|Pondralugon|8f|90.105.130.125.65.85|9||Endurance/Fermeté/Nerfs d’Acier|Briduras|ブリジュラス|Archaludon
1019|1019|Pomdorochi|bf|106.80.110.120.80.44|9||Nectar Mielleux/Régé-Force/Glu|Kamitsuorochi|カミツオロチ|Hydrapple
1020|1020|Feu-Perçant|9f|105.115.121.65.93.91|9|p|Paléosynthèse|Ugatsuhomura|ウガツホムラ|Gouging Fire
1021|1021|Ire-Foudre|cf|125.73.91.137.89.75|9|p|Paléosynthèse|Takeruraiko|タケルライコ|Raging Bolt
1022|1022|Roc-de-Fer|5d|90.120.80.68.108.124|9|p|Charge Quantique|Tetsunoiwao|テツノイワオ|Iron Boulder
1023|1023|Chef-de-Fer|8d|90.72.100.122.108.98|9|p|Charge Quantique|Tetsunokashira|テツノカシラ|Iron Crown
1024|1024|Terapagos|0|90.65.85.65.85.60|9|l|Téramorphose|Terapagos|テラパゴス|Terapagos
1025|1025|Pêchaminus|37|88.88.160.88.88.88|9|f|Emprise Toxique|Momowarou|モモワロウ|Pecharunt
10001|386|Deoxys Attaque|d|50.180.20.180.20.150|3|fo|Pression|Deoxys|デオキシス|Deoxys
10002|386|Deoxys Défense|d|50.70.160.70.160.90|3|fo|Pression|Deoxys|デオキシス|Deoxys
10003|386|Deoxys Vitesse|d|50.95.90.95.90.180|3|fo|Pression|Deoxys|デオキシス|Deoxys
10004|413|Cheniselle Sable|64|60.79.105.59.85.36|4|o|Anticipation/Envelocape|Minomadam|ミノマダム|Wormadam
10005|413|Cheniselle Déchet|68|60.69.95.69.95.36|4|o|Anticipation/Envelocape|Minomadam|ミノマダム|Wormadam
10006|492|Shaymin Céleste|b2|100.103.75.120.75.127|4|fo|Sérénité|Shaymin|シェイミ|Shaymin
10007|487|Giratina Originel|7f|150.120.100.120.100.90|4|lo|Lévitation|Giratina|ギラティナ|Giratina
10008|479|Motisma Chaleur|c9|50.65.107.105.107.86|4|o|Lévitation|Rotom|ロトム|Rotom
10009|479|Motisma Lavage|ca|50.65.107.105.107.86|4|o|Lévitation|Rotom|ロトム|Rotom
10010|479|Motisma Froid|ce|50.65.107.105.107.86|4|o|Lévitation|Rotom|ロトム|Rotom
10011|479|Motisma Hélice|c2|50.65.107.105.107.86|4|o|Lévitation|Rotom|ロトム|Rotom
10012|479|Motisma Tonte|cb|50.65.107.105.107.86|4|o|Lévitation|Rotom|ロトム|Rotom
10019|641|Boréas Totémique|2|79.100.80.110.90.121|5|lo|Régé-Force|Tornelos|トルネロス|Tornadus
10020|642|Fulguris Totémique|c2|79.105.70.145.80.101|5|lo|Absorbe-Volt|Voltolos|ボルトロス|Thundurus
10021|645|Démétéros Totémique|42|89.145.90.105.80.91|5|lo|Intimidation|Landlos|ランドロス|Landorus
10022|646|Kyurem Noir|fe|125.170.100.120.90.95|5|lo|Téra-Voltage|Kyurem|キュレム|Kyurem
10023|646|Kyurem Blanc|fe|125.120.90.170.100.95|5|lo|Turbo Brasier|Kyurem|キュレム|Kyurem
10025|678|Mistigrix Femelle|d|74.48.76.83.81.104|6|o|Regard Vif/Infiltration/Battant|Nyaonix|ニャオニクス|Meowstic
10033|3|Méga-Florizarre|b3|80.100.123.122.120.80|1|sm|Isograisse|Fushigibana|フシギバナ|Venusaur
10034|6|Méga-Dracaufeu X|9f|78.130.111.130.85.100|1|sm|Griffe Dure|Lizardon|リザードン|Charizard
10035|6|Méga-Dracaufeu Y|92|78.104.78.159.115.100|1|sm|Sécheresse|Lizardon|リザードン|Charizard
10036|9|Méga-Tortank|a|79.103.120.135.115.78|1|sm|Méga Blaster|Kamex|カメックス|Blastoise
10037|65|Méga-Alakazam|d|55.50.65.175.105.150|1|m|Calque|Foodin|フーディン|Alakazam
10038|94|Méga-Ectoplasma|73|60.65.80.170.95.130|1|m|Marque Ombre|Gangar|ゲンガー|Gengar
10039|115|Méga-Kangourex|0|105.125.100.60.100.100|1|m|Amour Filial|Garura|ガルーラ|Kangaskhan
10040|127|Méga-Scarabrute|62|65.155.120.65.90.105|1|m|Peau Céleste|Kailios|カイロス|Pinsir
10041|130|Méga-Léviator|ag|95.155.109.70.130.81|1|m|Brise Moule|Gyarados|ギャラドス|Gyarados
10042|142|Méga-Ptéra|52|80.135.85.70.95.150|1|m|Griffe Dure|Ptera|プテラ|Aerodactyl
10043|150|Méga-Mewtwo X|d1|106.190.100.154.100.130|1|lm|Impassible|Mewtwo|ミュウツー|Mewtwo
10044|150|Méga-Mewtwo Y|d|106.150.70.194.120.140|1|lm|Insomnia|Mewtwo|ミュウツー|Mewtwo
10045|181|Méga-Pharamp|cf|90.95.105.165.110.45|2|m|Brise Moule|Denryu|デンリュウ|Ampharos
10046|212|Méga-Cizayox|68|70.150.140.65.100.75|2|m|Technicien|Hassam|ハッサム|Scizor
10047|214|Méga-Scarhino|61|80.185.115.40.105.75|2|m|Multi-Coups|Heracros|ヘラクロス|Heracross
10048|229|Méga-Démolosse|g9|75.90.90.140.90.115|2|m|Force Soleil|Hellgar|ヘルガー|Houndoom
10049|248|Méga-Tyranocif|5g|100.164.150.95.120.71|2|m|Sable Volant|Bangiras|バンギラス|Tyranitar
10050|257|Méga-Braségali|91|80.160.80.130.80.100|3|sm|Turbo|Bursyamo|バシャーモ|Blaziken
10051|282|Méga-Gardevoir|dh|68.85.65.165.135.100|3|m|Peau Féérique|Sirnight|サーナイト|Gardevoir
10052|303|Méga-Mysdibule|8h|50.105.125.55.95.50|3|m|Coloforce|Kucheat|クチート|Mawile
10053|306|Méga-Galeking|8|70.140.230.60.80.50|3|m|Filtre|Bossgodora|ボスゴドラ|Aggron
10054|308|Méga-Charmina|1d|60.100.85.80.85.100|3|m|Force Pure|Charem|チャーレム|Medicham
10055|310|Méga-Élecsprint|c|70.75.80.135.80.135|3|m|Intimidation|Livolt|ライボルト|Manectric
10056|354|Méga-Branette|7|64.165.75.93.83.75|3|m|Farceur|Juppeta|ジュペッタ|Banette
10057|359|Méga-Absol|g|65.150.60.115.60.115|3|m|Miroir Magik|Absol|アブソル|Absol
10058|445|Méga-Carchacrok|f4|108.170.115.120.95.92|4|m|Force Sable|Gaburias|ガブリアス|Garchomp
10059|448|Méga-Lucario|18|70.145.88.140.70.112|4|m|Adaptabilité|Lucario|ルカリオ|Lucario
10060|460|Méga-Blizzaroi|be|90.132.105.132.105.30|4|m|Alerte Neige|Yukinooh|ユキノオー|Abomasnow
10062|380|Méga-Latias|fd|80.100.120.140.150.110|3|lm|Lévitation|Latias|ラティアス|Latias
10063|381|Méga-Latios|fd|80.130.100.160.120.110|3|lm|Lévitation|Latios|ラティオス|Latios
10064|260|Méga-Laggron|a4|100.150.110.95.110.70|3|sm|Glissade|Laglarge|ラグラージ|Swampert
10065|254|Méga-Jungko|bf|70.110.75.145.85.145|3|sm|Paratonnerre|Jukain|ジュカイン|Sceptile
10066|302|Méga-Ténéfix|g7|50.85.125.85.115.20|3|m|Miroir Magik|Yamirami|ヤミラミ|Sableye
10067|334|Méga-Altaria|fh|75.110.110.110.105.80|3|m|Peau Féérique|Tyltalis|チルタリス|Altaria
10068|475|Méga-Gallame|d1|68.165.95.65.115.110|4|m|Attention|Erureido|エルレイド|Gallade
10069|531|Méga-Nanméouïe|0h|103.60.126.80.126.50|5|m|Cœur Soin|Tabunne|タブンネ|Audino
10070|319|Méga-Sharpedo|ag|70.140.70.110.65.105|3|m|Prognathe|Samehader|サメハダー|Sharpedo
10071|80|Méga-Flagadoss|ad|95.75.180.130.80.30|1|m|Coque Armure|Yadoran|ヤドラン|Slowbro
10072|208|Méga-Steelix|84|75.125.230.55.95.30|2|m|Force Sable|Haganeil|ハガネール|Steelix
10073|18|Méga-Roucarnage|02|83.80.80.135.80.121|1|m|Annule Garde|Pigeot|ピジョット|Pidgeot
10074|362|Méga-Oniglali|e|80.120.80.120.80.100|3|m|Peau Gelée|Onigohri|オニゴーリ|Glalie
10075|719|Méga-Diancie|5h|50.160.110.160.110.110|6|fm|Miroir Magik|Diancie|ディアンシー|Diancie
10076|376|Méga-Métalosse|8d|80.145.150.105.110.110|3|m|Griffe Dure|Metagross|メタグロス|Metagross
10077|382|Primo-Kyogre|a|100.150.90.180.160.90|3|lm|Mer Primaire|Kyogre|カイオーガ|Kyogre
10078|383|Primo-Groudon|49|100.180.160.150.90.90|3|lm|Terre Finale|Groudon|グラードン|Groudon
10079|384|Méga-Rayquaza|f2|105.180.100.180.100.115|3|lm|Souffle Delta|Rayquaza|レックウザ|Rayquaza
10086|720|Hoopa Déchaîné|dg|80.160.60.170.130.80|6|fo|Magicien|Hoopa|フーパ|Hoopa
10087|323|Méga-Camérupt|94|70.120.100.145.105.20|3|m|Sans Limite|Bakuuda|バクーダ|Camerupt
10088|428|Méga-Lockpin|01|65.136.94.54.96.135|4|m|Querelleur|Mimilop|ミミロップ|Lopunny
10089|373|Méga-Drattak|f2|95.145.130.120.90.120|3|m|Peau Céleste|Bohmander|ボーマンダ|Salamence
10090|15|Méga-Dardargnan|63|65.150.40.15.80.145|1|m|Adaptabilité|Spear|スピアー|Beedrill
10091|19|Rattata d’Alola|g0|30.56.35.25.35.72|7|r|Gloutonnerie/Agitation/Isograisse|Koratta|コラッタ|Rattata
10092|20|Rattatac d’Alola|g0|75.71.70.40.80.77|7|r|Gloutonnerie/Agitation/Isograisse|Ratta|ラッタ|Raticate
10100|26|Raichu d’Alola|cd|60.85.50.95.85.110|7|r|Surf Caudal|Raichu|ライチュウ|Raichu
10101|27|Sabelette d’Alola|e8|50.75.90.10.35.40|7|r|Rideau Neige/Chasse-Neige|Sand|サンド|Sandshrew
10102|28|Sablaireau d’Alola|e8|75.100.120.25.65.65|7|r|Rideau Neige/Chasse-Neige|Sandpan|サンドパン|Sandslash
10103|37|Goupix d’Alola|e|38.41.40.50.65.65|7|r|Rideau Neige/Alerte Neige|Rokon|ロコン|Vulpix
10104|38|Feunard d’Alola|eh|73.67.75.81.100.109|7|r|Rideau Neige/Alerte Neige|Kyukon|キュウコン|Ninetales
10105|50|Taupiqueur d’Alola|48|10.55.30.35.45.90|7|r|Voile Sable/Mèche Rebelle/Force Sable|Digda|ディグダ|Diglett
10106|51|Triopikeur d’Alola|48|35.100.60.50.70.110|7|r|Voile Sable/Mèche Rebelle/Force Sable|Dugtrio|ダグトリオ|Dugtrio
10107|52|Miaouss d’Alola|g|40.35.35.50.40.90|7|r|Ramassage/Technicien/Phobique|Nyarth|ニャース|Meowth
10108|53|Persian d’Alola|g|65.60.60.75.65.115|7|r|Toison Épaisse/Technicien/Phobique|Persian|ペルシアン|Persian
10109|74|Racaillou d’Alola|5c|40.80.100.30.30.20|7|r|Magnépiège/Fermeté/Peau Électrique|Isitsubute|イシツブテ|Geodude
10110|75|Gravalanch d’Alola|5c|55.95.115.45.45.35|7|r|Magnépiège/Fermeté/Peau Électrique|Golone|ゴローン|Graveler
10111|76|Grolem d’Alola|5c|80.120.130.55.65.45|7|r|Magnépiège/Fermeté/Peau Électrique|Golonya|ゴローニャ|Golem
10112|88|Tadmorv d’Alola|3g|80.80.50.40.50.25|7|r|Toxitouche/Gloutonnerie/Osmose|Betbeter|ベトベター|Grimer
10113|89|Grotadmorv d’Alola|3g|105.105.75.65.100.50|7|r|Toxitouche/Gloutonnerie/Osmose|Betbeton|ベトベトン|Muk
10114|103|Noadkoko d’Alola|bf|95.105.85.125.75.45|7|r|Fouille/Récolte|Nassy|ナッシー|Exeggutor
10115|105|Ossatueur d’Alola|97|60.80.110.50.80.45|7|r|Corps Maudit/Paratonnerre/Tête de Roc|Garagara|ガラガラ|Marowak
10120|718|Zygarde Forme Parfaite|f4|216.100.121.91.95.85|6|lo|Rassemblement|Zygarde|ジガルデ|Zygarde
10123|741|Plumeline Style Pom-Pom|c2|75.70.70.98.70.93|7|o|Danseuse|Odoridori|オドリドリ|Oricorio
10124|741|Plumeline Style Hula|d2|75.70.70.98.70.93|7|o|Danseuse|Odoridori|オドリドリ|Oricorio
10125|741|Plumeline Style Buyō|72|75.70.70.98.70.93|7|o|Danseuse|Odoridori|オドリドリ|Oricorio
10126|745|Lougaroc Forme Nocturne|5|85.115.75.55.75.82|7|o|Regard Vif/Esprit Vital/Annule Garde|Lugarugan|ルガルガン|Lycanroc
10152|745|Lougaroc Forme Crépusculaire|5|75.117.65.55.65.110|7|o|Griffe Dure|Lugarugan|ルガルガン|Lycanroc
10155|800|Necrozma Crinière du Couchant|d8|97.157.127.113.109.77|7|lo|Prisme-Armure|Necrozma|ネクロズマ|Necrozma
10156|800|Necrozma Ailes de l’Aurore|d7|97.113.109.157.127.77|7|lo|Prisme-Armure|Necrozma|ネクロズマ|Necrozma
10157|800|Ultra-Necrozma|df|97.167.97.167.97.129|7|lo|Cérébro-Force|Necrozma|ネクロズマ|Necrozma
10161|52|Miaouss de Galar|8|50.65.55.40.40.40|8|r|Ramassage/Griffe Dure/Tension|Nyarth|ニャース|Meowth
10162|77|Ponyta de Galar|d|50.85.55.65.65.90|8|r|Fuite/Voile Pastel/Anticipation|Ponyta|ポニータ|Ponyta
10163|78|Galopa de Galar|dh|65.100.70.80.80.105|8|r|Fuite/Voile Pastel/Anticipation|Gallop|ギャロップ|Rapidash
10164|79|Ramoloss de Galar|d|90.65.65.40.40.15|8|r|Gloutonnerie/Tempo Perso/Régé-Force|Yadon|ヤドン|Slowpoke
10165|80|Flagadoss de Galar|3d|95.100.95.100.70.30|8|r|Tir Vif/Tempo Perso/Régé-Force|Yadoran|ヤドラン|Slowbro
10166|83|Canarticho de Galar|1|52.95.55.58.62.55|8|r|Impassible/Querelleur|Kamonegi|カモネギ|Farfetch’d
10167|110|Smogogo de Galar|3h|65.90.120.85.70.60|8|r|Lévitation/Gaz Inhibiteur/Créa-Brume|Matadogas|マタドガス|Weezing
10168|122|M. Mime de Galar|ed|50.65.65.90.90.100|8|r|Esprit Vital/Brise-Barrière/Corps Gel|Barrierd|バリヤード|Mr. Mime
10169|144|Artikodin de Galar|d2|90.85.85.125.100.95|8|lr|Battant|Freezer|フリーザー|Articuno
10170|145|Électhor de Galar|12|90.125.90.85.90.100|8|lr|Acharné|Thunder|サンダー|Zapdos
10171|146|Sulfura de Galar|g2|90.85.90.100.125.90|8|lr|Folle Furie|Fire|ファイヤー|Moltres
10172|199|Roigada de Galar|3d|95.65.80.110.110.30|8|r|Breuvage Suspect/Tempo Perso/Régé-Force|Yadoking|ヤドキング|Slowking
10173|222|Corayon de Galar|7|60.55.100.65.100.30|8|r|Armurouillée/Corps Maudit|Sunnygo|サニーゴ|Corsola
10174|263|Zigzaton de Galar|g0|38.30.41.30.41.60|8|r|Ramassage/Gloutonnerie/Pied Véloce|Jiguzaguma|ジグザグマ|Zigzagoon
10175|264|Linéon de Galar|g0|78.70.61.50.61.100|8|r|Ramassage/Gloutonnerie/Pied Véloce|Massuguma|マッスグマ|Linoone
10176|554|Darumarond de Galar|e|70.90.45.15.45.50|8|r|Agitation/Attention|Darumakka|ダルマッカ|Darumaka
10177|555|Darumacho de Galar|e|105.140.55.30.55.95|8|r|Entêtement/Mode Transe|Hihidaruma|ヒヒダルマ|Darmanitan
10179|562|Tutafeh de Galar|47|38.55.85.30.65.30|8|r|Âme Vagabonde|Desumasu|デスマス|Yamask
10180|618|Limonde de Galar|48|109.81.99.66.84.32|8|r|Mimétisme|Maggyo|マッギョ|Stunfisk
10181|718|Zygarde Forme 10 %|f4|54.100.71.61.85.115|6|lo|Aura Inversée|Zygarde|ジガルデ|Zygarde
10184|849|Salarsen Forme Grave|c3|75.98.70.114.70.75|8|o|Punk Rock/Moins/Technicien|Strinder|ストリンダー|Toxtricity
10186|876|Wimessir Femelle|d0|70.55.65.95.105.85|8|o|Tempo Perso/Synchro/Créa-Psy|Yessan|イエッサン|Indeedee
10188|888|Zacian Épée Suprême|h8|92.150.115.80.115.148|8|lo|Lame Indomptable|Zacian|ザシアン|Zacian
10189|889|Zamazenta Bouclier Suprême|18|92.120.140.80.140.128|8|lo|Égide Inflexible|Zamazenta|ザマゼンタ|Zamazenta
10191|892|Shifours Style Mille Poings|1a|100.130.100.63.60.97|8|lo|Poing Invisible|Wulaosu|ウーラオス|Urshifu
10193|898|Calyrex Cavalier du Froid|de|100.165.150.85.130.50|8|lo|Osmose Équine|Budrex|バドレックス|Calyrex
10194|898|Calyrex Cavalier d’Effroi|d7|100.85.80.165.100.150|8|lo|Osmose Équine|Budrex|バドレックス|Calyrex
10229|58|Caninos de Hisui|95|60.75.45.65.50.55|8|r|Intimidation/Torche/Tête de Roc|Gardie|ガーディ|Growlithe
10230|59|Arcanin de Hisui|95|95.115.80.95.80.90|8|r|Intimidation/Torche/Tête de Roc|Windie|ウインディ|Arcanine
10231|100|Voltorbe de Hisui|cb|40.30.50.55.55.100|8|r|Anti-Bruit/Statik/Boom Final|Biriridama|ビリリダマ|Voltorb
10232|101|Électrode de Hisui|cb|60.50.70.80.80.150|8|r|Anti-Bruit/Statik/Boom Final|Marumine|マルマイン|Electrode
10233|157|Typhlosion de Hisui|97|73.84.78.119.85.95|8|sr|Brasier/Fouille|Bakphoon|バクフーン|Typhlosion
10234|211|Qwilfish de Hisui|g3|65.95.85.55.55.85|8|r|Point Poison/Glissade/Intimidation|Harysen|ハリーセン|Qwilfish
10235|215|Farfuret de Hisui|13|55.95.55.35.75.115|8|r|Attention/Regard Vif/Pickpocket|Nyula|ニューラ|Sneasel
10236|503|Clamiral de Hisui|ag|90.108.80.100.65.85|8|sr|Torrent/Incisif|Daikenki|ダイケンキ|Samurott
10237|549|Fragilady de Hisui|b1|70.105.75.50.75.105|8|r|Chlorophylle/Agitation/Feuille Garde|Dredear|ドレディア|Lilligant
10238|570|Zorua de Hisui|07|35.60.40.85.40.70|8|r|Illusion|Zorua|ゾロア|Zorua
10239|571|Zoroark de Hisui|07|55.100.60.125.60.110|8|r|Illusion|Zoroark|ゾロアーク|Zoroark
10240|628|Gueriaigle de Hisui|d2|110.83.70.112.70.65|8|r|Regard Vif/Sans Limite/Lentiteintée|Warrgle|ウォーグル|Braviary
10241|705|Colimucus de Hisui|8f|58.75.83.83.113.40|8|r|Herbivore/Coque Armure/Poisseux|Numeil|ヌメイル|Sliggoo
10242|706|Muplodocus de Hisui|8f|80.100.100.110.150.60|8|r|Herbivore/Coque Armure/Poisseux|Numelgon|ヌメルゴン|Goodra
10243|713|Séracrawl de Hisui|e5|95.127.184.34.36.38|8|r|Prognathe/Corps Gel/Fermeté|Crebase|クレベース|Avalugg
10244|724|Archéduc de Hisui|b1|88.112.80.95.95.60|8|sr|Engrais/Querelleur|Junaiper|ジュナイパー|Decidueye
10245|483|Diagla Originel|8f|100.100.120.150.120.90|4|lo|Pression/Télépathe|Dialga|ディアルガ|Dialga
10246|484|Palkia Originel|af|90.100.100.150.120.120|4|lo|Pression/Télépathe|Palkia|パルキア|Palkia
10248|902|Paragruel Femelle|a7|120.92.65.100.75.78|8|o|Glissade/Adaptabilité/Brise Moule|Idaitou|イダイトウ|Basculegion
10249|905|Amovénus Totémique|h2|74.115.110.135.100.46|8|lo|Envelocape|Lovetolos|ラブトロス|Enamorus
10250|128|Tauros de Paldea Race Combative|1|75.110.105.30.70.100|9|r|Intimidation/Colérique/Ruminant|Kentauros|ケンタロス|Tauros
10251|128|Tauros de Paldea Race Flamboyante|19|75.110.105.30.70.100|9|r|Intimidation/Colérique/Ruminant|Kentauros|ケンタロス|Tauros
10252|128|Tauros de Paldea Race Aquatique|1a|75.110.105.30.70.100|9|r|Intimidation/Colérique/Ruminant|Kentauros|ケンタロス|Tauros
10253|194|Axoloto de Paldea|34|55.45.45.25.25.15|9|r|Point Poison/Absorbe-Eau/Inconscient|Upah|ウパー|Wooper
10254|916|Fragroin Femelle|0|115.90.70.59.90.65|9|o|Aroma-Voile/Gloutonnerie/Isograisse|Perfuton|パフュートン|Oinkologne
10272|901|Ursaking Lune Vermeille|40|113.70.120.135.65.52|8|o|Œil Révélateur|Gachiguma|ガチグマ|Ursaluna
10273|1017|Ogerpon du Puits|ba|80.120.84.60.96.110|9|lo|Absorbe-Eau|Ogerpon|オーガポン|Ogerpon
10274|1017|Ogerpon du Fourneau|b9|80.120.84.60.96.110|9|lo|Brise Moule|Ogerpon|オーガポン|Ogerpon
10275|1017|Ogerpon de la Pierre|b5|80.120.84.60.96.110|9|lo|Fermeté|Ogerpon|オーガポン|Ogerpon
10278|36|Méga-Mélodelfe|h2|95.80.93.135.110.70|1|z|Miroir Magik|Pixy|ピクシー|Clefable
10279|71|Méga-Empiflor|b3|80.125.85.135.95.70|1|z|Expuls’Organes|Utsubot|ウツボット|Victreebel
10280|121|Méga-Staross|ad|60.100.105.130.105.120|1|z|Coloforce|Starmie|スターミー|Starmie
10281|149|Méga-Dracolosse|f2|91.124.115.145.125.100|1|z|Multiécaille|Kairyu|カイリュー|Dragonite
10282|154|Méga-Méganium|bh|80.92.115.143.115.80|2|sz|Méga-Soleil|Meganium|メガニウム|Meganium
10283|160|Méga-Aligatueur|af|85.160.125.89.93.78|2|sz|Peau Draconique|Ordile|オーダイル|Feraligatr
10284|227|Méga-Airmure|82|65.140.110.40.100.110|2|z|Nerfs d’Acier|Airmd|エアームド|Skarmory
10285|478|Méga-Momartik|e7|70.80.70.140.100.120|4|z|Alerte Neige|Yukimenoko|ユキメノコ|Froslass
10286|500|Méga-Roitiflam|91|110.148.75.110.110.75|5|sz|Brise Moule|Enbuoh|エンブオー|Emboar
10287|530|Méga-Minotaupe|48|110.165.100.65.65.103|5|z|Transperceuse|Doryuzu|ドリュウズ|Excadrill
10288|545|Méga-Brutapode|63|60.140.149.75.99.62|5|z|Coque Armure|Pendror|ペンドラー|Scolipede
10289|560|Méga-Baggaïd|g1|65.130.135.55.135.68|5|z|Intimidation|Zuruzukin|ズルズキン|Scrafty
10290|604|Méga-Ohmassacre|c|85.145.80.135.90.80|5|z|Lévitaboost|Shibirudon|シビルドン|Eelektross
10291|609|Méga-Lugulabre|79|60.75.110.175.110.90|5|z|Infiltration|Chandela|シャンデラ|Chandelure
10292|652|Méga-Blindépique|b1|88.137.172.74.115.44|6|sz|Pare-Balles|Brigarron|ブリガロン|Chesnaught
10293|655|Méga-Goupelin|9d|75.69.72.159.125.134|6|sz|Lévitation|Mahoxy|マフォクシー|Delphox
10294|658|Méga-Amphinobi|ag|72.125.77.133.81.142|6|sz|Protéen|Gekkouga|ゲッコウガ|Greninja
10295|668|Méga-Némélios|90|86.88.92.129.86.126|6|z|Crinière de Feu|Kaenjishi|カエンジシ|Pyroar
10296|670|Méga-Floette|h|74.85.87.155.148.102|6|z|Aura Féérique|Floette|フラエッテ|Floette
10297|687|Méga-Sepiatroce|gd|86.102.88.98.120.88|6|z|Contestation|Calamanero|カラマネロ|Malamar
10298|689|Méga-Golgopathe|51|72.140.130.64.106.88|6|z|Griffe Dure|Gamenodes|ガメノデス|Barbaracle
10299|691|Méga-Kravarech|3f|65.85.105.132.163.44|6|z|Régé-Force|Dramidoro|ドラミドロ|Dragalge
10300|701|Méga-Brutalibré|12|78.137.100.74.93.118|6|z|Annule Garde|Luchabull|ルチャブル|Hawlucha
10301|718|Méga-Zygarde|f4|216.70.91.216.85.100|6|lz||Zygarde|ジガルデ|Zygarde
10302|780|Méga-Draïeul|0f|78.85.110.160.116.36|7|z|Folle Furie|Jijilong|ジジーロン|Drampa
10303|870|Méga-Hexadron|1|65.135.135.70.65.100|8|z|Acharné|Tairetsu|タイレーツ|Falinks
10304|26|Méga-Raichu X|c|60.135.95.90.95.110|1|z|Créa-Élec|Raichu|ライチュウ|Raichu
10305|26|Méga-Raichu Y|c|60.100.55.160.80.130|1|z|Annule Garde|Raichu|ライチュウ|Raichu
10306|358|Méga-Éoko|d8|75.50.110.135.120.65|3|z|Lévitation|Chirean|チリーン|Chimecho
10307|359|Méga-Absol Z|g7|65.154.60.75.60.151|3|z|Incisif|Absol|アブソル|Absol
10308|398|Méga-Étouraptor|12|85.140.100.60.90.110|4|z|Contestation|Mukuhawk|ムクホーク|Staraptor
10309|445|Méga-Carchacrok Z|f|108.130.85.141.85.151|4|z|Lévitation|Gaburias|ガブリアス|Garchomp
10310|448|Méga-Lucario Z|18|70.100.70.164.70.151|4|z|Aura Protectrice|Lucario|ルカリオ|Lucario
10311|485|Méga-Heatran|98|91.120.106.175.141.67|4|lz|Sable Humide|Heatran|ヒードラン|Heatran
10312|491|Méga-Darkrai|g|70.120.130.165.130.85|4|fz||Darkrai|ダークライ|Darkrai
10313|623|Méga-Golemastoc|47|89.159.105.70.105.55|5|z|Poing Invisible|Goloog|ゴルーグ|Golurk
10314|678|Méga-Mistigrix|d|74.48.76.143.101.124|6|z|Calque|Nyaonix|ニャオニクス|Meowstic
10315|740|Méga-Crabominable|1e|97.157.122.62.107.33|7|z|Poing de Fer|Kekenkani|ケケンカニ|Crabominable
10316|768|Méga-Sarmuraï|68|75.150.175.70.120.40|7|z|Griffe Dure|Gusokumusha|グソクムシャ|Golisopod
10317|801|Méga-Magearna|8h|80.125.115.170.115.95|7|fz||Magearna|マギアナ|Magearna
10319|807|Méga-Zeraora|c|88.157.75.147.80.153|7|fz||Zeraora|ゼラオラ|Zeraora
10320|952|Méga-Scovilain|b9|65.138.85.138.85.75|9|z|Habanéruption|Scovillain|スコヴィラン|Scovillain
10321|970|Méga-Floréclat|53|83.90.105.150.96.101|9|z|Adaptabilité|Kiraflor|キラフロル|Glimmora
10322|978|Méga-Nigirigon|fa|68.65.90.135.125.92|9|z||Syaritatsu|シャリタツ|Tatsugiri
10325|998|Méga-Glaivodo|fe|115.175.117.105.101.87|9|z|Thermodynamique|Seglaive|セグレイブ|Baxcalibur`;
