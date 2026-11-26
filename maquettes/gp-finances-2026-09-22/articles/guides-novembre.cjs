'use strict';
/* Guides pratiques (fin novembre 2026) : transfert de PER, fiscalité des retraits d'assurance-vie, droit à l'oubli.
   Sujets peu ou pas traités par les articles existants, qui ne sont pas modifiés. Publiés le 26 novembre 2026. */
module.exports = [
{
  slug: 'transferer-per-perp-madelin-frais-delais',
  service: 'per',
  published: true,
  title: 'Transférer son PER, son Perp ou son contrat Madelin : frais, délais et pièges à éviter',
  seoTitle: 'Transfert de PER, Perp ou Madelin : frais et délais',
  description: 'Changer de PER ou y transférer un ancien Perp, Madelin ou article 83 : frais plafonnés, délais légaux, et les points à vérifier avant de signer.',
  readMinutes: 6,
  updated: '2026-11-26',
  intro: 'Un PER aux frais élevés ou aux supports peu performants n’est pas une fatalité : la loi permet de le transférer vers un autre PER, chez un autre assureur. Les anciens produits d’épargne retraite (Perp, contrat Madelin, article 83…) peuvent eux aussi rejoindre un PER. Voici ce que cela coûte, combien de temps cela prend, et ce qu’il faut vérifier avant.',
  sections: [
    { h2: 'Ce que l’on peut transférer', html: `
<p>Deux situations se présentent :</p>
<ul>
<li><strong>Un PER vers un autre PER</strong> : votre épargne change de contrat, et souvent d’assureur, sans être imposée au passage. Ce n’est pas un retrait.</li>
<li><strong>Un ancien produit vers un PER individuel</strong> : les produits d’épargne retraite qui existaient avant le 1er octobre 2019 peuvent être transférés. Il s’agit du <strong>Perp</strong>, du <strong>contrat Madelin</strong>, de la <strong>Préfon</strong>, du <strong>Perco</strong>, du <strong>Corem</strong>, du <strong>CRH</strong> et du <strong>contrat article 83</strong>.</li>
</ul>
<div class="art-callout"><strong>À savoir :</strong> une assurance-vie ne se transfère pas vers un PER. Il faut faire un retrait sur l’assurance-vie, puis un versement sur le PER, avec la fiscalité de chacune de ces opérations.</div>` },
    { h2: 'Combien ça coûte', html: `
<table class="local-table local-table-small"><thead><tr><th>Transfert</th><th>Frais maximum</th></tr></thead><tbody>
<tr><td>PER individuel détenu depuis au moins 5 ans</td><td>Gratuit</td></tr>
<tr><td>PER individuel détenu depuis moins de 5 ans</td><td>1 % de l’épargne accumulée</td></tr>
<tr><td>Ancien produit (Perp, Madelin…) détenu depuis moins de 10 ans</td><td>5 % de l’épargne accumulée</td></tr>
</tbody></table>
<p>Le transfert d’un PER est aussi gratuit lorsqu’il intervient après l’échéance du plan. Ces montants sont des plafonds : certains assureurs pratiquent des frais plus bas, voire nuls.</p>
<p><strong>Exemple</strong> : 30 000 € sur un PER ouvert il y a 3 ans. Le transfert peut coûter au plus 300 €. Si les frais de gestion du nouveau contrat sont inférieurs de 0,5 point par an, l’écart est d’environ 150 € par an sur 30 000 € : le transfert est rentabilisé en deux ans environ. <em>Exemple illustratif.</em></p>` },
    { h2: 'Combien de temps ça prend', html: `
<ul>
<li><strong>PER vers PER</strong> : à compter de la réception de votre demande et des justificatifs, l’ancien gestionnaire a <strong>2 mois</strong> pour transmettre au nouveau les informations nécessaires au transfert.</li>
<li><strong>Ancien produit vers PER individuel</strong> : le transfert doit se faire dans un délai maximal de <strong>4 mois</strong>.</li>
</ul>
<p>En pratique, la demande se fait auprès du <strong>nouvel</strong> assureur, qui se charge des échanges avec l’ancien. Pendant le transfert, votre épargne reste investie sur l’ancien contrat.</p>` },
    { h2: 'Ce qu’il faut vérifier avant de transférer', html: `
<ul>
<li><strong>Les garanties de l’ancien contrat</strong> : certains contrats anciens, notamment des Madelin ou des article 83, prévoient une table de rente ou un taux garantis à l’ouverture. Ces avantages disparaissent avec le transfert. Ils peuvent valoir plus que quelques dixièmes de frais en moins.</li>
<li><strong>Les frais du nouveau contrat</strong> : frais sur versements, frais de gestion annuels, frais d’arbitrage et frais des supports eux-mêmes. C’est leur total qui compte.</li>
<li><strong>Les supports proposés</strong> : fonds en euros, nombre et qualité des unités de compte, gestion pilotée.</li>
<li><strong>Le coût du transfert</strong> : si vous approchez des 5 ans de détention (PER) ou des 10 ans (Perp, Madelin), attendre quelques mois peut rendre le transfert gratuit ou bien moins cher.</li>
</ul>
<p>Pour la sortie à la retraite et les cas de déblocage, voir notre article <a href="conseil-per-sortie-capital-rente-deblocage.html">PER : sortir en capital ou en rente</a>.</p>` }
  ],
  faq: [
    { q: 'Le transfert d’un PER est-il imposé ?', a: 'Non. Un transfert n’est pas un retrait : l’épargne passe directement d’un contrat à l’autre, sans imposition au passage.' },
    { q: 'Quels sont les frais de transfert d’un PER ?', a: 'Au plus 1 % de l’épargne si le PER est détenu depuis moins de 5 ans, et aucun frais après 5 ans. Pour un ancien Perp ou Madelin détenu depuis moins de 10 ans, le plafond est de 5 %.' },
    { q: 'Combien de temps dure un transfert ?', a: 'Pour un PER, l’ancien gestionnaire a 2 mois pour transmettre les informations au nouveau, à compter de la réception de la demande complète. Pour un ancien produit vers un PER individuel, le délai maximal est de 4 mois.' },
    { q: 'Peut-on transférer une assurance-vie vers un PER ?', a: 'Non. Il faut faire un retrait sur l’assurance-vie, imposé selon ses règles, puis un versement sur le PER.' }
  ],
  cta: { kind: 'call', project: 'PER', label: 'Faire analyser mon contrat', text: 'Envoyez-moi votre relevé annuel : je compare les frais et les garanties de votre contrat actuel avec le marché, et je vous dis si un transfert vaut la peine.' },
  sources: [
    { label: 'Service-public.fr : plan d’épargne retraite (PER), transfert et déblocage', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34982' },
    { label: 'impots.gouv.fr : épargne retraite', url: 'https://www.impots.gouv.fr/particulier/epargne-retraite' }
  ],
  related: ['per-sortie-capital-rente-deblocage', 'per-loi-de-finances-2026-changements', 'per-impots-combien-economiser']
},
{
  slug: 'retrait-assurance-vie-fiscalite-rachat-partiel',
  service: 'assurance-vie',
  published: true,
  title: 'Retirer de l’argent de son assurance-vie : combien d’impôt, et comment le réduire',
  seoTitle: 'Retrait d’assurance-vie : fiscalité du rachat partiel',
  description: 'Rachat partiel d’assurance-vie avant ou après 8 ans : seuls les gains sont imposés, abattement de 4 600 € ou 9 200 €, taux de 7,5 % ou 12,8 %, prélèvements sociaux. Exemple chiffré.',
  readMinutes: 7,
  updated: '2026-11-26',
  intro: 'Retirer une partie de son assurance-vie, c’est ce qu’on appelle un rachat partiel. Beaucoup d’épargnants hésitent, de peur d’être lourdement imposés. En réalité, seuls les gains contenus dans le retrait sont taxés, et après 8 ans un abattement annuel suffit souvent à ne payer aucun impôt sur le revenu. Voici comment cela fonctionne, avec un exemple.',
  sections: [
    { h2: 'Seuls les gains sont imposés', html: `
<p>Un retrait contient deux parts : une partie de vos <strong>versements</strong>, qui n’est jamais imposée, et une partie des <strong>gains</strong> (intérêts et plus-values), qui seule est taxée. La part de gains est proportionnelle au poids des gains dans le contrat au moment du retrait.</p>
<p><strong>Exemple</strong> : vous avez versé 40 000 € et votre contrat vaut aujourd’hui 50 000 €. Les gains représentent 10 000 €, soit 20 % du contrat. Si vous retirez 10 000 €, seuls 2 000 € sont des gains imposables ; les 8 000 € restants sont un remboursement de vos versements. <em>Exemple illustratif.</em></p>` },
    { h2: 'Avant 8 ans : 12,8 %, ou le barème', html: `
<p>Pour les versements effectués depuis le 27 septembre 2017, les gains retirés d’un contrat de moins de 8 ans supportent :</p>
<ul>
<li><strong>un prélèvement de 12,8 %</strong> au moment du retrait, qui est un acompte : lors de la déclaration, vous choisissez entre ce taux forfaitaire et le barème progressif de l’impôt, et l’excédent éventuel vous est restitué ;</li>
<li><strong>les prélèvements sociaux</strong>, en principe de 17,2 %.</li>
</ul>
<p>Le barème progressif est intéressant si votre taux marginal d’imposition est de 0 % ou 11 %. Attention : cette option est globale et s’applique à tous vos revenus de placement de l’année.</p>` },
    { h2: 'Après 8 ans : l’abattement de 4 600 € ou 9 200 €', html: `
<p>Une fois le contrat âgé de 8 ans, les gains retirés bénéficient chaque année d’un <strong>abattement de 4 600 €</strong> pour une personne seule et de <strong>9 200 €</strong> pour un couple soumis à imposition commune. Cet abattement vaut pour l’ensemble de vos contrats d’assurance-vie.</p>
<p>Au-delà de l’abattement, les gains sont imposés à <strong>7,5 %</strong>, ou à 12,8 % pour la fraction liée aux versements qui dépassent 150 000 €. Vous pouvez aussi opter pour le barème progressif.</p>
<p><strong>Dans notre exemple</strong>, avec un contrat de plus de 8 ans : les 2 000 € de gains sont couverts par l’abattement. <strong>Aucun impôt sur le revenu</strong> n’est dû. Seuls les prélèvements sociaux de 17,2 % s’appliquent, soit 344 € au plus, et ils ont déjà été prélevés au fil des années sur la part placée en fonds en euros. <em>Exemple illustratif.</em></p>
<div class="art-callout"><strong>L’astuce :</strong> en étalant vos retraits sur plusieurs années, vous utilisez l’abattement chaque année. Des retraits réguliers bien dosés peuvent ainsi se faire sans aucun impôt sur le revenu.</div>` },
    { h2: 'Éviter l’acompte : la demande de dispense', html: `
<p>Si votre revenu fiscal de référence de l’avant-dernière année est inférieur à <strong>25 000 €</strong> pour une personne seule ou <strong>50 000 €</strong> pour un couple, vous pouvez demander à être dispensé du prélèvement prélevé lors du retrait. Pour une dispense en 2027, la demande doit être adressée à votre assureur <strong>au plus tard le 30 novembre 2026</strong>, sur la base de votre revenu fiscal de référence de 2024.</p>
<p>La dispense ne supprime pas l’impôt : elle évite seulement d’en avancer le montant. L’impôt éventuel est calculé lors de votre déclaration.</p>` }
  ],
  faq: [
    { q: 'Paie-t-on des impôts sur tout le montant retiré ?', a: 'Non. Seule la part de gains contenue dans le retrait est imposée. La part qui correspond à vos versements n’est jamais taxée.' },
    { q: 'Quel est l’abattement sur une assurance-vie de plus de 8 ans ?', a: '4 600 € de gains par an pour une personne seule, 9 200 € pour un couple soumis à imposition commune, tous contrats d’assurance-vie confondus.' },
    { q: 'Quel est le taux des prélèvements sociaux sur l’assurance-vie ?', a: 'En principe 17,2 % sur les gains. Sur la part en fonds en euros, ils sont prélevés chaque année ; sur les unités de compte, lors du retrait.' },
    { q: 'Un retrait ferme-t-il mon contrat ?', a: 'Non. Un rachat partiel laisse le contrat ouvert : il conserve son antériorité fiscale, et vous pouvez continuer à y verser.' }
  ],
  cta: { kind: 'call', project: 'Assurance-Vie', label: 'Préparer mon retrait', text: 'Un échange pour calculer la part imposable de votre retrait et l’étaler au mieux, en tenant compte de l’abattement annuel.' },
  sources: [
    { label: 'Service-public.fr : comment sont imposés les revenus d’un contrat d’assurance-vie ?', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F22414' },
    { label: 'Service-public.fr : prélèvements sociaux sur les revenus du patrimoine et de placement', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2329' }
  ],
  related: ['assurance-vie-fonctionnement-fonds-euros-unites-de-compte', 'assurance-vie-apres-70-ans', 'per-ou-assurance-vie-lequel-choisir']
},
{
  slug: 'droit-a-l-oubli-assurance-pret-cancer',
  service: 'assurance-emprunteur',
  published: true,
  title: 'Droit à l’oubli et assurance de prêt : ce que vous n’avez plus à déclarer après un cancer',
  seoTitle: 'Droit à l’oubli : assurance de prêt après un cancer',
  description: 'Depuis la loi Lemoine, le droit à l’oubli s’applique 5 ans après la fin du traitement d’un cancer ou d’une hépatite C. Ce que cela change pour votre assurance de prêt, et quand le questionnaire de santé disparaît.',
  readMinutes: 5,
  updated: '2026-11-26',
  intro: 'Avoir été malade ne doit pas empêcher d’emprunter. Depuis la loi Lemoine de 2022, les anciens malades d’un cancer ou d’une hépatite C n’ont plus à déclarer leur maladie à l’assureur 5 ans après la fin de leur traitement. Voici comment fonctionne ce droit à l’oubli, et les autres protections qui existent.',
  sections: [
    { h2: 'Le droit à l’oubli en clair', html: `
<ul>
<li><strong>Quelles maladies ?</strong> Les cancers et l’hépatite C.</li>
<li><strong>Quel délai ?</strong> <strong>5 ans</strong> après la fin du protocole thérapeutique, c’est-à-dire du traitement actif, sans rechute constatée depuis.</li>
<li><strong>Quel effet ?</strong> Vous n’avez pas à déclarer cette maladie dans le questionnaire de santé, et l’assureur ne peut pas en tenir compte : ni surprime, ni exclusion de garantie à ce titre.</li>
</ul>
<p>Avant la loi Lemoine du 28 février 2022, ce délai était de 10 ans pour les cancers diagnostiqués à l’âge adulte. Le délai de 5 ans s’applique désormais à tous, quel que soit l’âge au moment du diagnostic.</p>` },
    { h2: 'Plus de questionnaire de santé pour beaucoup de prêts', html: `
<p>La loi Lemoine a aussi supprimé le questionnaire de santé lorsque deux conditions sont réunies :</p>
<ul>
<li>la part assurée par personne ne dépasse pas <strong>200 000 €</strong> ;</li>
<li>le prêt se termine <strong>avant vos 60 ans</strong>.</li>
</ul>
<p>Dans ce cas, aucune question sur votre santé ne vous est posée, que vous ayez été malade ou non, et quel que soit le délai depuis la fin de votre traitement.</p>` },
    { h2: 'Et pour les autres maladies ?', html: `
<p>Le droit à l’oubli ne concerne que les cancers et l’hépatite C. Pour d’autres pathologies, la <strong>convention AERAS</strong> (« s’Assurer et Emprunter avec un Risque Aggravé de Santé »), signée par l’État, les banques, les assureurs et les associations de malades, organise l’accès au crédit des personnes présentant un risque de santé. Sa <strong>grille de référence</strong> fixe, pour certaines maladies, les conditions et délais au-delà desquels l’assurance doit être proposée sans surprime ni exclusion, ou à des conditions encadrées.</p>
<p>Les surprimes et exclusions restent possibles pour les maladies qui ne relèvent d’aucun de ces dispositifs. C’est précisément là que la comparaison entre assureurs fait la différence : leurs politiques d’acceptation sont très différentes.</p>` },
    { h2: 'Déjà emprunteur ? Vous pouvez en profiter', html: `
<p>Si vous avez signé votre assurance de prêt avec une surprime ou une exclusion liée à une maladie aujourd’hui couverte par le droit à l’oubli, vous pouvez <strong>changer d’assurance à tout moment</strong> grâce à la loi Lemoine, à garanties équivalentes. Le nouveau contrat sera établi sans tenir compte de cette maladie.</p>
<p>Le mode d’emploi : <a href="conseil-changer-assurance-de-pret-loi-lemoine.html">changer d’assurance de prêt à tout moment</a>.</p>` }
  ],
  faq: [
    { q: 'Combien de temps après un cancer s’applique le droit à l’oubli ?', a: '5 ans après la fin du protocole thérapeutique, sans rechute depuis. Ce délai vaut aussi pour l’hépatite C.' },
    { q: 'Dois-je déclarer un ancien cancer à mon assureur ?', a: 'Non, si le délai de 5 ans après la fin du traitement est écoulé sans rechute. L’assureur ne peut alors pas en tenir compte.' },
    { q: 'Quand n’y a-t-il pas de questionnaire de santé ?', a: 'Quand la part assurée par personne est d’au plus 200 000 € et que le prêt se termine avant vos 60 ans.' },
    { q: 'Puis-je faire retirer une surprime de mon contrat actuel ?', a: 'Vous pouvez changer d’assurance de prêt à tout moment, à garanties équivalentes. Le nouveau contrat ne tiendra pas compte d’une maladie couverte par le droit à l’oubli.' }
  ],
  cta: { kind: 'simulator', href: '/assurance-emprunteur#simuler-assurance', label: 'Estimer mon économie', text: 'Estimez ce que vous pourriez économiser en changeant d’assurance de prêt. Je vérifie ensuite avec vous ce que le droit à l’oubli change dans votre cas, en toute confidentialité.' },
  sources: [
    { label: 'Vie-publique.fr : loi du 28 février 2022 pour un marché de l’assurance emprunteur plus juste (loi Lemoine)', url: 'https://www.vie-publique.fr/loi/282601-loi-28-fevrier-2022-lemoine-assurance-emprunteur-credit-immobilier' },
    { label: 'Convention AERAS : site officiel', url: 'https://www.aeras-infos.fr' },
    { label: 'Ministère de l’Économie : pouvez-vous changer d’assurance emprunteur ?', url: 'https://www.economie.gouv.fr/particuliers/emprunter-et-sassurer/achat-immobilier-pouvez-vous-changer-dassurance-emprunteur' }
  ],
  related: ['changer-assurance-de-pret-loi-lemoine', 'loi-lemoine-bilan-2026-changer-assurance-pret', 'quotite-assurance-de-pret-couple']
}
];
