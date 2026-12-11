import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Article } from '../../core/models/article.model';

export interface HomeData {
  hero: Article[];
  essentiel: Article[];
  minutes: Article[];
  dernieres: Article[];
  hot: Article[];
}

const HOME_IDS = {
  hero: [23, 24],
  essentiel: [23, 25, 26, 27],
  minutes: [28, 29, 30],
  dernieres: [31, 32, 33],
  hot: [34, 35, 36, 37, 38],
};

/* ═══════════════════════════════════════════════════════════
   AUTEURS (centralisés pour éviter les doublons)
   ═══════════════════════════════════════════════════════════ */
const AUTEURS = {
  matar: {
    nom: 'Matar NIANG',
    role: 'Journaliste Économie & Afrique',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face'
  },
  gervais: {
    nom: 'Gervais WALLY',
    role: 'Journaliste Politique & Société',
    avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=150&h=150&fit=crop&crop=face'
  },
  saly: {
    nom: 'Saly BA',
    role: 'Journaliste Culture & Sport',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&h=150&fit=crop&crop=face'
  }
};

@Injectable({
  providedIn: 'root'
})
export class ArticleService {

  // 👇 TOUS les articles sont ici, centralisés
  private readonly allArticles: Article[] = [
    // ═══════════════ ÉCONOMIE ═══════════════
    {
      id: 1,
      titre: 'Inflation persistante : le pouvoir d’achat sous pression',
      resume: 'Malgré un ralentissement annoncé, les ménages ressentent toujours une forte hausse des prix sur les produits essentiels.',
      image: '/assets/images/inflation.png',
      contenu: `
        <p>La situation économique mondiale continue de peser sur le quotidien des ménages. Si les institutions internationales annoncent une légère décrue de l'inflation pour le second semestre, la réalité sur le terrain reste contrastée. Dans les marchés de Dakar comme dans les grandes surfaces, les prix affichés peinent à retrouver leur niveau d'avant-crise.</p>
        <p>Les produits de première nécessité, notamment l'alimentaire et l'énergie, enregistrent des hausses qui érodent directement le pouvoir d'achat. Le riz, l'huile et le sucre figurent parmi les produits les plus touchés, avec des augmentations qui dépassent parfois les 20 % sur un an.</p>
        <h3>Quelles solutions ?</h3>
        <p>Les économistes suggèrent une augmentation des salaires indexée sur l'inflation, ainsi qu'un contrôle plus strict des marges des distributeurs. Certains plaident également pour un renforcement des circuits courts et de la production locale, afin de réduire la dépendance aux importations.</p>
        <blockquote>« Sans mesure structurelle, la pression sur les ménages ne fera que s'accentuer », prévient un analyste du secteur.</blockquote>
        <p>Du côté des autorités, la priorité affichée reste la stabilité des prix des denrées de base, à travers des subventions ciblées et des opérations de régulation du marché.</p>
      `,
      categorie: { nom: 'Économie', slug: 'economie' },
      sousCategorie: 'Finance',
      date: '2026-10-16',
      datePublication: '2026-10-16',
      choixRedaction: true,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 2,
      titre: 'Marché de l’emploi : les secteurs qui recrutent en 2026',
      resume: 'Santé, numérique et transition écologique restent les moteurs du recrutement malgré un contexte économique incertain.',
      image: '/assets/images/emploi.jpg',
      contenu: `
        <p>Le marché du travail connaît une profonde mutation. La transition écologique crée de nouveaux besoins en compétences, tandis que le numérique continue d'absorber une part croissante des jeunes diplômés. Selon les dernières données disponibles, trois secteurs se démarquent nettement : la santé, le numérique et les énergies renouvelables.</p>
        <h3>Le numérique, moteur principal</h3>
        <p>Développeurs, data analysts, experts en cybersécurité : les profils techniques sont les plus recherchés. Les entreprises peinent parfois à recruter, ce qui tire les salaires vers le haut pour les candidats les plus qualifiés.</p>
        <h3>La santé sous tension</h3>
        <p>Le secteur de la santé recrute massivement, notamment dans les zones rurales. Infirmiers, sages-femmes et techniciens de laboratoire figurent parmi les profils les plus demandés.</p>
        <p>Les experts recommandent toutefois de renforcer la formation professionnelle pour réduire l'écart entre les compétences disponibles et les besoins du marché.</p>
      `,
      categorie: { nom: 'Économie', slug: 'economie' },
      sousCategorie: 'Emploi',
      date: '2026-10-16',
      datePublication: '2026-10-16',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 3,
      titre: 'Bourse régionale : une semaine marquée par la volatilité',
      resume: 'Les investisseurs restent prudents face aux annonces des banques centrales et aux tensions géopolitiques.',
      image: '/assets/images/bourse.jpg',
      contenu: `
        <p>La semaine boursière s'est achevée sur une note mitigée. Les indices régionaux ont oscillé entre gains et pertes, reflétant l'incertitude qui plane sur les marchés internationaux. Les investisseurs surveillent de près les décisions des banques centrales en matière de taux d'intérêt.</p>
        <p>Les valeurs bancaires et télécoms ont été les plus affectées, tandis que le secteur de l'agro-industrie a plutôt bien résisté. Les analystes appellent à la prudence dans un contexte où les tensions géopolitiques continuent de peser sur la confiance.</p>
        <h3>Perspectives</h3>
        <p>Pour les semaines à venir, les experts anticipent une volatilité persistante, avec des opportunités à saisir sur les valeurs défensives. La publication des résultats trimestriels sera déterminante pour orienter la tendance.</p>
      `,
      categorie: { nom: 'Économie', slug: 'economie' },
      sousCategorie: 'Finance',
      date: '2026-10-15',
      datePublication: '2026-10-15',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ AFRIQUE ═══════════════
    {
      id: 4,
      titre: 'Sommet de l’Union africaine : sécurité et commerce au menu',
      resume: 'Les chefs d’État réunis à Addis-Abeba tentent d’accélérer la mise en œuvre de la ZLECAf.',
      image: '/assets/images/sommet-ua.jpeg',
      contenu: `
        <p>Le sommet de l'Union africaine s'est ouvert ce matin à Addis-Abeba, en présence de nombreux chefs d'État et de gouvernement. Au programme : la paix et la sécurité sur le continent, mais surtout l'accélération de la mise en œuvre de la Zone de libre-échange continentale africaine (ZLECAf).</p>
        <p>Cette zone, qui regroupe plus de 1,3 milliard de consommateurs, représente un marché potentiel considérable. Cependant, sa mise en œuvre reste entravée par des barrières douanières, des infrastructures insuffisantes et des tensions politiques dans plusieurs régions.</p>
        <h3>Un appel à l'action</h3>
        <p>Plusieurs dirigeants ont appelé à un renforcement de la coopération régionale pour lever ces obstacles. « L'Afrique ne peut pas se développer sans une intégration économique réelle », a déclaré l'un des participants.</p>
        <p>Les discussions doivent se poursuivre demain avec un focus particulier sur la sécurité au Sahel et dans la Corne de l'Afrique.</p>
      `,
      categorie: { nom: 'Afrique', slug: 'afrique' },
      sousCategorie: 'Politique',
      date: '2026-10-15',
      datePublication: '2026-10-15',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 5,
      titre: 'Sahel : la coopération régionale à l’épreuve du terrain',
      resume: 'Les forces conjointes multiplient les opérations malgré des moyens logistiques limités.',
      image: '/assets/images/afrique-secu.jpg',
      contenu: `
        <p>La coopération militaire régionale au Sahel continue de faire face à des défis majeurs. Malgré la multiplication des opérations conjointes, les forces engagées peinent à contenir les groupes armés qui opèrent dans des zones vastes et difficiles d'accès.</p>
        <p>Les moyens logistiques limités, le manque de coordination et les rivalités entre États compliquent la tâche. Sur le terrain, les populations civiles continuent de payer le prix fort, avec des déplacements massifs et une insécurité croissante.</p>
        <h3>Vers un nouveau cadre ?</h3>
        <p>Des discussions sont en cours pour repenser le dispositif sécuritaire régional, avec un accent mis sur le renseignement et la formation des forces locales. Les experts estiment toutefois que sans solution politique durable, les efforts militaires resteront insuffisants.</p>
      `,
      categorie: { nom: 'Afrique', slug: 'afrique' },
      sousCategorie: 'Sécurité',
      date: '2026-10-14',
      datePublication: '2026-10-14',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 6,
      titre: 'Cacao : les cours mondiaux atteignent des sommets',
      resume: 'Les producteurs ouest-africains négocient âprement les prix face à une demande en hausse.',
      image: '/assets/images/cacao.jpeg',
      contenu: `
        <p>Les cours du cacao ont atteint des niveaux historiques sur les marchés internationaux, portés par une demande croissante et des récoltes inférieures aux prévisions. En Côte d'Ivoire et au Ghana, les deux premiers producteurs mondiaux, les négociations sur les prix bord champ sont particulièrement tendues.</p>
        <p>Les producteurs réclament une meilleure répartition de la valeur ajoutée, alors que les transformateurs et les chocolatiers enregistrent des marges confortables. « Il est temps que le prix payé au paysan reflète la réalité du marché », plaide un responsable d'une coopérative.</p>
        <h3>Un enjeu stratégique</h3>
        <p>Au-delà des prix, la question de la transformation locale reste centrale. Plusieurs pays de la région ont lancé des programmes pour développer l'industrie de transformation, afin de capter une plus grande part de la valeur.</p>
      `,
      categorie: { nom: 'Afrique', slug: 'afrique' },
      sousCategorie: 'Économie',
      date: '2026-10-13',
      datePublication: '2026-10-13',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ INTERNATIONALE ═══════════════
    {
      id: 7,
      titre: 'États-Unis : l’économie face au spectre d’un shutdown prolongé',
      resume: 'Les négociations budgétaires patinent, menaçant des milliers de fonctionnaires fédéraux.',
      image: '/assets/images/usa.jpeg',
      contenu: `
        <p>Les États-Unis se rapprochent dangereusement d'une paralysie budgétaire. Faute d'accord entre la Maison-Blanche et le Congrès, un shutdown prolongé pourrait intervenir dans les prochains jours, menaçant des milliers de fonctionnaires fédéraux et de nombreux services publics.</p>
        <p>Les négociations achoppent sur plusieurs points, notamment le financement de certains programmes sociaux et les dépenses militaires. Les deux camps se renvoient la responsabilité de l'impasse.</p>
        <h3>Conséquences économiques</h3>
        <p>Les économistes avertissent qu'un shutdown prolongé pourrait peser sur la croissance américaine et avoir des répercussions sur l'économie mondiale. Les marchés financiers ont déjà commencé à réagir, avec une hausse de la volatilité.</p>
      `,
      categorie: { nom: 'Internationale', slug: 'internationale' },
      sousCategorie: 'États-Unis',
      date: '2026-10-16',
      datePublication: '2026-10-16',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 8,
      titre: 'Europe : la question migratoire divise les Vingt-Sept',
      resume: 'Un sommet extraordinaire est convoqué pour tenter d’harmoniser les politiques d’accueil.',
      image: '/assets/images/euro.jpeg',
      contenu: `
        <p>La question migratoire continue de diviser les États membres de l'Union européenne. Face à des positions irréconciliables entre les pays du Sud, en première ligne, et ceux du Nord, plus réticents à accueillir, un sommet extraordinaire a été convoqué à Bruxelles.</p>
        <p>L'objectif est de tenter d'harmoniser les politiques d'accueil et de répartition des demandeurs d'asile. Mais les discussions s'annoncent difficiles, tant les intérêts nationaux divergent.</p>
        <h3>Un débat de fond</h3>
        <p>Au-delà de la répartition, c'est toute la politique migratoire européenne qui est en jeu : contrôle des frontières, coopération avec les pays d'origine et de transit, intégration des nouveaux arrivants. Les ONG appellent à une approche plus humaine et solidaire.</p>
      `,
      categorie: { nom: 'Internationale', slug: 'internationale' },
      sousCategorie: 'Europe',
      date: '2026-10-14',
      datePublication: '2026-10-14',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ POLITIQUE ═══════════════
    {
      id: 9,
      titre: 'Réforme constitutionnelle : le débat relancé',
      resume: 'La classe politique s’oppose sur le calendrier et le périmètre de la révision.',
      image: '/assets/images/politique.png',
      contenu: `
        <p>La réforme constitutionnelle refait surface dans le débat public. Le gouvernement a annoncé son intention de relancer le chantier, suscitant des réactions contrastées au sein de la classe politique et de la société civile.</p>
        <p>Les points de divergence portent principalement sur le calendrier et le périmètre de la révision. L'opposition dénonce une manœuvre visant à concentrer davantage de pouvoirs entre les mains de l'exécutif, tandis que la majorité plaide pour une modernisation des institutions.</p>
        <h3>Consultations en cours</h3>
        <p>Des consultations ont été engagées avec les différents acteurs : partis politiques, syndicats, organisations de la société civile. Les conclusions sont attendues dans les prochaines semaines.</p>
        <blockquote>« Une réforme constitutionnelle ne peut se faire sans un large consensus », insiste un constitutionnaliste.</blockquote>
      `,
      categorie: { nom: 'Politique', slug: 'politique' },
      sousCategorie: 'Institutions',
      date: '2026-10-15',
      datePublication: '2026-10-15',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 10,
      titre: 'Élections locales : les camps se préparent',
      resume: 'À quelques mois du scrutin, les formations politiques peaufinent leurs stratégies.',
      image: '/assets/images/elections.jpg',
      contenu: `
        <p>À quelques mois des élections locales, les formations politiques sont déjà en campagne. Les QG s'activent, les listes se constituent et les alliances se nouent, dans un contexte marqué par une forte attente des populations.</p>
        <p>Les enjeux sont considérables : gestion des collectivités, développement local, proximité avec les citoyens. Les électeurs attendent des candidats qu'ils répondent à leurs préoccupations quotidiennes : emploi, santé, éducation, infrastructures.</p>
        <h3>Une campagne sous haute surveillance</h3>
        <p>La société civile appelle à un scrutin transparent et apaisé. Les autorités ont promis de renforcer les moyens de l'organe chargé de superviser les élections.</p>
      `,
      categorie: { nom: 'Politique', slug: 'politique' },
      sousCategorie: 'Élections',
      date: '2026-10-12',
      datePublication: '2026-10-12',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ SOCIÉTÉ ═══════════════
    {
      id: 11,
      titre: 'Rentrée scolaire : les établissements sous tension',
      resume: 'Manque d’enseignants, classes surchargées et infrastructures dégradées dans plusieurs régions.',
      image: '/assets/images/education.jpg',
      contenu: `
        <p>La rentrée scolaire s'effectue dans des conditions difficiles dans plusieurs régions du pays. Manque d'enseignants, classes surchargées et infrastructures dégradées : les défis sont nombreux et les familles s'inquiètent pour la qualité de l'enseignement.</p>
        <p>Dans certaines zones rurales, des écoles comptent plus de 80 élèves par classe, rendant difficile tout suivi individualisé. Les enseignants, eux, réclament de meilleures conditions de travail et des salaires revalorisés.</p>
        <h3>Des solutions urgentes</h3>
        <p>Les syndicats d'enseignants appellent à un plan d'urgence pour recruter davantage de professeurs et réhabiliter les établissements les plus vétustes. Le ministère de l'Éducation promet des mesures dans les prochaines semaines.</p>
      `,
      categorie: { nom: 'Société', slug: 'societe' },
      sousCategorie: 'Éducation',
      date: '2026-10-16',
      datePublication: '2026-10-16',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 12,
      titre: 'Santé publique : la couverture vaccinale progresse',
      resume: 'Les campagnes de sensibilisation portent leurs fruits, mais des disparités subsistent.',
      image: '/assets/images/vaccination.jpg',
      contenu: `
        <p>Les efforts déployés ces dernières années pour améliorer la couverture vaccinale commencent à porter leurs fruits. Selon les derniers chiffres, le taux de vaccination des enfants a progressé dans plusieurs régions, grâce notamment aux campagnes de sensibilisation menées auprès des familles.</p>
        <p>Des disparités subsistent toutefois entre les zones urbaines et rurales, ainsi qu'entre les différents districts sanitaires. Les autorités sanitaires appellent à poursuivre les efforts pour atteindre les populations les plus isolées.</p>
        <h3>Le rôle des relais communautaires</h3>
        <p>Les relais communautaires jouent un rôle clé dans la sensibilisation des familles et l'organisation des séances de vaccination. Leur action est saluée par les partenaires internationaux, qui encouragent leur renforcement.</p>
      `,
      categorie: { nom: 'Société', slug: 'societe' },
      sousCategorie: 'Santé',
      date: '2026-10-13',
      datePublication: '2026-10-13',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ CULTURE ═══════════════
    {
      id: 13,
      titre: 'Festival international du film : une édition record',
      resume: 'Plus de 80 films projetés et une fréquentation en hausse de 30 % par rapport à 2025.',
      image: '/assets/images/mamebety.jpeg',
      contenu: `
        <p>Le Festival international du film a battu tous les records cette année. Avec plus de 80 films projetés et une fréquentation en hausse de 30 % par rapport à l'édition précédente, l'événement confirme son statut de rendez-vous incontournable du cinéma africain.</p>
        <p>Les projections ont attiré un public diversifié : cinéphiles, professionnels du secteur, mais aussi simples curieux venus découvrir des œuvres venues de tout le continent. Les débats et masterclass ont fait salle comble.</p>
        <h3>Une vitrine pour les talents</h3>
        <p>Le festival a également permis à de jeunes réalisateurs de se faire connaître. Plusieurs films présentés ont déjà attiré l'attention de distributeurs internationaux, ouvrant de nouvelles perspectives pour le cinéma africain.</p>
      `,
      categorie: { nom: 'Culture', slug: 'culture' },
      sousCategorie: 'Cinéma',
      date: '2026-10-12',
      datePublication: '2026-10-12',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 14,
      titre: 'Musique : la nouvelle scène africaine s’exporte',
      resume: 'Les artistes du continent enchaînent les tournées et les collaborations internationales.',
      image: '/assets/images/you.jpeg',
      contenu: `
        <p>La musique africaine connaît un succès croissant à l'international. Afrobeats, amapiano, mbalax : les sons du continent s'exportent et conquièrent de nouveaux publics, portés par les plateformes de streaming et les réseaux sociaux.</p>
        <p>Les artistes africains enchaînent les tournées et les collaborations avec des stars internationales. Les maisons de disques se bousculent pour signer les nouveaux talents, tandis que les festivals européens et américains leur ouvrent grand leurs portes.</p>
        <h3>Un secteur en pleine structuration</h3>
        <p>Malgré cet essor, le secteur musical africain reste confronté à des défis : protection des droits d'auteur, accès au financement, professionnalisation des métiers. Les acteurs du secteur appellent à des politiques publiques plus favorables.</p>
      `,
      categorie: { nom: 'Culture', slug: 'culture' },
      sousCategorie: 'Musique',
      date: '2026-10-10',
      datePublication: '2026-10-10',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ SPORT ═══════════════
    {
      id: 15,
      titre: 'Lutte : les champions se préparent pour la saison',
      resume: 'Les écuries rivalisent d’intensité à l’approche des grands tournois nationaux.',
      image: '/assets/images/franc.jpeg',
      contenu: `
        <p>À l'approche des grands tournois nationaux, les écuries de lutte redoublent d'intensité dans leur préparation. Les champions s'entraînent d'arrache-pied, sous le regard exigeant des entraîneurs et des supporters.</p>
        <p>La lutte occupe une place particulière dans le cœur des populations. Chaque combat est un événement, suivi avec passion dans les quartiers et les villages. Les écuries rivalisent d'ingéniosité pour attirer les meilleurs talents et les préparer aux grandes échéances.</p>
        <h3>Une préparation rigoureuse</h3>
        <p>Au-delà de la préparation physique, les lutteurs suivent un entraînement mental intense. La dimension spirituelle et rituelle reste également importante, perpétuant une tradition ancestrale.</p>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Lutte',
      date: '2026-10-14',
      datePublication: '2026-10-14',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 16,
      titre: 'Football : le championnat reprend ses droits',
      resume: 'Les cadors entament la saison avec des effectifs renforcés et des ambitions affichées.',
      image: '/assets/images/foot.jpg',
      contenu: `
        <p>Le championnat de football reprend ses droits ce week-end, avec son lot d'ambitions et de promesses. Les cadors ont profité de l'intersaison pour renforcer leurs effectifs, tandis que les promus espèrent créer la surprise.</p>
        <p>Les supporters attendent avec impatience le coup d'envoi. Les stades devraient faire le plein dès la première journée, confirmant l'engouement populaire pour le football.</p>
        <h3>Les favoris</h3>
        <p>Comme chaque saison, plusieurs équipes se positionnent comme favorites. Mais la concurrence s'annonce rude, et les surprises pourraient bien être au rendez-vous. Les entraîneurs appellent à la prudence et insistent sur la régularité.</p>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Football',
      date: '2026-10-11',
      datePublication: '2026-10-11',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 17,
      titre: 'Basket : la sélection nationale vise le podium',
      resume: 'Après une préparation intense, le groupe affiche une confiance mesurée mais réelle.',
      image: '/assets/images/basket.jpeg',
      contenu: `
        <p>La sélection nationale de basket affiche ses ambitions : monter sur le podium lors de la prochaine compétition continentale. Après une préparation intense, le groupe affiche une confiance mesurée mais réelle.</p>
        <p>Le sélectionneur a mis l'accent sur la cohésion et la discipline tactique. Les joueurs, issus de clubs nationaux et de championnats étrangers, ont appris à jouer ensemble lors des stages de préparation.</p>
        <h3>Un groupe soudé</h3>
        <p>Au-delà des individualités, c'est la force du collectif qui impressionne. Les cadres assument leur rôle de leaders, tandis que les jeunes apportent leur fraîcheur et leur enthousiasme.</p>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Basket',
      date: '2026-10-09',
      datePublication: '2026-10-09',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ FAITS DIVERS ═══════════════
    {
      id: 18,
      titre: 'Xalass : un fait divers qui secoue le quartier',
      resume: 'Les autorités enquêtent sur les circonstances exactes de l’incident survenu ce week-end.',
      image: '/assets/images/route.jpeg',
      contenu: `
        <p>Le quartier de Xalass est sous le choc après l'incident survenu ce week-end. Les autorités enquêtent pour déterminer les circonstances exactes des faits, qui ont suscité une vive émotion parmi les habitants.</p>
        <p>Selon les premiers éléments, l'incident se serait produit en fin de journée. Les secours sont intervenus rapidement, mais le bilan reste lourd. Les forces de l'ordre ont ouvert une enquête pour faire toute la lumière sur cette affaire.</p>
        <h3>Appel au calme</h3>
        <p>Les autorités locales appellent au calme et à la coopération avec les enquêteurs. Des dispositifs d'accompagnement ont été mis en place pour soutenir les personnes affectées.</p>
      `,
      categorie: { nom: 'Faits divers', slug: 'faits-divers' },
      sousCategorie: 'Enquête',
      date: '2026-10-13',
      datePublication: '2026-10-13',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 19,
      titre: 'Accident sur la route nationale : le trafic perturbé',
      resume: 'Les secours sont intervenus rapidement, mais la circulation reste difficile dans les deux sens.',
      image: '/assets/images/accident.jpeg',
      contenu: `
        <p>Un accident survenu sur la route nationale a perturbé la circulation pendant plusieurs heures. Les secours sont intervenus rapidement pour prendre en charge les blessés et sécuriser la zone.</p>
        <p>La circulation reste difficile dans les deux sens, et les automobilistes sont invités à emprunter des itinéraires alternatifs. Les autorités ont ouvert une enquête pour déterminer les causes de l'accident.</p>
        <h3>Appel à la prudence</h3>
        <p>Les autorités rappellent l'importance du respect du code de la route et appellent à la prudence, notamment en cette période de forte circulation.</p>
      `,
      categorie: { nom: 'Faits divers', slug: 'faits-divers' },
      sousCategorie: 'Route',
      date: '2026-10-11',
      datePublication: '2026-10-11',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ TECH & SCIENCE ═══════════════
    {
      id: 20,
      titre: 'Intelligence artificielle : l’Afrique accélère sa stratégie',
      resume: 'Plusieurs pays lancent des programmes nationaux pour former et attirer les talents du numérique.',
      image: '/assets/images/ia.jpeg',
      contenu: `
        <p>L'intelligence artificielle constitue désormais un enjeu stratégique majeur pour les pays africains. Plusieurs États ont lancé des programmes nationaux visant à former les talents, attirer les investissements et développer des applications adaptées aux réalités locales.</p>
        <p>Des centres de recherche et des incubateurs voient le jour, tandis que les universités intègrent l'IA dans leurs cursus. L'objectif est de ne pas rester à la traîne dans cette révolution technologique mondiale.</p>
        <h3>Des applications concrètes</h3>
        <p>Au-delà de la recherche, l'IA trouve des applications concrètes dans des secteurs comme la santé, l'agriculture ou l'éducation. Des start-up développent des solutions innovantes, souvent adaptées aux contraintes locales.</p>
        <blockquote>« L'Afrique a une carte à jouer dans l'IA, à condition de miser sur la formation et la recherche », estime un spécialiste.</blockquote>
      `,
      categorie: { nom: 'Tech & Science', slug: 'tech-science' },
      sousCategorie: 'Intelligence artificielle',
      date: '2026-10-16',
      datePublication: '2026-10-16',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 21,
      titre: 'Espace : une nouvelle mission d’observation lancée',
      resume: 'Le satellite doit améliorer le suivi des ressources en eau et des zones arides.',
      image: '/assets/images/espace.jpeg',
      contenu: `
        <p>Une nouvelle mission d'observation de la Terre a été lancée avec succès. Le satellite embarqué doit permettre d'améliorer le suivi des ressources en eau et des zones arides, des enjeux cruciaux pour de nombreux pays africains.</p>
        <p>Les données recueillies permettront de mieux comprendre les dynamiques climatiques et d'orienter les politiques de gestion des ressources naturelles. Les chercheurs saluent une avancée importante pour la science et le développement durable.</p>
        <h3>Une coopération internationale</h3>
        <p>La mission est le fruit d'une coopération entre plusieurs pays et agences spatiales. Elle illustre l'importance de la collaboration scientifique pour relever les défis globaux.</p>
      `,
      categorie: { nom: 'Tech & Science', slug: 'tech-science' },
      sousCategorie: 'Espace',
      date: '2026-10-10',
      datePublication: '2026-10-10',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 22,
      titre: 'Cybersécurité : les entreprises face à la recrudescence des attaques',
      resume: 'Les experts appellent à renforcer la formation des équipes et la surveillance des réseaux.',
      image: '/assets/images/secu.jpeg',
      contenu: `
        <p>Les attaques informatiques se multiplient et ciblent de plus en plus les entreprises, quelle que soit leur taille. Face à cette recrudescence, les experts appellent à renforcer la formation des équipes et la surveillance des réseaux.</p>
        <p>Les rançongiciels, le phishing et les intrusions dans les systèmes constituent les menaces les plus courantes. Les conséquences peuvent être lourdes : pertes financières, atteinte à la réputation, fuite de données sensibles.</p>
        <h3>Une prise de conscience nécessaire</h3>
        <p>Si les grandes entreprises ont souvent les moyens de se protéger, les PME restent vulnérables. Les experts recommandent une approche préventive, fondée sur la sensibilisation et la mise en place de bonnes pratiques.</p>
      `,
      categorie: { nom: 'Tech & Science', slug: 'tech-science' },
      sousCategorie: 'Cybersécurité',
      date: '2026-10-08',
      datePublication: '2026-10-08',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ HOME : HERO / ESSENTIEL DU JOUR ═══════════════
    {
      id: 23,
      titre: 'Réforme économique majeure',
      resume: 'Le gouvernement dévoile un plan de réformes destiné à relancer la croissance et l’investissement.',
      image: 'https://picsum.photos/seed/pol/1200/600',
      contenu: `
        <p>Le gouvernement a dévoilé ce matin un vaste plan de réformes économiques destiné à relancer la croissance et à stimuler l'investissement. Présenté en conseil des ministres, le dispositif s'articule autour de plusieurs axes prioritaires.</p>
        <p>Parmi les mesures phares figurent la simplification des procédures administratives pour les entreprises, la réduction de certains prélèvements et la mise en place d'incitations fiscales pour les investisseurs. Le gouvernement entend ainsi améliorer le climat des affaires et attirer davantage de capitaux.</p>
        <h3>Un plan ambitieux</h3>
        <p>Le plan prévoit également des investissements massifs dans les infrastructures et la formation professionnelle. L'objectif affiché est de créer des emplois et de soutenir la croissance sur le long terme.</p>
        <blockquote>« Ces réformes sont nécessaires pour transformer durablement notre économie », a déclaré un membre du gouvernement.</blockquote>
        <p>Les opposants dénoncent toutefois un manque de concertation et s'interrogent sur le financement des mesures annoncées.</p>
      `,
      categorie: { nom: 'Politique', slug: 'politique' },
      sousCategorie: 'Économie',
      date: '2026-12-11',
      datePublication: '2026-12-11',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 24,
      titre: 'Le Sénégal mise sur l\'intelligence artificielle',
      resume: 'Une stratégie nationale pour former les talents et attirer les investissements du numérique.',
      image: 'https://picsum.photos/seed/tech/1200/600',
      contenu: `
        <p>Le Sénégal veut faire de l'intelligence artificielle un levier de développement. Le pays a dévoilé une stratégie nationale ambitieuse, qui vise à former les talents, attirer les investissements et développer des usages concrets de l'IA.</p>
        <p>Le plan prévoit la création de centres de formation et de recherche, ainsi que des partenariats avec des entreprises technologiques internationales. L'objectif est de positionner le pays comme un hub régional de l'IA.</p>
        <h3>Des applications dans tous les secteurs</h3>
        <p>L'IA devrait trouver des applications dans la santé, l'agriculture, l'éducation ou encore la gestion urbaine. Des projets pilotes sont déjà en cours, portés par des start-up locales.</p>
        <blockquote>« L'IA peut nous aider à résoudre des problèmes concrets, à condition de miser sur la formation », souligne un expert.</blockquote>
      `,
      categorie: { nom: 'Tech & Science', slug: 'tech-science' },
      sousCategorie: 'Intelligence artificielle',
      date: '2026-12-11',
      datePublication: '2026-12-11',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 25,
      titre: 'Finale historique',
      resume: 'Une finale d’anthologie qui restera dans les mémoires des supporters.',
      image: 'https://picsum.photos/seed/caf/1200/600',
      contenu: `
        <p>La finale de cette compétition restera dans les mémoires. Au terme d'un match intense et indécis jusqu'au bout, les supporters ont assisté à une rencontre d'anthologie, marquée par des retournements de situation et un suspense haletant.</p>
        <p>Les deux équipes ont livré une bataille acharnée, avec des occasions de part et d'autre. Le public, venu en masse, a vibré au rythme des actions et des buts.</p>
        <h3>Un moment de communion</h3>
        <p>Au-delà du résultat, cette finale a été un moment de communion et de ferveur populaire. Les supporters des deux camps ont salué la qualité du spectacle et l'engagement des joueurs.</p>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Football',
      date: '2026-12-10',
      datePublication: '2026-12-10',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 26,
      titre: 'CAN 2025 : Le Sénégal sacré face au Maroc',
      resume: 'Les Lions décrochent le titre au terme d’une finale intense.',
      image: 'https://picsum.photos/seed/win/1200/600',
      contenu: `
        <p>Le Sénégal a décroché le titre de champion d'Afrique au terme d'une finale intense face au Maroc. Les Lions ont fait preuve de détermination et de solidarité pour venir à bout d'un adversaire redoutable.</p>
        <p>Le match a été disputé, avec des occasions de part et d'autre. Mais ce sont finalement les Sénégalais qui ont su faire la différence, portés par un public en fusion.</p>
        <h3>Une victoire historique</h3>
        <p>Cette victoire est saluée par tout un peuple. Les joueurs ont été acclamés à leur retour au pays, où des scènes de liesse ont eu lieu dans les rues.</p>
        <blockquote>« C'est une immense fierté pour tout le Sénégal », a déclaré le sélectionneur.</blockquote>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Football',
      date: '2026-12-10',
      datePublication: '2026-12-10',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 27,
      titre: 'Lutte sénégalaise : prêt pour un nouveau combat',
      resume: 'Reportage dans les coulisses de la préparation avant le grand affrontement.',
      image: 'https://picsum.photos/seed/lutte/1200/600',
      contenu: `
        <p>À quelques jours du grand affrontement, les lutteurs sénégalais sont entrés dans la dernière phase de leur préparation. Reportage dans les coulisses, au plus près des écuries et des athlètes.</p>
        <p>Entre séances d'entraînement intensives, préparation mentale et rituels traditionnels, les champions se préparent avec sérieux et détermination. L'enjeu est de taille : la victoire, mais aussi l'honneur de l'écurie et le soutien des supporters.</p>
        <h3>Une ferveur populaire</h3>
        <p>La lutte occupe une place particulière dans la culture sénégalaise. Chaque combat est un événement, suivi avec passion dans tout le pays. Les écuries rivalisent d'ingéniosité pour préparer leurs champions.</p>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Lutte',
      date: '2026-12-09',
      datePublication: '2026-12-09',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: 'video' as any, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ HOME : LES MINUTES XAMLÉ ═══════════════
    {
      id: 28,
      titre: 'Interview – Thierno Samassa : parcours spirituel et héritage d’un guide respecté',
      resume: 'Un entretien sur un parcours spirituel et l’héritage transmis aux nouvelles générations.',
      image: '/assets/images/thierno.jpg',
      contenu: `
        <p><strong>Comment décririez-vous votre parcours spirituel ?</strong></p>
        <p>Mon parcours a été jalonné de rencontres et d'apprentissages. Très tôt, j'ai été bercé par la foi et la tradition familiale. Mais c'est au fil des années, et au contact de mes maîtres, que j'ai véritablement approfondi ma compréhension de la spiritualité.</p>
        <p><strong>Quel héritage souhaitez-vous transmettre aux nouvelles générations ?</strong></p>
        <p>Je souhaite transmettre des valeurs : le respect, la patience, la solidarité. La spiritualité n'est pas un repli sur soi, c'est une ouverture aux autres. J'encourage les jeunes à s'instruire, à cultiver la paix intérieure et à être utiles à leur communauté.</p>
        <h3>Un guide respecté</h3>
        <p>Reconnu pour sa sagesse et son humilité, Thierno Samassa est une figure respectée. Son enseignement, fondé sur le dialogue et la tolérance, attire de nombreux fidèles et sympathisants.</p>
        <blockquote>« La foi véritable se manifeste dans les actes, pas seulement dans les paroles », confie-t-il.</blockquote>
      `,
      categorie: { nom: 'Société', slug: 'societe' },
      sousCategorie: 'Interview',
      date: '2026-12-08',
      datePublication: '2026-12-08',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 29,
      titre: 'Analyse - Santé mentale au Sénégal : briser le silence et les tabous',
      resume: 'Un état des lieux de la prise en charge et de la perception des troubles psychiques.',
      image: '/assets/images/sante-mentale.png',
      contenu: `
        <p>La santé mentale reste un sujet tabou au Sénégal. Pourtant, les troubles psychiques touchent une part importante de la population, sans que les personnes concernées osent toujours en parler ou consulter.</p>
        <p>Les structures de prise en charge sont insuffisantes, notamment en dehors des grandes villes. Les professionnels de santé mentale sont peu nombreux, et les moyens matériels limités.</p>
        <h3>Briser le silence</h3>
        <p>Des associations et des professionnels se mobilisent pour sensibiliser le public et lutter contre la stigmatisation. L'objectif est de faire de la santé mentale une priorité de santé publique, au même titre que les autres maladies.</p>
        <blockquote>« Il faut parler de santé mentale sans honte, comme on parle de santé physique », insiste un psychiatre.</blockquote>
        <p>Les experts appellent à renforcer la formation des professionnels et à développer des services de proximité accessibles à tous.</p>
      `,
      categorie: { nom: 'Société', slug: 'societe' },
      sousCategorie: 'Santé',
      date: '2026-12-07',
      datePublication: '2026-12-07',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 30,
      titre: 'Interview – Foncier au Sénégal : comprendre les causes d’un conflit permanent',
      resume: 'Les causes des litiges fonciers et les pistes pour les apaiser.',
      image: '/assets/images/foncier.jpg',
      contenu: `
        <p><strong>Pourquoi les conflits fonciers sont-ils si fréquents au Sénégal ?</strong></p>
        <p>Les causes sont multiples. Il y a d'abord la coexistence de plusieurs régimes fonciers : le droit coutumier et le droit moderne. Cette dualité crée des confusions et des conflits. Il y a aussi la pression démographique, l'urbanisation rapide et la spéculation foncière.</p>
        <p><strong>Quelles solutions préconisez-vous ?</strong></p>
        <p>Il faut d'abord une meilleure information des populations sur leurs droits. Ensuite, il faut renforcer les mécanismes de prévention et de règlement des litiges, avec des instances de médiation accessibles. Enfin, il faut une volonté politique forte pour clarifier le cadre juridique.</p>
        <h3>Un enjeu de société</h3>
        <p>Les conflits fonciers ont des conséquences graves : pertes de terres, tensions sociales, blocage de projets. Leur résolution est un enjeu majeur pour la paix et le développement.</p>
        <blockquote>« Le foncier est au cœur des préoccupations des Sénégalais », rappelle notre interlocuteur.</blockquote>
      `,
      categorie: { nom: 'Société', slug: 'societe' },
      sousCategorie: 'Interview',
      date: '2026-12-06',
      datePublication: '2026-12-06',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ HOME : DERNIÈRES ACTUALITÉS ═══════════════
    {
      id: 31,
      titre: 'Économie : la croissance africaine en hausse',
      resume: 'Les prévisions de croissance du continent sont revues à la hausse pour l’année à venir.',
      image: '/assets/images/eco-afrique.jpg',
      contenu: `
        <p>Les prévisions de croissance du continent africain ont été revues à la hausse pour l'année à venir. Selon les dernières estimations, plusieurs pays devraient enregistrer des performances supérieures aux attentes, portées par la demande intérieure et les investissements.</p>
        <p>Les secteurs des services, de l'agro-industrie et des télécommunications devraient être les principaux moteurs de cette croissance. Les réformes engagées dans plusieurs pays commencent également à porter leurs fruits.</p>
        <h3>Des défis persistants</h3>
        <p>Malgré ces perspectives encourageantes, des défis subsistent : endettement, inflation, dépendance aux matières premières. Les économistes appellent à des politiques prudentes et à la diversification des économies.</p>
      `,
      categorie: { nom: 'Économie', slug: 'economie' },
      sousCategorie: 'Croissance',
      date: '2026-12-11',
      datePublication: '2026-12-11',
      choixRedaction: false,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 32,
      titre: 'Culture : le festival de Dakar bat son plein',
      resume: 'Concerts, expositions et projections animent la capitale tout au long de la semaine.',
      image: '/assets/images/festival-dakar.jpeg',
      contenu: `
        <p>Le festival de Dakar bat son plein. Concerts, expositions, projections et spectacles animent la capitale tout au long de la semaine, attirant un public nombreux et diversifié.</p>
        <p>L'événement met à l'honneur la créativité africaine dans toute sa diversité. Les artistes, venus de tout le continent et d'ailleurs, se produisent sur les différentes scènes installées dans la ville.</p>
        <h3>Un rendez-vous incontournable</h3>
        <p>Au fil des années, le festival de Dakar s'est imposé comme un rendez-vous incontournable de la scène culturelle africaine. Il contribue également au dynamisme économique et touristique de la capitale.</p>
      `,
      categorie: { nom: 'Culture', slug: 'culture' },
      sousCategorie: 'Festival',
      date: '2026-12-11',
      datePublication: '2026-12-11',
      choixRedaction: false,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 33,
      titre: 'Politique : nouveaux enjeux diplomatiques',
      resume: 'Les chancelleries se mobilisent autour de dossiers régionaux sensibles.',
      image: '/assets/images/enjeu.jpeg',
      contenu: `
        <p>Les chancelleries se mobilisent autour de plusieurs dossiers régionaux sensibles. Entre sécurité, commerce et coopération, les enjeux diplomatiques sont nombreux et les positions parfois divergentes.</p>
        <p>Les récentes rencontres entre responsables politiques témoignent d'une volonté de dialogue et de concertation. Mais les défis restent considérables, notamment en matière de sécurité régionale et de gestion des flux migratoires.</p>
        <h3>Une diplomatie active</h3>
        <p>Le pays entend jouer un rôle actif sur la scène régionale et internationale. Plusieurs initiatives sont en cours pour renforcer les partenariats et promouvoir une coopération équilibrée.</p>
      `,
      categorie: { nom: 'Politique', slug: 'politique' },
      sousCategorie: 'Diplomatie',
      date: '2026-12-10',
      datePublication: '2026-12-10',
      choixRedaction: false,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },

    // ═══════════════ HOME : CHOIX DE LA RÉDACTION ═══════════════
    {
      id: 34,
      titre: 'Le prix du carburant ajusté à la pompe',
      resume: 'Les nouveaux tarifs entrent en vigueur dès aujourd’hui dans les stations-service.',
      image: '/assets/images/article-placeholder.jpg',
      contenu: `
        <p>Les nouveaux tarifs du carburant sont entrés en vigueur dès aujourd'hui dans les stations-service. Cette ajustement, annoncé la semaine dernière, reflète l'évolution des cours mondiaux du pétrole.</p>
        <p>Les automobilistes et les transporteurs prennent acte de cette hausse, qui devrait avoir des répercussions sur les coûts de transport et, par ricochet, sur les prix de certains produits.</p>
        <h3>Des mesures d'accompagnement</h3>
        <p>Le gouvernement a annoncé des mesures d'accompagnement pour les secteurs les plus affectés, notamment le transport public. Les modalités précises doivent être précisées dans les prochains jours.</p>
      `,
      categorie: { nom: 'Économie', slug: 'economie' },
      sousCategorie: 'Énergie',
      date: '2026-12-11',
      datePublication: '2026-12-11',
      choixRedaction: true,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 35,
      titre: 'Nomination surprise au ministère de l\'Éducation',
      resume: 'Un nouveau responsable est nommé à la tête du ministère.',
      image: '/assets/images/article-placeholder.jpg',
      contenu: `
        <p>Une nomination surprise a été annoncée à la tête du ministère de l'Éducation. Le nouveau responsable, jusqu'ici peu connu du grand public, hérite d'un dossier complexe, marqué par de nombreux défis.</p>
        <p>Sa nomination suscite des réactions contrastées. Certains saluent un profil technique et expérimenté, d'autres s'interrogent sur sa capacité à mener les réformes nécessaires.</p>
        <h3>Les chantiers qui l'attendent</h3>
        <p>Parmi les priorités figurent l'amélioration des conditions d'enseignement, la formation des enseignants et la réhabilitation des infrastructures scolaires. Les attentes sont élevées.</p>
      `,
      categorie: { nom: 'Politique', slug: 'politique' },
      sousCategorie: 'Gouvernement',
      date: '2026-12-11',
      datePublication: '2026-12-11',
      choixRedaction: true,
      auteur: AUTEURS.gervais,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 36,
      titre: 'Dakar accueille le sommet sur le climat la semaine prochaine',
      resume: 'Délégations et experts sont attendus pour une série de rencontres sur le climat.',
      image: '/assets/images/article-placeholder.jpg',
      contenu: `
        <p>Dakar accueillera la semaine prochaine un sommet international consacré au climat. Délégations et experts sont attendus pour une série de rencontres et d'ateliers sur les enjeux climatiques.</p>
        <p>Au menu des discussions : adaptation au changement climatique, financement des projets verts, transition énergétique. Les pays africains entendent faire entendre leur voix et plaider pour un soutien accru.</p>
        <h3>Un enjeu crucial</h3>
        <p>Le continent africain est particulièrement vulnérable aux effets du changement climatique, alors qu'il contribue le moins aux émissions mondiales de gaz à effet de serre. Les attentes sont donc fortes.</p>
      `,
      categorie: { nom: 'Société', slug: 'societe' },
      sousCategorie: 'Environnement',
      date: '2026-12-10',
      datePublication: '2026-12-10',
      choixRedaction: true,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 37,
      titre: 'L\'équipe nationale dévoile sa nouvelle liste',
      resume: 'Le sélectionneur annonce les joueurs retenus pour les prochaines échéances.',
      image: '/assets/images/article-placeholder.jpg',
      contenu: `
        <p>Le sélectionneur de l'équipe nationale a dévoilé la liste des joueurs retenus pour les prochaines échéances. Une liste marquée par quelques surprises et le retour de cadres expérimentés.</p>
        <p>Les supporters scrutent les choix du sélectionneur, qui doit composer avec les blessures, les absences et la concurrence à certains postes. L'objectif est de constituer un groupe compétitif et soudé.</p>
        <h3>Les ambitions</h3>
        <p>Les prochaines rencontres revêtent une importance particulière. L'équipe nationale entend bien défendre ses chances et poursuivre sa progression.</p>
      `,
      categorie: { nom: 'Sport', slug: 'sport' },
      sousCategorie: 'Football',
      date: '2026-12-10',
      datePublication: '2026-12-10',
      choixRedaction: true,
      auteur: AUTEURS.saly,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
    {
      id: 38,
      titre: 'Hausse des exportations de poisson ce trimestre',
      resume: 'Le secteur de la pêche enregistre une progression notable de ses ventes à l’étranger.',
      image: '/assets/images/article-placeholder.jpg',
      contenu: `
        <p>Le secteur de la pêche enregistre une progression notable de ses ventes à l'étranger ce trimestre. Une performance saluée par les professionnels, qui appellent toutefois à la vigilance sur la gestion des ressources halieutiques.</p>
        <p>Les exportations de poisson, notamment de thon et de sardinelle, ont augmenté par rapport à la même période l'année dernière. La demande internationale reste forte, tirée par plusieurs marchés.</p>
        <h3>Un équilibre à trouver</h3>
        <p>Si cette hausse est une bonne nouvelle pour l'économie, les experts rappellent la nécessité de préserver les stocks de poissons et de lutter contre la pêche illégale. Un développement durable du secteur est indispensable.</p>
      `,
      categorie: { nom: 'Économie', slug: 'economie' },
      sousCategorie: 'Pêche',
      date: '2026-12-09',
      datePublication: '2026-12-09',
      choixRedaction: true,
      auteur: AUTEURS.matar,
      priorite: null, format: null, createdAt: '', updatedAt: '', publishedAt: ''
    },
  ];

  constructor() { }

  /** Récupère un article par son ID (pour la page article) */
  getArticleById(id: number): Observable<Article | undefined> {
    return of(this.allArticles.find(a => a.id === id)).pipe(delay(300));
  }

  /** Récupère tous les articles d'une catégorie (pour la page catégorie) */
  getArticlesByCategory(slug: string): Observable<Article[]> {
    const filtered = this.allArticles.filter(article => this.getArticleCategorySlug(article) === slug);
    return of(filtered).pipe(delay(300));
  }

  /** Toutes les sections de la home en un seul appel */
  getHomeData(): Observable<HomeData> {
    return of({
      hero: this.byIds(HOME_IDS.hero),
      essentiel: this.byIds(HOME_IDS.essentiel),
      minutes: this.byIds(HOME_IDS.minutes),
      dernieres: this.byIds(HOME_IDS.dernieres),
      hot: this.byIds(HOME_IDS.hot),
    }).pipe(delay(300));
  }

  private byIds(ids: number[]): Article[] {
    return ids
      .map(id => this.allArticles.find(a => a.id === id))
      .filter((a): a is Article => !!a);
  }

  /** Logique utilitaire pour extraire le slug proprement */
  private getArticleCategorySlug(article: Article): string {
    const category = article.categorie;
    if (typeof category === 'string') {
      return category.toLowerCase().replace(/\s+/g, '-');
    }
    const slug = category?.slug;
    if (slug) return String(slug).toLowerCase();
    const name = category?.nom ?? (category as any)?.libelle ?? (category as any)?.titre ?? '';
    return String(name)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, '-');
  }
}
