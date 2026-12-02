'use strict';
/* Guides nationaux sur l'assurance de prêt (décembre 2026) : sports à risque, garanties expliquées,
   investissement locatif et résidence secondaire. Publiés le 2 décembre 2026. */
module.exports = [
{
  slug: 'assurance-pret-sports-a-risque-ski-alpinisme-parapente',
  service: 'assurance-emprunteur',
  published: true,
  title: 'Assurance de prêt et sports à risque : ski hors-piste, alpinisme, parapente, plongée',
  seoTitle: 'Assurance de prêt et sports à risque : êtes-vous couvert ?',
  description: 'Ski hors-piste, alpinisme, parapente, plongée : beaucoup d’assurances de prêt excluent ces sports ou les surtaxent. Ce qu’il faut déclarer et vérifier.',
  readMinutes: 5,
  updated: '2026-12-02',
  intro: 'Vous pratiquez la montagne, le vol libre ou la plongée ? Votre assurance de prêt ne vous couvre peut-être pas en cas d’accident lié à ce sport. Beaucoup de contrats les excluent ou appliquent une surprime, et l’assurance proposée par la banque n’est pas toujours la mieux adaptée. Voici comment vérifier, et comment ne pas se retrouver sans couverture.',
  sections: [
    { h2: 'Les sports concernés', html: `
<p>Chaque assureur a sa propre liste. On y retrouve souvent :</p>
<ul>
<li>les sports de montagne : ski hors-piste, alpinisme, escalade, cascade de glace ;</li>
<li>les sports aériens : parapente, deltaplane, parachutisme, ULM ;</li>
<li>la plongée sous-marine, au-delà d’une certaine profondeur ;</li>
<li>les sports mécaniques, en compétition notamment.</li>
</ul>
<p>Le niveau de pratique compte aussi : la plupart des contrats distinguent une pratique de loisir d’une pratique en compétition ou professionnelle.</p>` },
    { h2: 'Trois situations possibles', html: `
<table class="local-table local-table-small"><thead><tr><th>Ce que prévoit le contrat</th><th>Conséquence</th></tr></thead><tbody>
<tr><td>Le sport est exclu</td><td>Un accident survenu pendant cette pratique n’est pas couvert : décès, invalidité ou arrêt de travail.</td></tr>
<tr><td>Le sport est couvert avec une surprime</td><td>Vous êtes couvert, mais la cotisation augmente.</td></tr>
<tr><td>Le sport est couvert sans surprime</td><td>Vous êtes couvert au tarif normal. Certains assureurs le proposent selon la pratique déclarée.</td></tr>
</tbody></table>
<div class="art-callout"><strong>Une exclusion se lit dans les conditions générales</strong>, pas sur le devis. C’est la première chose à vérifier quand on compare deux contrats.</div>` },
    { h2: 'Déclarer sa pratique : une obligation', html: `
<p>La demande d’assurance comporte des questions sur vos activités sportives et votre profession. Elles doivent être remplies de bonne foi. Une fausse déclaration ou une omission peut permettre à l’assureur de refuser de vous indemniser, ou de réduire l’indemnité, au moment où vous en avez besoin.</p>
<p>La loi Lemoine a supprimé le questionnaire <strong>de santé</strong> pour une partie des prêts (part assurée jusqu’à 200&nbsp;000&nbsp;€ par personne, prêt terminé avant vos 60&nbsp;ans). Cette suppression ne concerne que les questions médicales : les questions sur vos sports et votre métier peuvent toujours vous être posées.</p>` },
    { h2: 'Pourquoi comparer change tout', html: `
<p>Le contrat de groupe de la banque applique les mêmes règles à tous ses emprunteurs. Un contrat individuel peut couvrir votre sport sans surprime, ou avec une surprime plus faible. Depuis la loi Lemoine, vous pouvez changer d’assurance de prêt à tout moment, sans frais, si les garanties du nouveau contrat sont équivalentes à celles exigées par votre banque.</p>
<p>Si vous avez commencé un sport à risque après la signature de votre prêt, relisez votre contrat actuel : il peut être plus intéressant de changer que de rester avec une exclusion.</p>` },
    { h2: 'Ce qu’il faut retenir', html: `
<ul>
<li>Beaucoup de contrats excluent ou surtaxent les sports de montagne, aériens et la plongée.</li>
<li>Déclarez votre pratique : une omission peut vous priver d’indemnisation.</li>
<li>Comparez les exclusions, pas seulement le prix : certains assureurs couvrent votre sport sans surprime.</li>
</ul>` }
  ],
  faq: [
    { q: 'Le ski sur piste est-il un sport à risque pour l’assurance de prêt ?', a: 'En général non : le ski sur piste en loisir est couvert. Ce sont surtout le hors-piste, le ski de randonnée et la compétition qui peuvent être exclus ou surtaxés, selon les contrats.' },
    { q: 'Que se passe-t-il si je ne déclare pas mon sport ?', a: 'En cas d’accident, l’assureur peut refuser de vous indemniser ou réduire l’indemnité s’il constate une fausse déclaration ou une omission.' },
    { q: 'Puis-je changer d’assurance de prêt pour mieux couvrir mon sport ?', a: 'Oui. Depuis la loi Lemoine, vous pouvez changer d’assurance à tout moment, sans frais, à condition que les garanties soient équivalentes à celles exigées par votre banque.' }
  ],
  cta: { kind: 'call', project: 'Assurance emprunteur', label: 'Vérifier ma couverture', text: 'Dites-moi quels sports vous pratiquez : je regarde ce que prévoit votre contrat actuel et je compare avec des assureurs qui les couvrent.' },
  sources: [
    { label: 'Service-public.fr : comment obtenir une assurance emprunteur pour un crédit immobilier ?', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1671' },
    { label: 'Légifrance : arrêté du 29 avril 2015 sur la fiche standardisée d’information', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000030555752/' }
  ],
  related: ['changer-assurance-de-pret-loi-lemoine', 'garanties-assurance-pret-deces-ptia-itt-ipt-ipp', 'quotite-assurance-de-pret-couple']
},
{
  slug: 'garanties-assurance-pret-deces-ptia-itt-ipt-ipp',
  service: 'assurance-emprunteur',
  published: true,
  title: 'Décès, PTIA, ITT, IPT, IPP : les garanties de l’assurance de prêt expliquées simplement',
  seoTitle: 'Garanties de l’assurance de prêt : décès, PTIA, ITT, IPT, IPP',
  description: 'Décès, PTIA, ITT, IPT, IPP, perte d’emploi : ce que couvre chaque garantie de l’assurance de prêt, ce que la banque peut exiger, et les points à comparer.',
  readMinutes: 6,
  updated: '2026-12-02',
  intro: 'Sur une offre d’assurance de prêt, les garanties apparaissent souvent sous forme de sigles. Elles déterminent pourtant ce qui se passe si un accident ou une maladie vous empêche de rembourser. Voici ce que recouvre chacune, et ce qu’il faut regarder pour comparer deux contrats.',
  sections: [
    { h2: 'Les garanties en un tableau', html: `
<table class="local-table local-table-small"><thead><tr><th>Garantie</th><th>Ce qu’elle couvre</th></tr></thead><tbody>
<tr><td><strong>Décès</strong></td><td>L’assureur rembourse le capital restant dû, à hauteur de la quotité assurée.</td></tr>
<tr><td><strong>PTIA</strong> (perte totale et irréversible d’autonomie)</td><td>Un état si grave que l’assuré a besoin d’une tierce personne pour les actes ordinaires de la vie. Elle est traitée comme le décès.</td></tr>
<tr><td><strong>ITT</strong> (incapacité temporaire totale de travail)</td><td>Un arrêt de travail : l’assureur prend en charge tout ou partie des mensualités pendant l’arrêt, après un délai de franchise.</td></tr>
<tr><td><strong>IPT</strong> (invalidité permanente totale)</td><td>Une invalidité définitive, à partir d’un taux fixé par le contrat, souvent 66&nbsp;%.</td></tr>
<tr><td><strong>IPP</strong> (invalidité permanente partielle)</td><td>Une invalidité définitive moins lourde, souvent entre 33&nbsp;% et 66&nbsp;%, en complément de l’IPT.</td></tr>
<tr><td><strong>Perte d’emploi</strong></td><td>Facultative : vous êtes libre de la prendre ou non.</td></tr>
</tbody></table>
<p class="art-note">Les taux d’invalidité et les définitions précises varient d’un contrat à l’autre : ce sont les conditions générales qui font foi.</p>` },
    { h2: 'Ce que la banque peut exiger', html: `
<p>La banque fixe les garanties minimales qu’elle demande pour votre prêt. Elle doit vous les indiquer dans une <strong>fiche standardisée d’information</strong>, dont le modèle est fixé par la réglementation. Cette fiche indique, pour chaque garantie, si elle est exigée et pour quelle quotité.</p>
<p>Pour une résidence principale, les banques exigent en général décès, PTIA, ITT et IPT, parfois l’IPP. Pour un investissement locatif, il arrive qu’elles en demandent moins : c’est la fiche qui fait foi.</p>
<div class="art-callout"><strong>C’est ce document qui compte</strong> quand vous changez d’assurance : le nouveau contrat doit offrir des garanties équivalentes à celles qu’il liste, pas à toutes celles du contrat de la banque.</div>` },
    { h2: 'Les points qui font la différence entre deux contrats', html: `
<ul>
<li><strong>La franchise</strong> : le délai entre le début de l’arrêt de travail et la prise en charge, souvent 30, 60 ou 90 jours.</li>
<li><strong>Le mode d’indemnisation</strong> : « forfaitaire » (l’assureur paie la mensualité prévue) ou « indemnitaire » (il complète vos revenus, et peut ne rien verser si vos revenus sont maintenus).</li>
<li><strong>La référence à votre métier</strong> : être reconnu en incapacité pour votre profession, ou pour toute activité. La première est plus protectrice.</li>
<li><strong>Les exclusions</strong> : certaines maladies du dos ou psychiques, certains sports, couvertes seulement sous conditions (hospitalisation, par exemple).</li>
</ul>` },
    { h2: 'Ce qu’il faut retenir', html: `
<ul>
<li>Décès et PTIA protègent vos proches ; ITT, IPT et IPP vous protègent vous, en cas d’arrêt ou d’invalidité.</li>
<li>La banque liste les garanties exigées dans la fiche standardisée d’information.</li>
<li>Pour comparer, regardez la franchise, le mode d’indemnisation, la référence au métier et les exclusions, pas seulement le prix.</li>
</ul>` }
  ],
  faq: [
    { q: 'Quelle différence entre IPT et IPP ?', a: 'Les deux couvrent une invalidité définitive. L’IPT s’applique à partir d’un taux élevé fixé par le contrat, souvent 66 % ; l’IPP couvre une invalidité moins lourde, souvent entre 33 % et 66 %.' },
    { q: 'La garantie perte d’emploi est-elle obligatoire ?', a: 'Non. Vous êtes libre de la prendre ou non. Elle est souvent coûteuse et assortie de conditions restrictives.' },
    { q: 'Où trouver les garanties exigées par ma banque ?', a: 'Dans la fiche standardisée d’information que la banque doit vous remettre. Elle indique les garanties exigées et la quotité pour chacune.' },
    { q: 'Indemnisation forfaitaire ou indemnitaire : laquelle choisir ?', a: 'La forfaitaire est plus protectrice : l’assureur verse la part de mensualité prévue, quels que soient vos revenus pendant l’arrêt. L’indemnitaire ne compense que la perte de revenus.' }
  ],
  cta: { kind: 'call', project: 'Assurance emprunteur', label: 'Faire analyser mes garanties', text: 'Envoyez-moi votre offre de prêt et votre contrat : je compare vos garanties avec celles du marché, à garanties équivalentes, et je vous dis ce que vous pourriez économiser.' },
  sources: [
    { label: 'Service-public.fr : comment obtenir une assurance emprunteur pour un crédit immobilier ?', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1671' },
    { label: 'Légifrance : arrêté du 29 avril 2015 sur la fiche standardisée d’information', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000030555752/' },
    { label: 'CCSF (Banque de France) : avis sur la fiche standardisée d’information', url: 'https://www.banque-france.fr/system/files/import/ccsf/medias/documents/ccsf-avis_fsi_12-fevrier-2015.pdf' }
  ],
  related: ['changer-assurance-de-pret-loi-lemoine', 'quotite-assurance-de-pret-couple', 'capital-initial-ou-capital-restant-du']
},
{
  slug: 'assurance-pret-investissement-locatif-residence-secondaire',
  service: 'assurance-emprunteur',
  published: true,
  title: 'Assurance de prêt pour un investissement locatif ou une résidence secondaire : ce qui change',
  seoTitle: 'Assurance de prêt : investissement locatif, résidence secondaire',
  description: 'Investissement locatif, résidence secondaire, location saisonnière : quelles garanties la banque exige, comment réduire le coût de l’assurance, et quand changer.',
  readMinutes: 5,
  updated: '2026-12-02',
  intro: 'Pour un prêt destiné à un bien que vous n’habitez pas, appartement à louer ou résidence secondaire, l’assurance de prêt suit les mêmes règles que pour une résidence principale. Mais les garanties exigées et le calcul de rentabilité sont différents. Voici ce qu’il faut savoir.',
  sections: [
    { h2: 'Les mêmes droits que pour une résidence principale', html: `
<ul>
<li>Vous pouvez choisir une autre assurance que celle de la banque, dès la demande de prêt.</li>
<li>Vous pouvez en changer à tout moment après la signature, sans frais, grâce à la loi Lemoine.</li>
<li>La banque ne peut refuser un contrat que si ses garanties ne sont pas équivalentes à celles qu’elle exige, et elle doit motiver son refus par écrit.</li>
</ul>` },
    { h2: 'Des garanties exigées parfois plus légères', html: `
<p>Pour une résidence principale, les banques exigent en général décès, PTIA, incapacité de travail et invalidité. Pour un investissement locatif, il arrive qu’elles se contentent de <strong>décès et PTIA</strong> : les loyers sont censés couvrir une partie des mensualités, même si vous êtes en arrêt de travail.</p>
<p>Ce n’est pas automatique. Les garanties demandées figurent dans la <strong>fiche standardisée d’information</strong> remise par la banque : c’est elle qu’il faut lire.</p>
<div class="art-callout"><strong>Moins de garanties, moins de protection.</strong> Si les loyers ne suffisent pas à couvrir le crédit, un arrêt de travail peut peser sur votre budget. Garder l’incapacité de travail peut rester prudent : c’est un choix à faire selon votre situation.</div>` },
    { h2: 'Résidence secondaire et location saisonnière', html: `
<p>Pour une résidence secondaire, en station de ski ou en bord de mer par exemple, il n’y a pas de loyers réguliers pour compenser un coup dur. Les banques demandent donc souvent les mêmes garanties que pour une résidence principale.</p>
<p>Si vous pratiquez un sport à risque sur place (ski hors-piste, alpinisme, plongée…), vérifiez qu’il n’est pas exclu du contrat : c’est fréquent.</p>` },
    { h2: 'L’assurance pèse sur la rentabilité', html: `
<p>Pour un investissement locatif, chaque euro d’assurance réduit le rendement. Sur un prêt de 20 ans, l’écart entre l’assurance de la banque et un contrat individuel peut représenter plusieurs milliers d’euros, selon votre âge et le capital emprunté. Comparer au moment du prêt, ou changer ensuite, améliore directement la rentabilité.</p>` },
    { h2: 'Ce qu’il faut retenir', html: `
<ul>
<li>Les règles sont les mêmes : libre choix de l’assurance et changement à tout moment.</li>
<li>Pour un investissement locatif, la banque exige parfois seulement décès et PTIA : lisez la fiche standardisée d’information.</li>
<li>Pour une résidence secondaire, attention aux sports à risque exclus.</li>
</ul>` }
  ],
  faq: [
    { q: 'L’assurance de prêt est-elle obligatoire pour un investissement locatif ?', a: 'Aucune loi ne l’impose, mais la banque peut en faire une condition du prêt, et c’est presque toujours le cas. Elle fixe les garanties minimales qu’elle exige.' },
    { q: 'Puis-je changer l’assurance du prêt de mon appartement en location ?', a: 'Oui, à tout moment et sans frais depuis la loi Lemoine, à condition que le nouveau contrat offre des garanties équivalentes à celles exigées par la banque.' },
    { q: 'Les intérêts et l’assurance de prêt sont-ils déductibles des loyers ?', a: 'Pour une location nue imposée au régime réel, les intérêts d’emprunt et les primes de l’assurance décès qui garantit le prêt font partie des frais d’emprunt déductibles des revenus fonciers. Les règles diffèrent en location meublée : vérifiez votre régime.' }
  ],
  cta: { kind: 'call', project: 'Assurance emprunteur', label: 'Comparer l’assurance de mon prêt', text: 'Résidence secondaire ou investissement locatif : je compare votre assurance actuelle avec le marché, à garanties équivalentes, où que vous habitiez en France.' },
  sources: [
    { label: 'Service-public.fr : comment obtenir une assurance emprunteur pour un crédit immobilier ?', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1671' },
    { label: 'Légifrance : arrêté du 29 avril 2015 sur la fiche standardisée d’information', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000030555752/' },
    { label: 'impots.gouv.fr : déduire les intérêts d’emprunt d’un logement loué non meublé', url: 'https://www.impots.gouv.fr/particulier/questions/jai-achete-un-logement-que-je-loue-puis-je-deduire-les-interets-demprunt-lies' },
    { label: 'Bofip : revenus fonciers, intérêts et frais d’emprunt (dont primes d’assurance du prêt)', url: 'https://bofip.impots.gouv.fr/bofip/5808-PGP.html/identifiant=BOI-RFPI-BASE-20-80-20170901' }
  ],
  related: ['garanties-assurance-pret-deces-ptia-itt-ipt-ipp', 'assurance-pret-sports-a-risque-ski-alpinisme-parapente', 'changer-assurance-de-pret-loi-lemoine']
}
];
