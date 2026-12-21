'use strict';
/* Dossier « Budget 2027 » (rédigé le 21 décembre 2026) : loi de finances et loi de financement de la Sécurité
   sociale pour 2027, adoptées le 18 décembre 2026 (49.3, rejet des dernières motions de censure).
   Chiffres vérifiés sur les textes adoptés en lecture définitive : T.A. n° 413 (PLF 2027) et n° 412 (PLFSS 2027),
   versions provisoires publiées par l'Assemblée nationale. Conseil constitutionnel saisi le 21 décembre 2026 :
   à revoir après sa décision et la publication au Journal officiel (censures éventuelles, numéros d'articles).
   Points d'interprétation signalés dans docs/blog-a-valider.md. */
const STATUT = `<div class="art-callout"><strong>Où en est le texte :</strong> la loi de finances pour 2027 a été adoptée par le Parlement le 18 décembre 2026. Le Conseil constitutionnel a été saisi le 21 décembre : il peut encore censurer certains articles avant la promulgation, attendue d’ici la fin de l’année. Je mettrai cet article à jour si sa décision touche ce sujet.</div>`;
const SRC_PLF = { label: 'Assemblée nationale : projet de loi de finances pour 2027, texte adopté en lecture définitive le 18 décembre 2026 (T.A. n° 413)', url: 'https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-seance' };
const SRC_PLFSS = { label: 'Assemblée nationale : projet de loi de financement de la sécurité sociale pour 2027, texte adopté en lecture définitive le 18 décembre 2026 (T.A. n° 412)', url: 'https://www.assemblee-nationale.fr/dyn/17/textes/l17t0412_texte-adopte-seance' };
const SRC_SENAT = { label: 'Sénat : dossier législatif du projet de loi de finances pour 2027 (étapes, saisine du Conseil constitutionnel)', url: 'https://www.senat.fr/dossier-legislatif/pjlf2027.html' };
const SRC_LCP = { label: 'LCP : « Budget 2027 : impôts, retraites, santé… ce qui va changer pour vous l’année prochaine » (17 décembre 2026)', url: 'https://lcp.fr/actualites/budget-2027-impots-retraites-sante-ce-qui-va-changer-pour-vous-l-annee-prochaine-446923' };

const ARTICLES = [
{
  slug: 'budget-2027-adopte-ce-qui-change-pour-vous',
  service: 'per',
  label: 'Budget 2027',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 0,
  published: true,
  title: 'Budget 2027 adopté : ce qui change pour vos impôts, votre retraite et votre épargne',
  seoTitle: 'Budget 2027 adopté : ce qui change pour vous',
  description: 'Budget 2027 adopté : impôt, abattement des retraités, dons familiaux à 70 000 €, assurance-vie, arrêts maladie, mutuelle, PTZ. L’essentiel, sujet par sujet.',
  readMinutes: 5,
  updated: '2026-12-21',
  intro: 'Après deux mois et demi de débats et sept recours au 49.3, le budget de l’État et celui de la Sécurité sociale pour 2027 ont été adoptés par le Parlement le 18 décembre 2026. Voici ce qui change pour les particuliers, sujet par sujet, avec un article détaillé pour chacun. Les chiffres sont ceux du texte adopté.',
  sections: [
    { h2: 'Où en est le texte', html: `
<p>Le gouvernement a fait adopter les deux budgets en engageant sa responsabilité (article 49.3). Les dernières motions de censure ayant été rejetées le 18 décembre 2026, les textes sont <strong>considérés comme adoptés</strong> par le Parlement.</p>
<p>Ils doivent encore être promulgués. Le Conseil constitutionnel a été saisi le 21 décembre : il peut censurer certains articles, en particulier ceux qui s’appliquent de façon rétroactive. Sa décision est attendue d’ici la fin de l’année, pour une entrée en vigueur au 1er janvier 2027.</p>` },
    { h2: 'Impôt sur le revenu : un barème relevé de 2,2 %', html: `
<p>Les tranches du barème sont relevées de 2,2 % pour suivre l’inflation : la tranche à 0 % s’arrête à <strong>11 855 €</strong> par part, celle à 11 % à 30 230 €, celle à 30 % à 86 438 €. Ce barème s’applique à vos revenus de 2026, déclarés au printemps 2027.</p>
<p>Le texte supprime aussi la <strong>réduction d’impôt pour frais de scolarité</strong> (61 € par collégien, 153 € par lycéen, 183 € par étudiant) et plafonne l’exonération des <strong>indemnités de licenciement et de rupture conventionnelle</strong>. La demi-part des personnes seules ayant élevé un enfant (case L) est maintenue.</p>
<p>Le détail : <a href="conseil-impot-2027-bareme-tranches-revenus-2026.html">Impôt 2027 : le nouveau barème et ce qui change dans votre déclaration</a>.</p>` },
    { h2: 'Retraités : l’abattement de 10 % plafonné à 1 000 €', html: `
<p>C’est la mesure la plus discutée du budget. L’abattement de 10 % appliqué aux pensions de retraite ne pourra plus dépasser <strong>1 000 € par foyer</strong>, contre 4 439 € sur les revenus de 2025, dès l’imposition des revenus de 2026. Pour cette première année, un filet protège les retraités qui ne payaient pas d’impôt.</p>
<p>En contrepartie, le gouvernement a renoncé à geler les pensions : elles seront revalorisées en fonction de l’inflation en 2027.</p>
<p>Le détail, avec des exemples chiffrés : <a href="conseil-abattement-10-retraites-1000-euros-adopte-budget-2027.html">Retraités : l’abattement de 10 % plafonné à 1 000 € est adopté</a>.</p>` },
    { h2: 'Assurance-vie : l’abattement de 152 500 € est maintenu', html: `
<p>La baisse à 100 000 € votée par le Sénat en novembre <strong>n’a pas été retenue</strong>. La fiscalité des retraits ne change pas non plus. Un nouvel article encadre en revanche les versements en titres et les « fonds dédiés » : il ne concerne qu’une petite partie des contrats.</p>
<p>Le budget crée aussi un <strong>prélèvement de 40 %</strong> sur l’épargne oubliée déjà transférée à la Caisse des dépôts. Si vous réclamez ces sommes, vous récupérez tout.</p>
<p>Le détail : <a href="conseil-assurance-vie-budget-2027-ce-qui-change.html">Assurance-vie : ce que change la loi de finances 2027</a> et <a href="conseil-comptes-inactifs-assurance-vie-oubliee-prelevement-40-ciclade.html">Comptes et assurances-vie oubliés : le prélèvement de 40 %</a>.</p>` },
    { h2: 'Donations : 70 000 € sans droits en 2027', html: `
<p>Pour les dons d’argent faits entre le 1er janvier et le 31 décembre 2027, le don familial exonéré passe de 31 865 € à <strong>70 000 €</strong>, sans condition d’âge du donateur. Au-delà, un taux unique de 6 % s’applique, dans la limite de 150 000 € par donateur et par bénéficiaire.</p>
<p>Le détail : <a href="conseil-don-familial-2027-70000-euros-taux-6-pourcent.html">Donner à ses enfants en 2027 : 70 000 € sans droits, puis 6 %</a>.</p>` },
    { h2: 'Arrêts de travail : des indemnités davantage imposées', html: `
<p>Les indemnités journalières versées en cas d’<strong>affection de longue durée</strong> (ALD), jusqu’ici exonérées, deviennent imposables pour moitié. Celles versées après un accident du travail ou une maladie professionnelle deviennent imposables en totalité. Et la CSG prélevée sur les indemnités journalières passe de 6,2 % à <strong>9,2 %</strong> pour celles versées à partir du 1er janvier 2027.</p>
<p>Le détail : <a href="conseil-indemnites-journalieres-ald-accident-travail-imposables-2027.html">Arrêt maladie en ALD, accident du travail : vos indemnités deviennent imposables</a>.</p>` },
    { h2: 'Mutuelle : la taxe de 2,05 % reconduite en 2027', html: `
<p>Le budget de la Sécurité sociale prolonge d’un an la contribution exceptionnelle demandée aux complémentaires santé, créée pour 2026. Elle doit rapporter 1,1 milliard d’euros. Le même budget prévoit des économies qui passent par des baisses de remboursement de l’Assurance maladie, dont une partie sera reportée sur les complémentaires.</p>
<p>Deux raisons de plus de vérifier votre contrat : <a href="conseil-mutuelle-hausse-2027-comment-ne-pas-la-subir.html">Mutuelle : jusqu’à 8 % de hausse en 2027, comment ne pas la subir</a>.</p>` },
    { h2: 'Achat immobilier : un prêt à taux zéro élargi', html: `
<p>Le prêt à taux zéro (PTZ) est prolongé jusqu’à fin 2030. Il s’ouvre à l’achat dans l’ancien avec travaux <strong>partout en France pour les moins de 35 ans</strong> (offres émises à partir du 1er avril 2027), et à chaque naissance, même pour un ménage qui a déjà été propriétaire.</p>
<p>Le détail : <a href="conseil-ptz-2027-moins-de-35-ans-ancien-naissance.html">PTZ 2027 : ce qui change pour votre achat</a>.</p>` },
    { h2: 'Ce qui ne change pas', html: `
<ul>
<li><strong>Le PER</strong> : aucune mesure dans ce budget. Vos versements restent déductibles dans les mêmes limites. Il reste quelques jours pour verser et déduire ce versement de vos revenus de 2026 : <a href="conseil-verser-per-avant-31-decembre-reduire-impots.html">verser sur un PER avant le 31 décembre</a>.</li>
<li><strong>Les prélèvements sociaux sur l’épargne</strong> : pas de nouvelle hausse de la CSG sur les revenus du capital. L’assurance-vie reste à 17,2 %.</li>
<li><strong>L’assurance-vie</strong> : abattement de 152 500 € et fiscalité des retraits inchangés.</li>
<li><strong>La demi-part des personnes seules ayant élevé un enfant</strong> (case L) : maintenue, avec un plafond revalorisé.</li>
</ul>
<p>Chaque situation réagit différemment à ces mesures. Si vous voulez savoir ce qu’elles changent pour vous, je fais le point avec vous.</p>` }
  ],
  faq: [
    { q: 'Le budget 2027 est-il définitivement adopté ?', a: 'Oui, par le Parlement, le 18 décembre 2026, après le rejet des dernières motions de censure. Le Conseil constitutionnel, saisi le 21 décembre, doit encore se prononcer avant la promulgation, attendue d’ici la fin de l’année.' },
    { q: 'Mes impôts vont-ils augmenter en 2027 ?', a: 'À revenus égaux, le relèvement du barème de 2,2 % allège légèrement l’impôt. Mais plusieurs mesures peuvent l’augmenter selon votre situation : abattement des retraités plafonné à 1 000 €, fin de la réduction pour frais de scolarité, imposition des indemnités d’arrêt en ALD ou après un accident du travail, exonération des indemnités de rupture plafonnée.' },
    { q: 'L’abattement de 152 500 € de l’assurance-vie baisse-t-il ?', a: 'Non. La baisse à 100 000 € votée par le Sénat n’a pas été retenue dans le texte final. L’abattement reste de 152 500 € par bénéficiaire pour les versements faits avant 70 ans.' },
    { q: 'Le budget 2027 change-t-il quelque chose pour le PER ?', a: 'Non. Aucune mesure ne modifie la déduction des versements, les plafonds ou la fiscalité à la sortie.' }
  ],
  cta: { kind: 'book', label: 'Faire le point sur ma situation', text: 'Un échange pour voir ce que le budget 2027 change concrètement pour vous : impôts, retraite, épargne, transmission.' },
  sources: [SRC_PLF, SRC_PLFSS, SRC_SENAT, SRC_LCP,
    { label: 'Toute l’Europe : « Les budgets 2027 de l’État et de la Sécurité sociale définitivement adoptés » (21 décembre 2026)', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/les-budgets-2027-de-l-etat-et-de-la-securite-sociale-definitivement-adoptes/' }
  ],
  related: ['impot-2027-bareme-tranches-revenus-2026', 'abattement-10-retraites-1000-euros-adopte-budget-2027', 'don-familial-2027-70000-euros-taux-6-pourcent']
},
{
  slug: 'impot-2027-bareme-tranches-revenus-2026',
  service: 'per',
  label: 'Impôts',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 2,
  published: true,
  title: 'Impôt 2027 : le nouveau barème, et ce qui change dans votre déclaration',
  seoTitle: 'Barème impôt 2027 (revenus 2026) : les nouvelles tranches',
  description: 'Barème de l’impôt 2027 sur les revenus de 2026 : tranches relevées de 2,2 %, décote, quotient familial, fin de la réduction pour frais de scolarité.',
  readMinutes: 6,
  updated: '2026-12-21',
  intro: 'La loi de finances pour 2027 relève les tranches du barème de 2,2 % pour tenir compte de l’inflation. Ce barème s’applique à vos revenus de 2026, que vous déclarerez au printemps 2027. Le texte change aussi plusieurs règles qui peuvent faire varier votre impôt. Voici lesquelles, et ce qu’il faut en retenir si vous versez sur un PER.',
  sections: [
    { h2: 'Le barème 2027, tranche par tranche', html: `
<p>Les taux ne changent pas. Seuls les seuils des tranches sont relevés de 2,2 % :</p>
<table class="local-table local-table-small"><thead><tr><th>Taux</th><th>Revenus 2025 (barème précédent)</th><th>Revenus 2026 (barème 2027)</th></tr></thead><tbody>
<tr><td>0 %</td><td>jusqu’à 11 600 €</td><td>jusqu’à 11 855 €</td></tr>
<tr><td>11 %</td><td>de 11 601 € à 29 579 €</td><td>de 11 856 € à 30 230 €</td></tr>
<tr><td>30 %</td><td>de 29 580 € à 84 577 €</td><td>de 30 231 € à 86 438 €</td></tr>
<tr><td>41 %</td><td>de 84 578 € à 181 917 €</td><td>de 86 439 € à 185 919 €</td></tr>
<tr><td>45 %</td><td>au-delà de 181 917 €</td><td>au-delà de 185 919 €</td></tr>
</tbody></table>
<p>Ces montants s’entendent <strong>par part</strong> de quotient familial. À revenus égaux, votre impôt baisse donc légèrement. Si vos revenus ont augmenté de plus de 2,2 % en 2026, il peut au contraire augmenter.</p>
<p>Les autres paramètres suivent le même mouvement :</p>
<ul>
<li><strong>la décote</strong>, qui allège l’impôt des foyers modestes, est calculée à partir de 915 € pour une personne seule et 1 513 € pour un couple (contre 897 € et 1 483 €) ;</li>
<li><strong>l’avantage maximal par demi-part</strong> de quotient familial passe de 1 807 € à 1 847 €.</li>
</ul>
${STATUT}` },
    { h2: 'La demi-part « case L » est maintenue', html: `
<p>Un temps menacée pendant les débats, la demi-part supplémentaire accordée aux personnes seules qui ont élevé un enfant pendant au moins cinq ans (case L de la déclaration) est <strong>maintenue</strong>. L’avantage qu’elle procure est plafonné à 1 103 € (contre 1 079 €).</p>` },
    { h2: 'Fin de la réduction d’impôt pour frais de scolarité', html: `
<p>La loi abroge la réduction d’impôt accordée aux parents d’enfants scolarisés : <strong>61 €</strong> par collégien, <strong>153 €</strong> par lycéen et <strong>183 €</strong> par étudiant du supérieur.</p>
<p>Le texte ne prévoit pas de délai : selon la règle habituelle, elle disparaît dès la déclaration du printemps 2027, sur les revenus de 2026. Une famille avec un lycéen et un étudiant perd ainsi 336 € de réduction. Les foyers non imposables ne sont pas concernés : une réduction d’impôt ne leur profitait pas.</p>` },
    { h2: 'Indemnités de licenciement et de rupture conventionnelle', html: `
<p>Jusqu’ici, l’exonération de ces indemnités dépendait de plusieurs plafonds, dont le montant prévu par la loi ou la convention collective, et pouvait aller jusqu’à six fois le plafond annuel de la Sécurité sociale. Désormais, seule la part qui dépasse <strong>une fois le plafond annuel de la Sécurité sociale</strong> en vigueur à la date du versement est imposable : 48 060 € en 2026, 48 900 € en 2027.</p>
<p>Selon le gouvernement, 95 % des salariés concernés restent sous ce seuil. La mesure s’appliquerait dès les indemnités perçues en 2026 : cette rétroactivité est contestée, et le Premier ministre a annoncé qu’il la soumettrait au Conseil constitutionnel. Une exception est prévue pour les salariés de professions soumises à une limite d’âge ou à des conditions d’aptitude, comme les pilotes de ligne, qui perdent leur emploi pour cette raison.</p>` },
    { h2: 'Ce que cela change pour un versement sur un PER', html: `
<p>Le budget 2027 ne modifie pas le PER : vos versements restent déductibles dans les mêmes limites. Mais l’économie d’impôt dépend de votre <strong>tranche marginale</strong>, et les seuils viennent de bouger.</p>
<p><em>Exemple :</em> une personne seule a 32 000 € de revenu imposable en 2026. Avec le nouveau barème, seuls 1 770 € de ses revenus sont dans la tranche à 30 % (au-delà de 30 230 €). Un versement de 3 000 € sur un PER lui fait économiser environ 666 € : 531 € sur les 1 770 € taxés à 30 %, puis 135 € sur les 1 230 € suivants, taxés à 11 %. Pas 900 €, comme on pourrait le croire en appliquant 30 % à tout le versement. <em>Calcul simplifié, hors décote et autres réductions.</em></p>
<p>Avant de verser, il est donc utile de savoir où vous vous situez dans le barème. Notre guide <a href="conseil-per-impots-combien-economiser.html">PER : combien d’impôt pouvez-vous économiser ?</a> détaille le calcul, et il reste quelques jours pour un versement déductible de vos revenus de 2026 : <a href="conseil-verser-per-avant-31-decembre-reduire-impots.html">verser sur un PER avant le 31 décembre</a>.</p>` }
  ],
  faq: [
    { q: 'Quel est le barème de l’impôt 2027 ?', a: '0 % jusqu’à 11 855 € par part, 11 % jusqu’à 30 230 €, 30 % jusqu’à 86 438 €, 41 % jusqu’à 185 919 €, puis 45 %. Il s’applique aux revenus de 2026, déclarés au printemps 2027.' },
    { q: 'Mon taux de prélèvement à la source va-t-il changer ?', a: 'Votre taux personnalisé sera recalculé après votre déclaration de revenus, à partir de septembre 2027. Les grilles du taux non personnalisé, utilisé notamment par les salariés qui ne transmettent pas leur taux, sont mises à jour à partir du troisième mois qui suit la promulgation de la loi.' },
    { q: 'La réduction d’impôt pour frais de scolarité existe-t-elle encore ?', a: 'Non. La loi de finances pour 2027 la supprime. Selon la règle habituelle, elle ne pourra plus être demandée dès la déclaration du printemps 2027, sur les revenus de 2026.' },
    { q: 'La demi-part des personnes ayant élevé seules un enfant (case L) est-elle supprimée ?', a: 'Non, elle est maintenue. L’avantage qu’elle procure est plafonné à 1 103 €.' },
    { q: 'Le PER est-il modifié par le budget 2027 ?', a: 'Non. La déduction des versements, les plafonds et la fiscalité à la sortie ne changent pas. Seuls les seuils du barème, qui déterminent votre économie d’impôt, ont été relevés.' }
  ],
  cta: { kind: 'simulator', href: '/per-retraite#simuler', label: 'Simuler mon économie d’impôt', text: 'Le simulateur PER tient compte de votre situation familiale et de vos revenus pour estimer l’économie d’impôt d’un versement.' },
  sources: [SRC_PLF, SRC_LCP,
    { label: 'Public Sénat : « Budget 2027 : retraités, logement, étudiants, salariés… ce qui change pour les particuliers » (18 décembre 2026)', url: 'https://www.publicsenat.fr/actualites/politique/budget-2027-retraites-logement-etudiants-salaries-ce-qui-change-pour-les-particuliers' },
    { label: 'MoneyVox : « Abattement des retraités, donations, impôts… Tout ce que change le budget 2027 définitivement adopté » (18 décembre 2026)', url: 'https://www.moneyvox.fr/impot/actualites/111729/abattement-des-retraites-donations-impots-tout-ce-que-change-le-budget-2027-definitivement-adopte' }
  ],
  related: ['budget-2027-adopte-ce-qui-change-pour-vous', 'per-impots-combien-economiser', 'verser-per-avant-31-decembre-reduire-impots']
},
{
  slug: 'abattement-10-retraites-1000-euros-adopte-budget-2027',
  service: 'per',
  label: 'Retraite',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 1,
  published: true,
  title: 'Retraités : l’abattement de 10 % plafonné à 1 000 € est adopté. Qui paiera plus, et combien',
  seoTitle: 'Abattement de 10 % des retraités plafonné à 1 000 € : voté',
  description: 'Budget 2027 : l’abattement de 10 % sur les pensions est plafonné à 1 000 € par foyer dès les revenus de 2026. Qui est concerné, exemples chiffrés.',
  readMinutes: 6,
  updated: '2026-12-21',
  intro: 'C’est la mesure la plus discutée du budget 2027, et elle est adoptée : dès l’imposition des revenus de 2026, l’abattement de 10 % appliqué aux pensions de retraite ne pourra plus dépasser 1 000 € par foyer, contre 4 439 € sur les revenus de 2025. Un filet protège, pour cette première année, les retraités qui ne payaient pas d’impôt. Voici ce que dit exactement le texte, et ce que cela représente pour vous.',
  sections: [
    { h2: 'Ce que dit la loi', html: `
<p>Avant d’être imposées, les pensions de retraite bénéficient d’un abattement de 10 %, comme les salaires. L’article 7 de la loi de finances pour 2027 ajoute un plafond propre aux pensions de retraite : l’abattement est limité à <strong>1 000 € au maximum au titre des pensions de retraite</strong>, par foyer fiscal.</p>
<ul>
<li><strong>Le taux de 10 % ne change pas</strong>, ni le minimum appliqué à chaque retraité.</li>
<li><strong>Le plafond est commun au foyer</strong> : un couple de retraités partage 1 000 €, et non 1 000 € chacun.</li>
<li><strong>Les autres pensions</strong> (invalidité, pensions alimentaires) restent soumises au plafond général.</li>
<li><strong>Première application</strong> : l’imposition des revenus de 2026, déclarés au printemps 2027.</li>
</ul>
<p>Le projet du gouvernement prévoyait un plafond de 3 000 €. Le Sénat l’a abaissé à 1 000 € le 24 novembre, et le gouvernement a conservé ce montant dans le texte final.</p>
${STATUT}` },
    { h2: 'Le filet pour les retraités non imposables', html: `
<p>Pour l’imposition des revenus de 2026, l’ancien abattement continue de s’appliquer aux foyers qui remplissent <strong>deux conditions</strong> :</p>
<ul>
<li>ils percevaient déjà des pensions de retraite en 2025 ;</li>
<li>leur impôt sur les revenus de 2025 était inférieur au seuil de mise en recouvrement, soit <strong>61 €</strong> : en pratique, ils ne payaient pas d’impôt.</li>
</ul>
<p>Ce filet ne vaut que pour les revenus de 2026, et il ne protège pas les personnes parties à la retraite en 2026.</p>
<p>Le texte prévoit aussi que le gouvernement remette au Parlement, avant le 31 janvier 2027, un rapport sur la <strong>« réversibilité »</strong> de la mesure : les options pour retrouver un effet équivalent à l’ancien abattement, et le calendrier pour les décider. La mesure pourrait donc encore évoluer.</p>` },
    { h2: 'Combien d’impôt en plus ?', html: `
<p>Revenu imposable supplémentaire et impôt en plus, selon le montant des pensions du foyer :</p>
<table class="local-table local-table-small"><thead><tr><th>Pensions du foyer par an</th><th>Abattement jusqu’ici</th><th>Abattement plafonné</th><th>Revenu imposable en plus</th><th>Impôt en plus (tranche à 11 %)</th><th>Impôt en plus (tranche à 30 %)</th></tr></thead><tbody>
<tr><td>12 000 €</td><td>1 200 €</td><td>1 000 €</td><td>+200 €</td><td>22 €</td><td>60 €</td></tr>
<tr><td>20 000 €</td><td>2 000 €</td><td>1 000 €</td><td>+1 000 €</td><td>110 €</td><td>300 €</td></tr>
<tr><td>30 000 €</td><td>3 000 €</td><td>1 000 €</td><td>+2 000 €</td><td>220 €</td><td>600 €</td></tr>
<tr><td>45 000 € et plus</td><td>environ 4 500 € (plafond)</td><td>1 000 €</td><td>environ +3 500 €</td><td>environ 385 €</td><td>environ 1 050 €</td></tr>
</tbody></table>
<p><em>Calcul simplifié, hors décote et effets de seuil. L’ancien plafond, de 4 439 € sur les revenus de 2025, aurait été revalorisé pour 2026.</em></p>
<p>Avec un plafond à 1 000 €, un foyer est concerné dès qu’il perçoit plus de <strong>10 000 € de pensions</strong> par an. Le revenu fiscal de référence augmente aussi : or c’est lui qui fixe le taux de CSG prélevé sur vos pensions et l’accès à certaines aides ou exonérations.</p>` },
    { h2: 'Quand allez-vous payer ?', html: `
<p>L’impôt sur vos revenus de 2026 a été prélevé à la source tout au long de 2026, avec un taux calculé selon les anciennes règles. Le supplément dû au plafonnement apparaîtra donc après votre déclaration du printemps 2027 : il sera réclamé <strong>à partir de septembre 2027</strong>, sous forme de solde, et votre taux de prélèvement sera ajusté en conséquence.</p>` },
    { h2: 'Les pensions revalorisées en 2027', html: `
<p>Le projet de budget de la Sécurité sociale prévoyait de ne pas revaloriser entièrement les pensions. Le gouvernement y a renoncé : les pensions de base seront <strong>revalorisées en fonction de l’inflation</strong> au 1er janvier 2027, soit environ 1,8 % selon la prévision annexée à la loi.</p>
<p>Les deux mesures sont liées : la loi de financement de la Sécurité sociale indique qu’une partie du rendement du plafonnement de l’abattement, 3 milliards d’euros, lui est affectée en contrepartie de cette revalorisation.</p>` },
    { h2: 'Et la rente de votre PER ?', html: `
<p>Si vous préparez votre retraite avec un PER, la <strong>rente</strong> issue de versements que vous avez déduits est imposée comme une pension de retraite : elle partage le même abattement, désormais plafonné à 1 000 € pour tout le foyer.</p>
<p>La sortie en <strong>capital</strong> n’est pas concernée : elle ne bénéficie pas de cet abattement. La mesure ne remet pas en cause l’intérêt principal du PER, la déduction des versements à votre taux d’imposition actuel, mais elle pèse un peu plus dans le choix entre capital et rente : voir notre article <a href="conseil-per-sortie-capital-rente-deblocage.html">Sortie du PER : capital ou rente ?</a></p>` }
  ],
  faq: [
    { q: 'Le plafonnement de l’abattement de 10 % des retraités est-il définitif ?', a: 'Il figure dans la loi de finances pour 2027 adoptée le 18 décembre 2026. Le Conseil constitutionnel doit encore se prononcer, et un rapport sur sa « réversibilité » est attendu avant le 31 janvier 2027.' },
    { q: 'Un couple de retraités a-t-il droit à 1 000 € chacun ?', a: 'Non. Le plafond de 1 000 € s’applique par foyer fiscal, quel que soit le nombre de retraités qui le composent.' },
    { q: 'Je suis retraité et je ne payais pas d’impôt : vais-je en payer ?', a: 'Pas sur vos revenus de 2026, si vous perceviez déjà une pension en 2025 et que votre impôt sur les revenus de 2025 était inférieur à 61 € : l’ancien abattement continue alors de s’appliquer pour cette année.' },
    { q: 'À partir de quand le plafond de 1 000 € s’applique-t-il ?', a: 'À l’imposition des revenus de 2026, déclarés au printemps 2027. Le supplément d’impôt sera réclamé à partir de septembre 2027.' },
    { q: 'La rente de mon PER est-elle concernée ?', a: 'Oui, si elle provient de versements déduits : elle est imposée comme une pension et partage le plafond de 1 000 €. La sortie en capital n’est pas concernée.' }
  ],
  cta: { kind: 'call', project: 'PER', label: 'Faire le point sur ma retraite', text: 'Un échange pour estimer l’effet de cette mesure sur vos impôts de retraité, et sur la sortie de votre PER.' },
  sources: [SRC_PLF, SRC_PLFSS, SRC_LCP,
    { label: 'Sénat : sous-amendement n° I-3124 au projet de loi de finances pour 2027 (plafond à 1 000 €)', url: 'https://www.senat.fr/enseance/2026-2027/155/Amdt_I-3124.html' },
    { label: 'Toute l’Europe : « Les budgets 2027 de l’État et de la Sécurité sociale définitivement adoptés » (21 décembre 2026)', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/les-budgets-2027-de-l-etat-et-de-la-securite-sociale-definitivement-adoptes/' }
  ],
  related: ['per-sortie-capital-rente-deblocage', 'budget-2027-adopte-ce-qui-change-pour-vous', 'impot-2027-bareme-tranches-revenus-2026']
},
{
  slug: 'don-familial-2027-70000-euros-taux-6-pourcent',
  service: 'assurance-vie',
  label: 'Transmission',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 3,
  published: true,
  title: 'Donner à ses enfants en 2027 : 70 000 € sans droits, puis 6 %. Ce que prévoit la loi de finances',
  seoTitle: 'Don familial 2027 : 70 000 € exonérés, puis 6 %',
  description: 'En 2027, un parent ou grand-parent pourra donner 70 000 € en argent sans droits, quel que soit son âge, puis 150 000 € taxés à 6 %. Conditions et exemple.',
  readMinutes: 7,
  updated: '2026-12-21',
  intro: 'Pour encourager les transmissions entre générations, la loi de finances pour 2027 crée un régime exceptionnel pour les dons d’argent faits pendant l’année 2027 : un don familial exonéré relevé à 70 000 €, sans condition d’âge du donateur, puis un taux unique de 6 % au-delà. C’est une fenêtre d’un an. Voici les règles du texte adopté.',
  sections: [
    { h2: 'Ce qui change pour les dons faits en 2027', html: `
<p>L’article 9 de la loi de finances pour 2027 prévoit, pour les dons de sommes d’argent faits <strong>entre le 1er janvier et le 31 décembre 2027</strong> :</p>
<ul>
<li><strong>Un don familial exonéré porté à 70 000 €</strong>, contre 31 865 € habituellement, <strong>quel que soit l’âge du donateur</strong> (il doit normalement avoir moins de 80 ans).</li>
<li><strong>Un plafond par bénéficiaire</strong> : sur l’année 2027, un même bénéficiaire ne peut pas recevoir plus de 300 000 € exonérés à ce titre, tous donateurs confondus.</li>
<li><strong>Un taux unique de 6 %</strong> sur les dons d’argent au-delà, dans la double limite de <strong>150 000 € par donateur et par bénéficiaire</strong>, et de 300 000 € par bénéficiaire. Hors de ce dispositif, les droits de donation en ligne directe montent rapidement à 20 %.</li>
<li><strong>Un taux de 5 %</strong> si le bénéficiaire verse au moins 1,1 % des sommes reçues à un organisme d’aide aux personnes en difficulté, entre le don et sa déclaration. Ce versement n’ouvre pas droit à la réduction d’impôt habituelle pour les dons.</li>
<li><strong>Pas de « rappel fiscal »</strong> pour les dons taxés à 6 % ou 5 % : ils ne réduisent pas les abattements disponibles pour une donation ou une succession future.</li>
</ul>
${STATUT}` },
    { h2: 'Qui peut donner, à qui, et comment', html: `
<ul>
<li><strong>Les donateurs</strong> : parents, grands-parents, arrière-grands-parents, et à défaut de descendants, oncles et tantes.</li>
<li><strong>Les bénéficiaires</strong> : un enfant, un petit-enfant, un arrière-petit-enfant ou, à défaut d’une telle descendance, un neveu ou une nièce (ou, par représentation, un petit-neveu ou une petite-nièce). Le bénéficiaire doit avoir <strong>18 ans</strong> ou être émancipé.</li>
<li><strong>Ce qui peut être donné</strong> : une somme d’argent, en pleine propriété, par virement ou par chèque. Le texte n’impose aucune utilisation des fonds.</li>
<li><strong>La déclaration</strong> : c’est au bénéficiaire de déclarer le don, dans le mois qui suit, en ligne depuis son espace sur impots.gouv.fr.</li>
</ul>` },
    { h2: 'Un exemple chiffré', html: `
<p>Un parent donne 320 000 € en 2027 à son enfant majeur. Il ne lui a rien donné depuis plus de 15 ans.</p>
<table class="local-table local-table-small"><thead><tr><th></th><th>Don fait en 2027</th><th>Règles habituelles</th></tr></thead><tbody>
<tr><td>Don familial exonéré</td><td>70 000 €</td><td>31 865 €</td></tr>
<tr><td>Abattement parent-enfant</td><td>100 000 €</td><td>100 000 €</td></tr>
<tr><td>Reste taxable</td><td>150 000 € à 6 %</td><td>188 135 € au barème (5 % à 20 %)</td></tr>
<tr><td>Droits à payer</td><td><strong>9 000 €</strong></td><td><strong>environ 35 800 €</strong></td></tr>
</tbody></table>
<p>Ce calcul suit la lecture la plus répandue du texte : le don familial exonéré d’abord, puis l’abattement de 100 000 €, puis le taux de 6 %. L’administration fiscale précisera l’ordre exact d’application.</p>
<p>Deux parents qui n’ont rien donné à leur enfant depuis 15 ans peuvent ainsi lui transmettre chacun 170 000 € sans aucun droit en 2027, soit <strong>340 000 €</strong> à eux deux.</p>` },
    { h2: 'Les points à vérifier avant de donner', html: `
<ul>
<li><strong>Vos donations des 15 dernières années</strong> : un abattement déjà utilisé, ou un don familial déjà consenti, réduit les montants disponibles.</li>
<li><strong>Ce que vous gardez pour vous</strong> : une donation est définitive. Elle ne doit pas fragiliser votre propre retraite ou une éventuelle perte d’autonomie.</li>
<li><strong>L’équilibre entre vos enfants</strong> : sur le plan civil, une donation à un enfant est en principe une avance sur sa part d’héritage. Pour des montants importants, un passage chez le notaire permet d’organiser les choses proprement.</li>
<li><strong>Le calendrier</strong> : le régime s’applique aux dons faits en 2027 uniquement. Le dispositif qui permettait de donner jusqu’à 100 000 € pour l’achat d’un logement neuf ou des travaux de rénovation s’arrête, lui, au 31 décembre 2026 : la loi de finances pour 2027 ne le prolonge pas.</li>
</ul>` },
    { h2: 'Donation et assurance-vie : deux outils complémentaires', html: `
<p>La donation transmet <strong>tout de suite</strong>. L’assurance-vie transmet <strong>au décès</strong>, avec son propre abattement de 152 500 € par bénéficiaire pour les versements faits avant 70 ans, qui est maintenu par le budget 2027 : voir <a href="conseil-assurance-vie-budget-2027-ce-qui-change.html">Assurance-vie : ce que change la loi de finances 2027</a>.</p>
<p>Les deux se combinent souvent dans une même stratégie. Et la somme donnée peut aussi aider un enfant à acheter son logement, éventuellement avec un prêt à taux zéro : voir <a href="conseil-ptz-2027-moins-de-35-ans-ancien-naissance.html">PTZ 2027 : ce qui change</a>.</p>` }
  ],
  faq: [
    { q: 'Combien peut-on donner sans droits à un enfant en 2027 ?', a: 'Pour un don d’argent fait en 2027 : jusqu’à 70 000 € au titre du don familial exonéré, plus l’abattement de 100 000 € par parent et par enfant s’il n’a pas été utilisé depuis 15 ans, soit 170 000 € par parent.' },
    { q: 'Faut-il avoir moins de 80 ans pour faire un don familial en 2027 ?', a: 'Non. Pour les dons faits entre le 1er janvier et le 31 décembre 2027, l’exonération s’applique quel que soit l’âge du donateur. Le bénéficiaire doit avoir au moins 18 ans ou être émancipé.' },
    { q: 'Qu’est-ce que le taux de 6 % ?', a: 'Un taux unique de droits de donation, applicable en 2027 aux dons d’argent faits aux descendants (ou, à défaut, aux neveux et nièces), dans la limite de 150 000 € par donateur et par bénéficiaire et de 300 000 € par bénéficiaire. Il passe à 5 % si le bénéficiaire reverse au moins 1,1 % des sommes à un organisme d’aide aux personnes en difficulté.' },
    { q: 'Comment déclarer le don ?', a: 'Le bénéficiaire le déclare dans le mois qui suit le don, en ligne depuis son espace sur impots.gouv.fr.' },
    { q: 'Ces règles sont-elles définitives ?', a: 'Elles figurent dans la loi de finances pour 2027 adoptée le 18 décembre 2026, sous réserve de la décision du Conseil constitutionnel. Les modalités pratiques seront précisées par l’administration fiscale.' }
  ],
  cta: { kind: 'call', project: 'Assurance-Vie', label: 'Préparer ma transmission', text: 'Un échange pour voir comment combiner donation, assurance-vie et clause bénéficiaire, selon vos objectifs et ce que vous souhaitez garder pour vous.' },
  sources: [SRC_PLF,
    { label: 'Service-public.fr : droits de donation, don d’une somme d’argent', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F36656' },
    { label: 'impots.gouv.fr : dons exonérés', url: 'https://www.impots.gouv.fr/particulier/dons-exoneres' },
    { label: 'Tout sur mes finances : « Don familial : 70 000 € exonérés et 150 000 € taxés à 6 % en 2027, sans limite d’âge » (décembre 2026)', url: 'https://www.toutsurmesfinances.com/actualites/a/don-familial-lecornu-releve-a-70-000-e-le-montant-exonere-et-supprime-la-limite-d-age' }
  ],
  related: ['assurance-vie-budget-2027-ce-qui-change', 'clause-beneficiaire-assurance-vie-transmission', 'assurance-vie-succession-fiscalite-avant-apres-70-ans']
},
{
  slug: 'assurance-vie-budget-2027-ce-qui-change',
  service: 'assurance-vie',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 4,
  published: true,
  title: 'Assurance-vie : ce que change la loi de finances 2027, et ce qu’elle ne change pas',
  seoTitle: 'Assurance-vie et budget 2027 : ce qui change',
  description: 'Budget 2027 : l’abattement de 152 500 € est maintenu et les retraits ne changent pas. Ce qui change : les versements en titres et les fonds dédiés.',
  readMinutes: 6,
  updated: '2026-12-21',
  intro: 'Bonne nouvelle d’abord : la baisse de l’abattement de 152 500 € à 100 000 €, votée par le Sénat en novembre, n’a pas été retenue dans le texte final. La loi de finances pour 2027 contient toutefois un article consacré à l’assurance-vie, qui encadre certains contrats haut de gamme. Pour l’immense majorité des épargnants, rien ne change. Voici le détail.',
  sections: [
    { h2: 'L’abattement de 152 500 € est maintenu', html: `
<p>Le texte adopté ne modifie pas l’article 990 I du code général des impôts. La fiscalité au décès reste donc la même :</p>
<ul>
<li>pour les <strong>versements faits avant 70 ans</strong> : 152 500 € exonérés par bénéficiaire, puis 20 % jusqu’à 700 000 € taxables et 31,25 % au-delà ;</li>
<li>pour les <strong>versements faits après 70 ans</strong> : 30 500 € exonérés au total, tous bénéficiaires confondus, et les gains restent exonérés ;</li>
<li>le <strong>conjoint</strong> et le partenaire de PACS restent totalement exonérés.</li>
</ul>
<p>Pour le détail, avec des exemples : <a href="conseil-assurance-vie-succession-fiscalite-avant-apres-70-ans.html">Assurance-vie et succession : avant ou après 70 ans</a>.</p>
${STATUT}` },
    { h2: 'La fiscalité de vos retraits ne change pas', html: `
<p>Après 8 ans, les gains retirés bénéficient toujours d’un abattement annuel de 4 600 € (9 200 € pour un couple), puis d’un taux de 7,5 % sur la part correspondant à 150 000 € de versements, 12,8 % au-delà. Les prélèvements sociaux restent à 17,2 % : le budget 2027 ne relève pas la CSG sur les revenus de l’épargne.</p>
<p>Le détail : <a href="conseil-retrait-assurance-vie-fiscalite-rachat-partiel.html">Retrait d’assurance-vie : la fiscalité</a>.</p>` },
    { h2: 'Le nouvel article : trois conditions pour garder la fiscalité de l’assurance-vie', html: `
<p>L’article 16 de la loi de finances pour 2027, présenté par le gouvernement comme une « protection du modèle de l’assurance-vie », réserve ses avantages fiscaux aux contrats qui respectent trois conditions :</p>
<ol>
<li><strong>Des versements en argent</strong> : les versements faits depuis le 1er octobre 2026 doivent l’être en numéraire, et non par apport de titres.</li>
<li><strong>Des unités de compte « classiques »</strong> : les supports doivent présenter des caractéristiques similaires à ceux autorisés par le code des assurances.</li>
<li><strong>Pas d’actifs « familiaux » dans un fonds dédié</strong> : un fonds réservé à un seul contrat ou à quelques contrats ne peut détenir aucun titre émis par le souscripteur, l’assuré, un bénéficiaire, leur conjoint, leurs parents, enfants, frères et sœurs, ni par une société qu’ils contrôlent.</li>
</ol>
<p>Les contrats de retraite collectifs souscrits par une entreprise pour ses salariés ne sont pas visés par la troisième condition.</p>` },
    { h2: 'Qui est concerné ?', html: `
<p><strong>Vous n’êtes pas concerné</strong> si vous alimentez votre contrat par virement ou par chèque, et s’il est investi en fonds en euros et en unités de compte courantes : fonds, ETF, SCPI, supports immobiliers ou obligataires proposés par l’assureur. C’est le cas de la très grande majorité des contrats.</p>
<p><strong>Sont visés</strong> :</p>
<ul>
<li>les versements faits en titres plutôt qu’en argent ;</li>
<li>les fonds dédiés ou fonds internes qui détiennent des titres de votre société, de votre holding familiale, ou des titres non cotés liés à votre famille ;</li>
<li>certains contrats étrangers, par exemple luxembourgeois, investis dans des actifs qui ne seraient pas admis dans un contrat français.</li>
</ul>` },
    { h2: 'Les dates et les conséquences', html: `
<ul>
<li><strong>Contrats ouverts depuis le 1er octobre 2026</strong> : les nouvelles règles s’appliquent tout de suite.</li>
<li><strong>Contrats plus anciens</strong> : les règles du code des assurances s’appliquent à partir du 1er juillet 2027. Dès maintenant, les gains issus de versements faits depuis le 1er octobre 2026 sur un contrat non conforme perdent l’abattement annuel et le taux de 7,5 %.</li>
<li><strong>Au décès, à partir du 1er juillet 2027</strong> : si le contrat ne remplit pas les conditions, les capitaux transmis ne bénéficient plus de la fiscalité de l’assurance-vie. Ils sont taxés aux droits de succession, selon le lien de parenté.</li>
</ul>
<div class="art-callout"><strong>En pratique :</strong> si vous détenez un contrat avec un fonds dédié, un contrat luxembourgeois ou un contrat alimenté par apport de titres, faites-le vérifier avant le 1er juillet 2027. Sinon, vous n’avez rien à faire.</div>` },
    { h2: 'L’épargne oubliée : un prélèvement de 40 %', html: `
<p>Le budget crée aussi un prélèvement exceptionnel de 40 % sur les sommes des comptes inactifs et des assurances-vie non réclamées déjà transférées à la Caisse des dépôts. Si vous les réclamez, vous les récupérez en totalité. Le détail et la marche à suivre : <a href="conseil-comptes-inactifs-assurance-vie-oubliee-prelevement-40-ciclade.html">Comptes et assurances-vie oubliés : le prélèvement de 40 %</a>.</p>` }
  ],
  faq: [
    { q: 'L’abattement de 152 500 € en assurance-vie est-il maintenu en 2027 ?', a: 'Oui. La baisse à 100 000 € votée par le Sénat n’a pas été retenue dans la loi de finances pour 2027. L’abattement reste de 152 500 € par bénéficiaire pour les versements faits avant 70 ans.' },
    { q: 'La fiscalité des retraits d’assurance-vie change-t-elle en 2027 ?', a: 'Non. L’abattement annuel de 4 600 € ou 9 200 € et le taux de 7,5 % après 8 ans sont inchangés, comme les prélèvements sociaux de 17,2 %.' },
    { q: 'Mon contrat est-il concerné par les nouvelles conditions ?', a: 'Pas s’il est alimenté par virement ou chèque et investi en fonds en euros et en unités de compte courantes. Sont visés les versements en titres, les fonds dédiés contenant des titres liés à votre famille et certains contrats étrangers.' },
    { q: 'Que se passe-t-il si mon contrat ne remplit pas les conditions ?', a: 'Les gains issus des versements faits depuis le 1er octobre 2026 perdent l’abattement annuel et le taux de 7,5 %. Au décès, à partir du 1er juillet 2027, les capitaux sont soumis aux droits de succession classiques.' }
  ],
  cta: { kind: 'call', project: 'Assurance-Vie', label: 'Faire vérifier mon contrat', text: 'J’analyse votre contrat d’assurance-vie, ses supports et votre clause bénéficiaire, et je vous dis s’il est concerné par les nouvelles règles.' },
  sources: [SRC_PLF, SRC_SENAT,
    { label: 'Senturio : « Budget 2027 : qu’est-ce qui change pour l’assurance-vie ? » (mis à jour le 20 décembre 2026)', url: 'https://www.senturio.fr/post/assurance-vie-transmission-budget-2027' },
    { label: 'Meilleurtaux Placement : « Budget 2027 : ce qui change pour votre épargne » (18 décembre 2026)', url: 'https://placement.meilleurtaux.com/placement-financier/actualites/2026-decembre/budget-2027-ou-en-est-on-et-quest-ce-qui-pourrait-changer-pour-votre-epargne.html' }
  ],
  related: ['assurance-vie-succession-fiscalite-avant-apres-70-ans', 'comptes-inactifs-assurance-vie-oubliee-prelevement-40-ciclade', 'don-familial-2027-70000-euros-taux-6-pourcent']
},
{
  slug: 'comptes-inactifs-assurance-vie-oubliee-prelevement-40-ciclade',
  service: 'assurance-vie',
  label: 'Épargne',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 7,
  published: true,
  title: 'Comptes et assurances-vie oubliés : l’État prélève 40 %, comment récupérer votre argent',
  seoTitle: 'Épargne oubliée : prélèvement de 40 %, comment la récupérer',
  description: 'Le budget 2027 prélève 40 % sur l’épargne non réclamée détenue par la Caisse des dépôts. En la réclamant, vous récupérez tout. Recherche gratuite sur Ciclade.',
  readMinutes: 5,
  updated: '2026-12-21',
  intro: 'Des milliards d’euros dorment à la Caisse des dépôts : des comptes bancaires inactifs et des assurances-vie dont personne n’a réclamé les fonds. La loi de finances pour 2027 y prélève 40 %. Ce prélèvement n’est pas définitif pour ceux qui se manifestent : si vous réclamez votre argent, vous récupérez tout. Voici comment savoir si vous êtes concerné.',
  sections: [
    { h2: 'Ce que prévoit la loi', html: `
<p>L’article 79 de la loi de finances pour 2027 crée un <strong>prélèvement exceptionnel de 40 %</strong>, au titre de l’année 2027, sur le solde au 31 décembre 2026 des « avoirs en déshérence » déposés à la Caisse des dépôts :</p>
<ul>
<li>les sommes des <strong>comptes bancaires inactifs</strong> (comptes courants, livrets, comptes-titres) ;</li>
<li>les <strong>contrats d’assurance-vie</strong> et de capitalisation dont les fonds n’ont pas été réclamés.</li>
</ul>
<p>Le gouvernement prévoyait un taux de 17 % ; le texte final retient 40 %. Le prélèvement est exigible au 1er janvier 2027. C’est la Caisse des dépôts qui le paie, au nom des titulaires, en le retenant sur les sommes qu’elle détient.</p>
${STATUT}` },
    { h2: 'Si vous réclamez, vous récupérez tout', html: `
<p>Le texte le prévoit expressément : si un titulaire ou ses héritiers réclament les sommes, l’État reverse le montant du prélèvement, <strong>augmenté des intérêts</strong>, avant que la Caisse des dépôts ne les restitue.</p>
<p>Le prélèvement ne devient définitif que pour les sommes que personne ne réclame. Il n’y a donc aucune perte pour ceux qui font les démarches.</p>
<div class="art-callout"><strong>En clair :</strong> le prélèvement ne touche pas les comptes et contrats que vous utilisez. Il vise uniquement des sommes déjà transférées à la Caisse des dépôts, faute de nouvelles de leur titulaire ou des bénéficiaires.</div>` },
    { h2: 'Comment de l’argent devient « oublié »', html: `
<p>Depuis la loi Eckert de 2014, les banques et les assureurs doivent rechercher les titulaires de comptes inactifs et les bénéficiaires d’assurances-vie. Faute de réponse, après un certain délai, en général dix ans, les sommes sont transférées à la Caisse des dépôts. Elles y restent réclamables pendant de nombreuses années avant de revenir définitivement à l’État.</p>
<p>Les cas les plus fréquents : un livret ouvert dans l’enfance, un compte resté dans une banque après un déménagement, une assurance-vie souscrite par un parent ou un grand-parent dont la famille ignorait l’existence.</p>` },
    { h2: 'Comment chercher : Ciclade et Agira', html: `
<ul>
<li><strong>Ciclade</strong>, le service de la Caisse des dépôts (ciclade.caissedesdepots.fr), permet de rechercher gratuitement des sommes à votre nom ou à celui d’un proche décédé. Si la demande est validée, les fonds sont versés par virement.</li>
<li><strong>Agira</strong> permet, si un proche est décédé, de savoir si vous êtes bénéficiaire d’une assurance-vie qui n’a pas encore été transférée à la Caisse des dépôts. La demande est gratuite.</li>
</ul>
<p>Méfiez-vous des sociétés qui proposent de faire ces recherches contre une commission sur les sommes retrouvées : les services officiels sont gratuits.</p>` },
    { h2: 'Éviter que votre assurance-vie soit oubliée', html: `
<ul>
<li>Tenez vos coordonnées à jour auprès de votre assureur, surtout après un déménagement.</li>
<li>Rédigez une <strong>clause bénéficiaire précise</strong> : nom, prénom, date et lieu de naissance de chaque bénéficiaire. Voir <a href="conseil-clause-beneficiaire-assurance-vie-transmission.html">Clause bénéficiaire : bien la rédiger</a>.</li>
<li>Informez vos proches de l’existence de vos contrats, ou indiquez-la dans vos papiers.</li>
</ul>` }
  ],
  faq: [
    { q: 'Qu’est-ce que le prélèvement de 40 % sur l’épargne en déshérence ?', a: 'Un prélèvement exceptionnel créé par la loi de finances pour 2027 sur les sommes des comptes inactifs et des assurances-vie non réclamées déjà transférées à la Caisse des dépôts, calculé sur leur solde au 31 décembre 2026.' },
    { q: 'Mes comptes et mon assurance-vie actuels sont-ils concernés ?', a: 'Non. Le prélèvement ne vise que les sommes déjà transférées à la Caisse des dépôts, faute de nouvelles du titulaire ou des bénéficiaires.' },
    { q: 'Si je réclame des sommes oubliées, vais-je perdre 40 % ?', a: 'Non. La loi prévoit que l’État reverse le prélèvement, augmenté des intérêts, avant la restitution des sommes aux titulaires ou à leurs héritiers.' },
    { q: 'Comment savoir si de l’argent m’attend ?', a: 'En faisant une recherche gratuite sur Ciclade, le service de la Caisse des dépôts. Pour l’assurance-vie d’un proche décédé, une demande gratuite auprès de l’Agira est aussi possible.' }
  ],
  cta: { kind: 'call', project: 'Assurance-Vie', label: 'Faire le point sur mes contrats', text: 'Un échange pour faire l’inventaire de vos contrats d’assurance-vie, vérifier vos clauses bénéficiaires et éviter qu’ils ne soient un jour oubliés.' },
  sources: [SRC_PLF,
    { label: 'Banque des Territoires : Ciclade, rechercher et récupérer des avoirs en déshérence', url: 'https://www.banquedesterritoires.fr/produits-services/consignations/rechercher-des-avoirs-en-desherence' },
    { label: 'economie.gouv.fr : Ciclade et Agira, des outils pour retrouver une assurance-vie', url: 'https://www.economie.gouv.fr/cedef/fiches-pratiques/ciclade-et-agira-des-outils-pour-retrouver-une-assurance-vie' },
    { label: 'Meilleurtaux Placement : « Budget 2027 : ce qui change pour votre épargne » (18 décembre 2026)', url: 'https://placement.meilleurtaux.com/placement-financier/actualites/2026-decembre/budget-2027-ou-en-est-on-et-quest-ce-qui-pourrait-changer-pour-votre-epargne.html' }
  ],
  related: ['assurance-vie-budget-2027-ce-qui-change', 'clause-beneficiaire-assurance-vie-transmission', 'assurance-vie-fonctionnement-fonds-euros-unites-de-compte']
},
{
  slug: 'indemnites-journalieres-ald-accident-travail-imposables-2027',
  service: 'prevoyance',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 5,
  published: true,
  title: 'Arrêt maladie en ALD, accident du travail : vos indemnités deviennent imposables. Ce qui change en 2027',
  seoTitle: 'Indemnités journalières ALD imposables en 2027',
  description: 'Budget 2027 : les indemnités journalières en ALD deviennent imposables à 50 %, celles d’accident du travail à 100 %, et leur CSG passe à 9,2 %. Exemple chiffré.',
  readMinutes: 6,
  updated: '2026-12-21',
  intro: 'Être en arrêt de travail va coûter un peu plus cher. La loi de finances pour 2027 rend imposables pour moitié les indemnités journalières versées en cas d’affection de longue durée, jusqu’ici exonérées, et en totalité celles versées après un accident du travail. La CSG prélevée sur ces indemnités augmente aussi. Voici ce qui change, à partir de quand, et pourquoi c’est le moment de regarder votre prévoyance.',
  sections: [
    { h2: 'Ce qui change', html: `
<table class="local-table local-table-small"><thead><tr><th>Indemnités journalières versées par la Sécurité sociale</th><th>Jusqu’ici</th><th>Avec la loi de finances 2027</th></tr></thead><tbody>
<tr><td>Arrêt maladie « classique »</td><td>Imposables</td><td>Imposables (inchangé)</td></tr>
<tr><td>Arrêt lié à une affection de longue durée (ALD)</td><td>Exonérées</td><td><strong>Imposables à 50 %</strong></td></tr>
<tr><td>Accident du travail, maladie professionnelle</td><td>Imposables à 50 %</td><td><strong>Imposables à 100 %</strong></td></tr>
</tbody></table>
<p>Les ALD visées sont celles reconnues par l’Assurance maladie : les affections de la liste officielle (cancer, diabète, maladies cardiovasculaires graves…) et les affections graves hors liste nécessitant un traitement prolongé. Les <strong>travailleurs indépendants</strong> sont concernés de la même façon.</p>
<p>Les indemnités imposables sont ajoutées à vos salaires et bénéficient du même abattement de 10 % pour frais professionnels.</p>
${STATUT}` },
    { h2: 'La CSG passe de 6,2 % à 9,2 %', html: `
<p>Jusqu’ici, les indemnités journalières de maladie et d’accident du travail supportaient une CSG à taux réduit de 6,2 %. Le budget 2027 les aligne sur le taux des salaires, <strong>9,2 %</strong>, pour les indemnités versées <strong>à partir du 1er janvier 2027</strong>. Les allocations chômage connaissent la même hausse.</p>
<p>Concrètement, pour 1 000 € d’indemnités, c’est environ 30 € de moins versés.</p>` },
    { h2: 'À partir de quand pour l’impôt ?', html: `
<p>Pour la CSG, la date est fixée par le texte : les indemnités versées à partir du 1er janvier 2027.</p>
<p>Pour l’impôt sur le revenu, le texte ne fixe pas de date particulière. Selon la règle habituelle, une loi de finances promulguée avant le 31 décembre s’applique aux revenus de l’année qui s’achève : les indemnités <strong>perçues en 2026</strong>, déclarées au printemps 2027, pourraient donc être concernées. C’est le même raisonnement qui vaut pour les indemnités de rupture, dont la rétroactivité est soumise au Conseil constitutionnel. Je préciserai ce point dès que l’administration fiscale l’aura confirmé.</p>` },
    { h2: 'Un exemple chiffré', html: `
<p>Une salariée en arrêt pour une affection de longue durée perçoit 1 500 € d’indemnités journalières par mois pendant 6 mois, soit 9 000 €.</p>
<ul>
<li><strong>Impôt</strong> : la moitié, 4 500 €, devient imposable, soit environ 4 050 € après l’abattement de 10 %. Cela représente environ <strong>445 €</strong> d’impôt en plus dans la tranche à 11 %, et environ <strong>1 215 €</strong> dans la tranche à 30 %.</li>
<li><strong>CSG</strong> : 3 points de plus sur 9 000 €, soit environ <strong>270 €</strong> de moins perçus.</li>
</ul>
<p><em>Calcul simplifié, hors décote et effets de seuil.</em></p>` },
    { h2: 'Pourquoi c’est le moment de regarder votre prévoyance', html: `
<p>La Sécurité sociale ne verse qu’une partie de votre salaire en cas d’arrêt, dans la limite d’un plafond : voir <a href="conseil-prevoyance-indemnites-journalieres-secu-plafond.html">Indemnités journalières : ce que verse vraiment la Sécu</a>. Avec plus d’impôt et plus de CSG, l’écart entre votre revenu habituel et ce que vous touchez pendant un arrêt long se creuse encore.</p>
<p>Un contrat de <strong>prévoyance</strong> complète ces indemnités. Il est d’autant plus utile que les arrêts longs sont souvent liés à une affection de longue durée. C’est le bon moment pour vérifier :</p>
<ul>
<li>le <strong>niveau de garantie</strong> : votre contrat couvre-t-il un pourcentage de votre salaire brut ou net ?</li>
<li>le <strong>délai de franchise</strong> avant le premier versement ;</li>
<li>la <strong>durée d’indemnisation</strong> et le relais en cas d’invalidité.</li>
</ul>
<p>Pour les indépendants, souvent moins bien couverts, voir aussi <a href="conseil-prevoyance-independants-arret-de-travail.html">Prévoyance des indépendants : l’arrêt de travail</a>.</p>` }
  ],
  faq: [
    { q: 'Les indemnités journalières en ALD sont-elles imposables en 2027 ?', a: 'Oui, à hauteur de 50 % de leur montant, selon la loi de finances pour 2027 adoptée le 18 décembre 2026. Jusqu’ici, elles étaient exonérées.' },
    { q: 'Les indemnités d’accident du travail sont-elles imposables ?', a: 'Elles le deviennent en totalité, contre 50 % jusqu’ici, comme les indemnités d’un arrêt maladie classique.' },
    { q: 'Quel est le taux de CSG sur les indemnités journalières en 2027 ?', a: '9,2 %, contre 6,2 % jusqu’ici, pour les indemnités versées à partir du 1er janvier 2027.' },
    { q: 'Mes indemnités perçues en 2026 sont-elles concernées ?', a: 'Pour l’impôt, le texte ne fixe pas de date particulière : selon la règle habituelle, les indemnités perçues en 2026 pourraient être concernées. Ce point reste à confirmer par l’administration fiscale, après la décision du Conseil constitutionnel.' },
    { q: 'Les indépendants sont-ils concernés ?', a: 'Oui. Les indemnités journalières des travailleurs indépendants en affection de longue durée sont elles aussi prises en compte pour 50 % de leur montant.' }
  ],
  cta: { kind: 'call', project: 'Prévoyance', label: 'Vérifier ma prévoyance', text: 'Un échange pour calculer ce que vous toucheriez vraiment pendant un arrêt long, et vérifier que votre prévoyance comble l’écart.' },
  sources: [SRC_PLF, SRC_PLFSS, SRC_LCP,
    { label: 'Service-public.fr : comment sont imposées les indemnités d’arrêt de travail ?', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F3152' },
    { label: 'Toute l’Europe : « Les budgets 2027 de l’État et de la Sécurité sociale définitivement adoptés » (21 décembre 2026)', url: 'https://www.touteleurope.eu/vie-politique-des-etats-membres/les-budgets-2027-de-l-etat-et-de-la-securite-sociale-definitivement-adoptes/' }
  ],
  related: ['prevoyance-indemnites-journalieres-secu-plafond', 'arret-de-travail-limite-un-mois-prevoyance', 'prevoyance-independants-arret-de-travail']
},
{
  slug: 'ptz-2027-moins-de-35-ans-ancien-naissance',
  service: 'assurance-emprunteur',
  label: 'Achat immobilier',
  kind: 'actualite',
  dossier: 'budget-2027',
  dossierOrder: 6,
  published: true,
  title: 'PTZ 2027 : ouvert dans l’ancien aux moins de 35 ans et à chaque naissance. Ce qui change pour votre achat',
  seoTitle: 'PTZ 2027 : moins de 35 ans, ancien, naissance, ce qui change',
  description: 'Budget 2027 : le PTZ est prolongé jusqu’en 2030 et ouvert dans l’ancien partout en France aux moins de 35 ans dès avril 2027. Et à chaque naissance.',
  readMinutes: 5,
  updated: '2026-12-21',
  intro: 'La loi de finances pour 2027 élargit le prêt à taux zéro (PTZ), ce prêt sans intérêts qui complète le crédit immobilier des primo-accédants sous conditions de ressources. Trois changements : il est prolongé jusqu’en 2030, il s’ouvre à l’ancien partout en France pour les moins de 35 ans, et il devient possible à chaque naissance. Voici les conditions.',
  sections: [
    { h2: 'Le PTZ prolongé jusqu’à fin 2030', html: `
<p>Le PTZ devait s’arrêter fin 2027. La loi de finances le prolonge de trois ans, <strong>jusqu’au 31 décembre 2030</strong>. L’éco-prêt à taux zéro, qui finance des travaux de rénovation énergétique, est prolongé jusqu’à la même date.</p>
${STATUT}` },
    { h2: 'Moins de 35 ans : l’ancien avec travaux, partout en France', html: `
<p>Dans l’ancien, le PTZ n’est aujourd’hui possible que dans les communes des zones B2 et C, dites « détendues », et à condition de réaliser des travaux représentant au moins 25 % du coût total de l’opération.</p>
<p>Pour les offres de prêt émises <strong>à partir du 1er avril 2027</strong>, la condition de localisation ne s’applique plus lorsque <strong>chacun des emprunteurs a moins de 35 ans</strong> à la date de l’offre. Un jeune couple pourra donc financer l’achat d’un logement ancien à rénover avec un PTZ, y compris à Paris, en petite couronne ou dans une grande métropole.</p>
<p>La condition de travaux, elle, demeure.</p>` },
    { h2: 'Le PTZ « parentalité » : à chaque naissance', html: `
<p>Le PTZ est réservé en principe aux primo-accédants : ne pas avoir été propriétaire de sa résidence principale au cours des deux dernières années. La loi crée une nouvelle exception : un ménage qui attend un enfant, ou qui a la charge d’au moins un enfant de <strong>moins de trois ans</strong> à la date de l’offre, peut en bénéficier même s’il a déjà été propriétaire.</p>
<p>Cette exception peut jouer <strong>à chaque nouvel enfant</strong>. Un arrêté précisera les justificatifs à fournir.</p>` },
    { h2: 'Ce qui ne change pas', html: `
<ul>
<li>Le PTZ reste soumis à des <strong>plafonds de ressources</strong> et finance une partie seulement de l’achat, en complément d’un prêt principal.</li>
<li>Le logement doit devenir votre <strong>résidence principale</strong>.</li>
<li>Comme le prêt principal, le PTZ est en général couvert par une <strong>assurance emprunteur</strong>. Vous pouvez choisir une autre assurance que celle de la banque, à garanties équivalentes, et en changer ensuite à tout moment.</li>
</ul>` },
    { h2: 'Préparer votre projet', html: `
<p>Un PTZ change l’équilibre d’un plan de financement : il réduit le coût total du crédit, mais il faut aussi l’assurer. Sur un projet de primo-accédant, l’assurance emprunteur pèse souvent lourd dans le coût total. La comparer dès l’offre de prêt, c’est parfois plusieurs milliers d’euros d’économie : voir <a href="conseil-changer-assurance-de-pret-loi-lemoine.html">Changer d’assurance de prêt à tout moment</a>.</p>
<p>Pour un achat avec des parents qui souhaitent aider, les dons d’argent bénéficient aussi d’un régime exceptionnel en 2027 : voir <a href="conseil-don-familial-2027-70000-euros-taux-6-pourcent.html">Donner à ses enfants en 2027</a>.</p>` }
  ],
  faq: [
    { q: 'Le PTZ est-il prolongé après 2027 ?', a: 'Oui. La loi de finances pour 2027 le prolonge jusqu’au 31 décembre 2030, comme l’éco-prêt à taux zéro.' },
    { q: 'Peut-on avoir un PTZ dans l’ancien à Paris en 2027 ?', a: 'Oui, pour les offres émises à partir du 1er avril 2027, si chacun des emprunteurs a moins de 35 ans, et à condition de réaliser des travaux représentant au moins 25 % du coût total de l’opération.' },
    { q: 'Qu’est-ce que le PTZ « parentalité » ?', a: 'Une exception à la condition de primo-accession : un ménage qui attend un enfant ou qui a un enfant de moins de trois ans peut obtenir un PTZ même s’il a déjà été propriétaire. Elle peut jouer à chaque nouvel enfant.' },
    { q: 'Faut-il une assurance emprunteur pour un PTZ ?', a: 'En général oui, comme pour le prêt principal. Vous pouvez choisir une autre assurance que celle de la banque, à garanties équivalentes.' }
  ],
  cta: { kind: 'simulator', href: '/assurance-emprunteur#simuler-assurance', label: 'Estimer mon assurance de prêt', text: 'Quelques questions pour comparer le coût de votre assurance emprunteur, sur le prêt principal comme sur le PTZ.' },
  sources: [SRC_PLF,
    { label: 'Ministère de la Transition écologique : « Loi de finances pour 2027 : de bonnes nouvelles pour le logement » (21 décembre 2026)', url: 'https://www.ecologie.gouv.fr/presse/loi-finances-2027-bonnes-nouvelles-logement' },
    { label: 'Service-public.fr : prêt à taux zéro, achat d’un logement ancien', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34966/1' }
  ],
  related: ['changer-assurance-de-pret-loi-lemoine', 'taux-endettement-calcul-regle-35', 'hausse-taux-credit-immobilier-assurance-emprunteur']
}
];
// Ordre du dossier : à date égale, les listes « derniers articles » (accueil, /conseils) suivent cet ordre.
module.exports = ARTICLES.sort((a, b) => a.dossierOrder - b.dossierOrder);
