(function () {
  'use strict';
  /* Contenu des pages de services. Les photos propres à chaque service se déposent dans img/services/ (voir README) :
     si le fichier « photo » existe il remplace l’illustration, sinon l’illustration reste affichée. */
  window.BTServices = {
    interieur: {
      title: 'Plantes d’intérieur',
      short: 'Anthuriums aux fleurs vernies, sansevierias increvables, orchidées élégantes : trouvez la plante qui s’épanouira dans votre pièce, pas seulement celle qui plaît en vitrine.',
      tags: ['Anthuriums', 'Orchidées', 'Plantes vertes'],
      image: 'img/anthuriums.webp', imageAlt: 'Anthuriums rouges dans des pots colorés, présentés dans la boutique Botanico',
      gallery: 'img/boutique.webp', caption: 'La boutique Botanico : tables, étagères et pots de couleur.',
      intro: 'Une plante bien choisie transforme une pièce : elle adoucit la lumière, habille un coin vide et donne envie de rentrer chez soi.',
      storyTitle: 'Le vert qui change l’ambiance d’une pièce.',
      story: [
        'Un salon, un bureau, une boutique ou une chambre n’ont pas la même lumière, ni le même air. À Cotonou, la chaleur et l’humidité conviennent à de nombreuses plantes tropicales, mais la climatisation, un mur nord ou un couloir sombre changent tout. Avant de choisir, on regarde donc d’où vient la lumière et à quelle heure elle arrive.',
        'Chez Botanico, vous trouvez des anthuriums aux fleurs rouges, roses ou blanches qui durent des semaines, des cactus colorés pour les amateurs de sculptures vivantes, des plantes vertes feuillues pour l’effet jungle et des contenants assortis. L’idée : repartir avec une plante et son pot pensés ensemble, plutôt qu’une plante posée au hasard.',
        'Notre équipe vous explique ensuite les gestes qui comptent vraiment : quand arroser, où placer la plante, comment reconnaître une feuille qui souffre. Quelques repères suffisent pour garder le même éclat des mois durant.'
      ],
      points: ['Choix selon la lumière, la place et votre emploi du temps', 'Pot et plante associés pour un résultat harmonieux', 'Repères d’entretien simples, adaptés à la variété choisie'],
      factsTitle: 'Trois questions avant de choisir',
      facts: [['La lumière', 'Près d’une fenêtre claire, au milieu d’une pièce ou dans un couloir : c’est elle qui décide de la plante, avant la couleur ou la taille.'], ['L’eau', 'Certaines plantes aiment un arrosage régulier, d’autres préfèrent qu’on les oublie. Dites-nous quel jardinier vous êtes.'], ['L’espace', 'Une plante qui retombe, une plante qui monte, une plante compacte : la forme doit s’accorder à l’endroit prévu.']],
      ideasTitle: 'Des plantes à découvrir',
      ideasIntro: 'Quelques valeurs sûres d’intérieur. La disponibilité varie : demandez-nous ce qui est en boutique en ce moment.',
      ideas: [
        ['Anthurium', 'Fleurs cirées rouges, roses ou blanches qui durent longtemps. Aime une lumière vive mais douce et un arrosage quand le dessus de la terre sèche.', ['Lumière douce', 'Floraison']],
        ['Sansevieria', 'Feuilles dressées et graphiques, très tolérante à l’ombre et aux oublis d’arrosage. La plante idéale pour débuter.', ['Facile', 'Peu d’eau']],
        ['Zamioculcas', 'Feuillage brillant et épais, supporte la faible lumière. Arroser peu : ses rhizomes font réserve d’eau.', ['Facile', 'Ombre tolérée']],
        ['Pothos', 'Longues tiges retombantes, faciles à bouturer dans un verre d’eau. Parfait pour une étagère ou une suspension.', ['Retombant', 'Facile']],
        ['Orchidée', 'Hampes florales élégantes, cadeau très apprécié. Elle aime la lumière filtrée et un arrosage mesuré, sans eau stagnante.', ['Cadeau', 'Soins réguliers']],
        ['Monstera', 'Grandes feuilles découpées pour un effet jungle immédiat. Lui donner de la place et un tuteur pour qu’elle s’épanouisse.', ['Grand format', 'Lumière vive']]
      ],
      stepsTitle: 'Une plante adaptée à votre quotidien',
      steps: [
        ['Parler de la pièce', 'Indiquez où la plante sera placée, la lumière disponible et la place dont vous disposez. Une photo aide beaucoup.'],
        ['Comparer les variétés', 'Nous vous présentons les options disponibles, leurs besoins et leur allure à l’âge adulte.'],
        ['Choisir le pot', 'Couleur, matière et format : le contenant fait la moitié de l’effet. Nous vous aidons à l’assortir à votre décor.'],
        ['Repartir avec les bons gestes', 'Arrosage, emplacement, premiers jours : vous partez avec des repères clairs pour bien démarrer.']
      ],
      tipsTitle: 'Bien vivre avec ses plantes',
      tips: [
        ['Comment savoir quand arroser ?', 'Enfoncez un doigt de deux ou trois centimètres dans la terre : si elle est encore humide, attendez. L’excès d’eau abîme plus de plantes que l’oubli.'],
        ['Les feuilles jaunissent, que faire ?', 'Un jaunissement vient souvent d’un arrosage trop fréquent ou d’un pot sans évacuation. Vérifiez d’abord le drainage, puis espacez les arrosages.'],
        ['Mes plantes sont-elles sans danger pour les animaux ?', 'Plusieurs plantes d’intérieur courantes (anthurium, monstera, pothos, zamioculcas) sont toxiques si on les ingère. Placez-les hors de portée des enfants et des animaux, ou demandez-nous une alternative.'],
        ['Peut-on mettre une plante dans une pièce climatisée ?', 'Oui, mais l’air froid et sec fatigue certaines plantes. Évitez de les placer face à la sortie d’air et brumisez ou regroupez-les si l’air est très sec.']
      ],
      calloutTitle: 'Une pièce à végétaliser ?',
      calloutText: 'Parlez-nous de votre espace : nous vous aiderons à choisir parmi les plantes disponibles et à les assortir à vos pots.',
      wa: 'Bonjour Botanico, je cherche des plantes d’intérieur.'
    },

    exterieur: {
      title: 'Plantes d’extérieur',
      short: 'Cyprès élancés, bougainvilliers flamboyants, aloès sculpturaux : des plantes qui aiment le soleil de Cotonou et donnent du caractère à une terrasse, un balcon ou un jardin.',
      tags: ['Cyprès', 'Plantes de soleil', 'Pots et jardinières'],
      image: 'img/cypres.webp', imageAlt: 'Jeunes cyprès verts et plantes grasses dans des pots blancs',
      gallery: 'img/pots.webp', caption: 'Pots en céramique et plantes en couleurs.',
      intro: 'Une terrasse bien plantée devient une pièce de plus : on y déjeune, on y reçoit, on y respire.',
      storyTitle: 'Un extérieur vivant, sous le soleil du Bénin.',
      story: [
        'Dehors, la plante doit tenir : soleil franc, pluies parfois violentes, vent et, selon l’exposition, brume saline près de la côte. Le bon choix repose sur ces conditions, pas seulement sur la couleur d’un feuillage. Un plant adapté pousse vigoureusement ; un plant mal placé s’épuise en quelques semaines.',
        'Chez Botanico, vous trouvez des cyprès en pot pour dessiner des lignes vertes, des plantes grasses et des aloès qui adorent le plein soleil, ainsi que des pots et jardinières pour composer de petits ensembles. Hauteurs différentes, textures variées, un point de couleur : une terrasse composée se reconnaît tout de suite.',
        'Nous vous aidons aussi à penser le quotidien : un contenant avec un bon drainage, un arrosage à l’aube ou en fin de journée, un paillage pour garder la fraîcheur du pot. Un extérieur beau et facile à entretenir, c’est la combinaison que nous visons.'
      ],
      points: ['Plantes choisies selon l’exposition, le vent et la place disponible', 'Associations de hauteurs, de textures et de pots pour une terrasse composée', 'Conseils pour limiter l’arrosage et faciliter l’entretien'],
      factsTitle: 'Ce que regarde un bon choix',
      facts: [['Le soleil', 'Combien d’heures de soleil direct reçoit l’endroit ? Cette seule réponse écarte déjà la moitié des plantes.'], ['Le contenant', 'Un grand pot garde mieux l’humidité qu’un petit. Percé en dessous, il évite que les racines baignent.'], ['Le vent et le sel', 'Sur un balcon exposé ou près de la mer, on choisit des plantes robustes et on évite les feuillages fragiles.']],
      ideasTitle: 'Des idées pour sortir du lot',
      ideasIntro: 'Quelques plantes qui s’épanouissent généralement en climat chaud. Demandez-nous ce qui est disponible en boutique.',
      ideas: [
        ['Cyprès en pot', 'Silhouette verte et fine qui structure une terrasse ou encadre une entrée. Aime le soleil et une terre bien drainée.', ['Plein soleil', 'Structure']],
        ['Bougainvillier', 'Floraison éclatante, fuchsia, orange ou blanche, d’une générosité rare. Il fleurit mieux avec beaucoup de soleil et un arrosage modéré.', ['Plein soleil', 'Floraison']],
        ['Hibiscus', 'Grandes fleurs colorées qui s’ouvrent une journée, renouvelées sans cesse. Il apprécie la chaleur et un arrosage régulier.', ['Couleur', 'Chaleur']],
        ['Frangipanier', 'Fleurs parfumées au cœur crémeux, port d’arbuste sculptural. Supporte bien le soleil et la sécheresse une fois installé.', ['Parfumé', 'Soleil']],
        ['Aloe vera', 'Rosette charnue qui demande peu d’eau et beaucoup de lumière. Utile et décorative à la fois.', ['Peu d’eau', 'Soleil']],
        ['Palmier en pot', 'Une touche tropicale immédiate pour un coin de terrasse ou une entrée. Choisir un grand pot pour lui laisser de la place.', ['Tropical', 'Grand format']]
      ],
      stepsTitle: 'Composer un extérieur qui vous ressemble',
      steps: [
        ['Décrire le lieu', 'Dimensions, orientation, zones ensoleillées et ombragées : une photo et quelques mesures suffisent.'],
        ['Choisir les végétaux', 'Nous vous orientons vers les variétés disponibles qui conviennent aux conditions décrites.'],
        ['Composer l’ensemble', 'Hauteurs, couleurs et pots sont pensés comme un tout, pour un résultat harmonieux dès le premier jour.'],
        ['Planifier l’entretien', 'Arrosage, taille, fertilisation : vous repartez avec un plan simple pour que le résultat dure.']
      ],
      tipsTitle: 'Réussir son extérieur',
      tips: [
        ['Quand arroser en plein soleil ?', 'Le matin tôt ou en fin de journée. L’eau n’est alors pas évaporée tout de suite et les racines en profitent mieux.'],
        ['Pourquoi mes plantes en pot sèchent-elles si vite ?', 'Un petit pot chauffe et s’assèche rapidement. Choisissez un contenant plus grand, ajoutez un paillage sur la terre et regroupez les pots pour qu’ils se protègent.'],
        ['Que faire pendant l’harmattan ?', 'Le vent sec et poussiéreux de décembre à février dessèche les feuilles. Rincez le feuillage, arrosez un peu plus souvent et abritez les plantes les plus fragiles.'],
        ['Faut-il changer la terre ?', 'Un rempotage tous les deux ou trois ans redonne de l’espace aux racines et renouvelle les nutriments. Un engrais léger en saison de croissance complète le tout.']
      ],
      calloutTitle: 'Un balcon ou un jardin à aménager ?',
      calloutText: 'Envoyez-nous les dimensions et quelques photos de l’espace : nous vous proposons des plantes et des pots qui ont leur place chez vous.',
      wa: 'Bonjour Botanico, j’aimerais aménager mon extérieur avec des plantes.'
    },

    bonsai: {
      title: 'Bonsaïs',
      short: 'Un arbre en miniature, façonné avec patience : un cadeau qui se transmet, un décor qui raconte une histoire, un rendez-vous quotidien avec la lenteur.',
      tags: ['Arbres miniatures', 'Cadeau', 'Savoir-faire'],
      image: 'img/bonsai-illustration.svg', photo: 'img/services/bonsai.webp', imageAlt: 'Bonsaï en pot',
      gallery: 'img/bonsai-illustration.svg', galleryPhoto: 'img/services/bonsai-2.webp', caption: 'Un bonsaï se choisit, puis se cultive au fil des saisons.',
      intro: 'Le bonsaï n’est pas un arbre nain : c’est un vrai arbre, dont on guide la forme et la taille avec patience.',
      storyTitle: 'Un arbre, une histoire, des saisons.',
      story: [
        'Un bonsaï se distingue par son allure : un tronc travaillé, une ramure équilibrée, un pot qui l’encadre comme un tableau. Derrière cette image, il y a un être vivant qui demande attention et régularité. Beaucoup de bonsaïs vendus comme plantes d’intérieur manquent de lumière : on les choisit donc selon l’endroit où ils vivront.',
        'Tous les arbres ne conviennent pas au climat chaud et humide de Cotonou. Les espèces tropicales ou subtropicales, comme certains ficus, s’y plaisent plus facilement que les bonsaïs de climat tempéré (genévriers, pins), qui supportent mal la chaleur humide. C’est pourquoi nous vous conseillons de partir de l’espèce et de son origine avant de vous laisser séduire par la forme.',
        'En boutique, nous vous aidons à découvrir les sujets disponibles et à comprendre les gestes de base : arroser quand il faut, tailler les nouvelles pousses, observer les feuilles. Un bonsaï se cultive sur le long terme et, bien suivi, devient d’année en année plus beau.'
      ],
      points: ['Découverte des sujets disponibles et de leur espèce', 'Conseils d’emplacement selon la lumière et le climat', 'Repères pour l’arrosage, la taille et le suivi'],
      factsTitle: 'Ce qu’il faut savoir avant de s’engager',
      facts: [['L’espèce décide de tout', 'Lumière, arrosage, température : chaque espèce a ses besoins. Demandez toujours le nom du sujet.'], ['La régularité vaut mieux que l’intensité', 'Un petit pot sèche vite : un coup d’œil quotidien vaut mieux qu’un arrosage abondant et rare.'], ['Le temps est un allié', 'Un bonsaï se façonne sur plusieurs saisons. Le plaisir vient autant de l’observation que du résultat.']],
      ideasTitle: 'Des espèces qui aiment la chaleur',
      ideasIntro: 'Quelques espèces couramment cultivées en bonsaï sous climat chaud. La disponibilité varie : renseignez-vous avant de venir.',
      ideas: [
        ['Ficus', 'Le grand classique : racines aériennes spectaculaires, feuillage dense, pousse volontiers. Un excellent premier bonsaï.', ['Débutant', 'Tropical']],
        ['Carmona', 'Petites feuilles brillantes et minuscules fleurs blanches, très ornementale. Aime la lumière et un arrosage régulier.', ['Floraison', 'Tropical']],
        ['Serissa', 'Fleurs étoilées blanches sur un feuillage fin. Un peu capricieuse : elle apprécie la régularité.', ['Délicat', 'Floraison']],
        ['Bougainvillier en bonsaï', 'Une explosion de bractées colorées sur un tronc noueux. Adore le soleil et un arrosage modéré.', ['Plein soleil', 'Couleur']],
        ['Crassula (arbre de jade)', 'Tronc épais et feuilles charnues, qui stocke l’eau. Pardonne les oublis, parfait pour débuter.', ['Facile', 'Peu d’eau']]
      ],
      stepsTitle: 'Bien choisir, puis apprendre à l’observer',
      steps: [
        ['Identifier le sujet', 'Demandez le nom de l’espèce et ses conditions de culture : c’est la première clé.'],
        ['Choisir son emplacement', 'Beaucoup de lumière, un air qui circule, pas de courant d’air chaud ou froid : nous vérifions ensemble votre endroit.'],
        ['Comprendre les soins', 'Arrosage, taille légère, rempotage : vous repartez avec des repères adaptés à votre arbre.'],
        ['Suivre dans le temps', 'Une question au fil des mois ? Revenez nous voir ou écrivez-nous.']
      ],
      tipsTitle: 'Questions fréquentes sur le bonsaï',
      tips: [
        ['Un bonsaï peut-il vivre à l’intérieur ?', 'Cela dépend de l’espèce. Les espèces tropicales (ficus, par exemple) tolèrent un intérieur très lumineux, mais la plupart ont besoin de beaucoup de lumière. Un coin sombre leur convient rarement.'],
        ['Comment l’arroser ?', 'Quand la surface de la terre commence à sécher, arrosez jusqu’à ce que l’eau s’écoule par les trous du pot. Évitez l’eau stagnante dans la soucoupe.'],
        ['Faut-il le tailler ?', 'Oui, légèrement et régulièrement : on pince les nouvelles pousses pour garder la forme. Les grosses coupes et le ligaturage demandent plus d’expérience : demandez-nous conseil.'],
        ['Quand le rempoter ?', 'En général tous les deux à trois ans, selon la vigueur de l’espèce, pour renouveler le substrat et laisser de la place aux racines.']
      ],
      calloutTitle: 'Vous cherchez un bonsaï ?',
      calloutText: 'Écrivez-nous pour connaître les sujets disponibles et leurs besoins avant votre visite.',
      wa: 'Bonjour Botanico, je voudrais des informations sur les bonsaïs.'
    },

    terrarium: {
      title: 'Terrariums sur mesure',
      short: 'Un petit monde végétal sous verre : mousses, fougères ou succulentes composées selon vos goûts. Un cadeau original qui se regarde comme un paysage.',
      tags: ['Sur mesure', 'Idée cadeau', 'Décor'],
      image: 'img/terrarium-illustration.svg', photo: 'img/services/terrarium.webp', imageAlt: 'Terrarium végétal en verre',
      gallery: 'img/terrarium-illustration.svg', galleryPhoto: 'img/services/terrarium-2.webp', caption: 'Un terrarium se compose comme un paysage miniature.',
      intro: 'Un jardin miniature sous verre, pensé pour votre intérieur et vos envies : on le regarde comme un tableau vivant.',
      storyTitle: 'Un paysage entier dans un bocal.',
      story: [
        'Un terrarium commence par un contenant : bocal, cloche, vitrine, vase. Autour de lui, on compose un paysage en couches : un fond de drainage, un substrat, puis des plantes choisies pour leurs formes et leur compatibilité, parfois quelques pierres, du bois ou de la mousse pour dessiner un relief. Le résultat est un tableau vivant à poser sur un bureau, un meuble ou une étagère.',
        'La principale décision est la suivante : fermé ou ouvert ? Un terrarium fermé maintient l’humidité et convient aux plantes qui l’aiment (mousses, fougères, fittonias). Un terrarium ouvert accueille des succulentes ou des cactus, qui détestent l’air confiné. Nous composons selon l’emplacement, la lumière et le temps que vous voulez y consacrer.',
        'C’est aussi une belle idée pour offrir : anniversaire, mariage, cadeau d’entreprise ou simple remerciement. Un terrarium bien conçu demande peu de soins et garde son effet pendant longtemps.'
      ],
      points: ['Choix du contenant, du format et du style', 'Sélection des plantes selon l’emplacement et la lumière', 'Conseils d’entretien adaptés à la composition retenue'],
      factsTitle: 'Les clés d’un terrarium réussi',
      facts: [['Un bon drainage', 'Une couche de billes d’argile ou de gravier au fond évite que l’eau stagne et que les racines pourrissent.'], ['Une lumière douce', 'Lumière vive mais jamais de soleil direct à travers le verre : l’effet de serre brûle les feuilles.'], ['Peu d’eau', 'Quelques gouttes suffisent. Une buée légère le matin indique un équilibre : trop de gouttes, ouvrez un moment.']],
      ideasTitle: 'Des ambiances à composer',
      ideasIntro: 'Quelques pistes de composition. Nous adaptons la création au contenant, au budget et à l’occasion.',
      ideas: [
        ['Forêt de mousse', 'Mousses, petites fougères et fittonias dans un contenant fermé : l’atmosphère d’un sous-bois humide.', ['Fermé', 'Humide']],
        ['Désert minéral', 'Succulentes, cactus, sable et pierres dans un contenant ouvert : un paysage sec et sculptural, très peu exigeant.', ['Ouvert', 'Peu d’eau']],
        ['Jardin zen', 'Peu de plantes, du sable ou des galets ratissés, une seule forme forte : un décor apaisant pour un bureau.', ['Minimal', 'Bureau']],
        ['Cadeau personnalisé', 'Couleurs, figurines, pierres : une composition pensée pour la personne et l’occasion.', ['Cadeau', 'Sur mesure']]
      ],
      stepsTitle: 'Une composition pensée jusque dans les détails',
      steps: [
        ['Définir votre idée', 'Format, couleurs, style et lieu d’installation : décrivez l’ambiance que vous imaginez.'],
        ['Choisir le contenant', 'Verre, forme, ouverture : le contenant détermine les plantes et les soins.'],
        ['Composer le végétal', 'Plantes, décor et substrat sont associés pour un effet harmonieux et durable.'],
        ['Apprendre à l’entretenir', 'Un petit guide oral : lumière, arrosage, taille des plantes qui poussent.']
      ],
      tipsTitle: 'Questions fréquentes sur les terrariums',
      tips: [
        ['Un terrarium fermé se débrouille-t-il tout seul ?', 'Presque : l’eau circule en circuit fermé. Il faut tout de même l’ouvrir de temps en temps pour l’aérer et tailler les plantes qui poussent.'],
        ['Peut-on mettre des cactus dans un terrarium fermé ?', 'Non. Les cactus et succulentes ont besoin d’air sec : ils vont dans un terrarium ouvert, avec un substrat drainant.'],
        ['Où le placer ?', 'Dans une pièce lumineuse, hors du soleil direct et loin des sorties de climatisation. Une lumière douce suffit à la plupart des compositions.'],
        ['Combien de temps dure-t-il ?', 'Bien équilibré, un terrarium peut durer des années. Les plantes se développent : taillez-les de temps à autre pour garder la composition.']
      ],
      calloutTitle: 'Un terrarium à offrir ou à installer ?',
      calloutText: 'Décrivez-nous le format et le style souhaités : nous échangeons sur une composition sur mesure.',
      wa: 'Bonjour Botanico, j’aimerais un terrarium sur mesure.'
    },

    paysage: {
      title: 'Aménagement paysager',
      short: 'Jardins, patios, terrasses, halls d’hôtels et de restaurants : nous dessinons des espaces verts qui accueillent, impressionnent et durent, jusqu’au plafond végétal sur mesure.',
      tags: ['Jardins et patios', 'Hôtels et restaurants', 'Plafond végétal'],
      image: 'img/hero.webp', imageAlt: 'Plafond végétal suspendu dans un restaurant, réalisation Botanico',
      gallery: 'img/boutique.webp', galleryPhoto: 'img/services/paysage-2.webp', caption: 'Un jardin composé de plusieurs niveaux de végétation autour d’un bassin.',
      intro: 'Un bon aménagement raconte le lieu : on s’y sent bien, on y revient, on le remarque.',
      storyTitle: 'Du plan à la première feuille.',
      story: [
        'Un jardin, un patio, une terrasse ou le hall d’un hôtel ne se conçoivent pas comme un décor posé : ils se pensent à partir de l’usage. Qui passe, qui s’assoit, qui regarde, à quelle heure ? On dessine ensuite les circulations, on choisit les hauteurs, les volumes et les couleurs, et on place le végétal là où il est vu et où il peut vivre.',
        'Pour les restaurants, hôtels et espaces d’accueil, le végétal fait partie de l’image de marque : un plafond végétal suspendu, des bacs plantés à l’entrée, une cour intérieure qui change l’ambiance du lieu. La photo en tête de page en est un exemple : un décor végétal en restaurant, composé pour l’atmosphère.',
        'Nous tenons compte du climat local : exposition au soleil, pluies, harmattan, brume saline près de la côte. Des végétaux adaptés et un arrosage pensé en amont, c’est la garantie d’un espace qui reste beau au-delà de l’inauguration.'
      ],
      points: ['Jardins, patios, cours et terrasses', 'Halls, hôtels, restaurants et espaces d’accueil', 'Compositions végétales et décors sur mesure, dont le plafond végétal'],
      factsTitle: 'Ce que nous regardons en premier',
      facts: [['L’usage du lieu', 'Passage, détente, repas, accueil : le végétal sert l’usage, jamais l’inverse.'], ['La lumière et le climat', 'Zones ensoleillées, ombragées, exposées au vent : chaque plante trouve sa place.'], ['La vie après l’installation', 'Arrosage, taille, entretien : un bon aménagement se pense avec son quotidien.']],
      ideasTitle: 'Des espaces que nous savons composer',
      ideasIntro: 'Quelques exemples de lieux et d’ambiances. Chaque projet est unique : décrivez-nous le vôtre.',
      ideas: [
        ['Terrasse de restaurant', 'Bacs, plantes hautes et jardinières pour créer de l’intimité et du caractère autour des tables.', ['Restauration', 'Ambiance']],
        ['Hall d’hôtel ou d’entreprise', 'Un point focal végétal qui donne une première impression forte, avec des plantes qui supportent l’intérieur.', ['Accueil', 'Image']],
        ['Plafond végétal', 'Une composition suspendue qui transforme un plafond en jardin. Un effet spectaculaire, pensé sur mesure.', ['Sur mesure', 'Spectaculaire']],
        ['Jardin ou patio', 'Une cour, un jardin de ville ou un patio composé de plusieurs étages de végétation pour apporter de l’ombre et de la fraîcheur.', ['Particuliers', 'Fraîcheur']]
      ],
      stepsTitle: 'Du lieu à une proposition végétale cohérente',
      steps: [
        ['Comprendre les usages', 'Nous échangeons sur les personnes qui utilisent l’espace, les circulations et l’ambiance recherchée.'],
        ['Étudier le lieu', 'Dimensions, lumière, contraintes d’accès, arrosage possible : nous relevons ce qui oriente les choix.'],
        ['Définir le projet', 'Composition, végétaux et étapes de réalisation sont précisés avec vous avant le démarrage.'],
        ['Réaliser et prévoir la suite', 'Installation des végétaux puis conseils d’entretien, ou prise en charge de l’entretien si vous le souhaitez.']
      ],
      tipsTitle: 'Questions avant de se lancer',
      tips: [
        ['Quand planter ?', 'Le début de la saison des pluies est un bon moment : les plantes s’installent plus facilement avec l’humidité naturelle. En intérieur, on peut installer à tout moment.'],
        ['Que prévoir pour l’arrosage ?', 'Penser dès le départ à un point d’eau accessible et, pour les grandes surfaces, à un arrosage adapté. Cela change le choix des végétaux.'],
        ['Peut-on aménager un petit espace ?', 'Oui, et c’est souvent là que l’impact est le plus fort. Une cour de quelques mètres carrés, un balcon ou une entrée peuvent devenir un vrai jardin.'],
        ['Comment préparer une demande ?', 'Quelques photos, les dimensions approximatives et l’usage du lieu suffisent pour commencer la discussion.']
      ],
      calloutTitle: 'Un espace à transformer ?',
      calloutText: 'Partagez quelques photos, les dimensions et l’usage du lieu : nous vous présentons une proposition végétale adaptée.',
      wa: 'Bonjour Botanico, j’ai un projet d’aménagement paysager.'
    },

    entretien: {
      title: 'Entretien d’espaces verts',
      short: 'Taille, arrosage, soins et suivi : confiez-nous vos jardins et vos plantes pour qu’ils restent beaux et en bonne santé, toute l’année et sans corvée.',
      tags: ['Taille', 'Arrosage', 'Suivi régulier'],
      image: 'img/plant-care-illustration.svg', photo: 'img/services/entretien.webp', imageAlt: 'Soins apportés aux plantes',
      gallery: 'img/plant-care-illustration.svg', galleryPhoto: 'img/services/entretien-2.webp', caption: 'Un entretien régulier garde un espace vert beau et sain.',
      intro: 'Un jardin se construit, puis se soigne. Un entretien régulier garde l’espace vivant et évite les mauvaises surprises.',
      storyTitle: 'La différence entre un beau jardin et un jardin qui dure.',
      story: [
        'Les plantes n’attendent pas qu’on ait le temps. Une branche qui gêne, un feuillage envahi de cochenilles, un arrosage oublié pendant une semaine de chaleur : de petits problèmes qui deviennent coûteux quand on les laisse s’installer. L’entretien régulier, c’est une paire d’yeux experte qui passe, observe et corrige avant que la situation se dégrade.',
        'Selon le lieu et les végétaux, une intervention comprend la taille et la mise en forme, le désherbage, le suivi de l’arrosage, la fertilisation, le traitement des parasites et le nettoyage des feuilles. Pendant l’harmattan, par exemple, le vent chargé de poussière ternit les feuillages : un rinçage et un arrosage adapté leur redonnent de l’éclat.',
        'Nous pouvons intervenir ponctuellement pour une remise en état, ou à un rythme régulier que nous définissons ensemble selon la surface et les plantes concernées. Vous gardez la main sur la fréquence et les priorités.'
      ],
      points: ['Taille et soins adaptés aux plantes présentes', 'Suivi de l’arrosage et de l’état de santé général', 'Interventions ponctuelles ou fréquence à définir ensemble'],
      factsTitle: 'Un entretien, c’est…',
      facts: [['Observer', 'Repérer tôt une feuille tachée, un insecte, une plante qui manque de lumière : c’est la moitié du travail.'], ['Tailler', 'Retirer le bois mort, guider la forme et favoriser une repousse dense et saine.'], ['Nourrir et protéger', 'Engrais adapté à la saison, paillage, traitement des parasites quand c’est nécessaire.']],
      ideasTitle: 'Ce que nous pouvons prendre en charge',
      ideasIntro: 'Les tâches courantes d’un entretien d’espaces verts. Nous définissons ensemble la liste et la fréquence selon votre lieu.',
      ideas: [
        ['Taille et mise en forme', 'Haies, arbustes et plantes en pot remis en forme, bois mort retiré, repousse stimulée.', ['Régulier']],
        ['Arrosage et suivi', 'Suivi de l’humidité selon la saison, ajustement de la fréquence, conseils pour une installation durable.', ['Saison']],
        ['Soins et traitements', 'Observation des parasites, nettoyage des feuilles, apport d’engrais au bon moment.', ['Santé']],
        ['Remise en état', 'Un jardin négligé ou des plantes fatiguées : un état des lieux puis un plan de remise en état.', ['Ponctuel']]
      ],
      stepsTitle: 'Un entretien organisé selon votre espace',
      steps: [
        ['Faire le point sur le lieu', 'Présentez les surfaces, les plantes et les difficultés que vous observez.'],
        ['Définir les priorités', 'Nous discutons des soins à prévoir et de leur fréquence selon les végétaux et vos besoins.'],
        ['Planifier le suivi', 'Intervention ponctuelle ou passage régulier : nous convenons du rythme avec vous.'],
        ['Ajuster dans le temps', 'La fréquence et les priorités se revoient avec les saisons et l’évolution des plantes.']
      ],
      tipsTitle: 'Questions fréquentes sur l’entretien',
      tips: [
        ['À quelle fréquence faut-il entretenir ?', 'Cela dépend de la surface, des plantes et de la saison. Un passage mensuel suffit parfois, d’autres espaces demandent un suivi plus rapproché en période de croissance.'],
        ['Et pour des plantes en intérieur ?', 'Les plantes de bureaux, de halls et de boutiques demandent aussi un suivi : arrosage, nettoyage, remplacement d’un sujet fatigué. Décrivez-nous votre lieu et vos plantes pour en discuter.'],
        ['Mon jardin est très négligé, est-ce trop tard ?', 'Rarement. Beaucoup de plantes repartent après une taille de remise en forme et un arrosage régulier. Un état des lieux permet de décider ce qui se garde et ce qui se remplace.'],
        ['Puis-je suivre moi-même une partie ?', 'Bien sûr. Nous vous donnons des repères simples (arrosage, taille légère) pour que vous gardiez la main sur le quotidien.']
      ],
      calloutTitle: 'Un jardin ou des plantes à entretenir ?',
      calloutText: 'Décrivez les végétaux concernés et le rythme de suivi que vous recherchez : nous vous proposons une organisation adaptée.',
      wa: 'Bonjour Botanico, je cherche un entretien d’espaces verts.'
    }
  };
  window.BTServiceOrder = ['interieur', 'exterieur', 'bonsai', 'terrarium', 'paysage', 'entretien'];
})();
