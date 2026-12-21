-- GPF CRM — Migration 018 : alertes push sur téléphone, relances du comparateur, entonnoir anonyme du comparateur
-- Appliquée par le serveur via gpf_exec_sql. Rejouable.

-- 1. Alertes push (notifications du téléphone, même CRM fermé).
-- Un abonnement par appareil (iPhone avec GPF sur l'écran d'accueil, ordinateur…).
create table if not exists gpf_push_abonnements (
  id uuid primary key default uuid_generate_v4(),
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  appareil text,
  created_at timestamptz not null default now(),
  dernier_envoi_at timestamptz,
  echecs int not null default 0
);
alter table gpf_push_abonnements enable row level security;

-- Clés techniques générées par le serveur (clés VAPID des alertes push) : lisibles seulement avec la clé service_role.
create table if not exists gpf_cles_techniques (
  nom text primary key,
  valeur text not null,
  created_at timestamptz not null default now()
);
alter table gpf_cles_techniques enable row level security;

-- 2. Séquences réservées à une source (ex. « CompareTonAssuranceDePret ») ; sans source : tous les autres contacts.
alter table gpf_sequences add column if not exists source text;

-- Relances des prospects du comparateur : 6 e-mails envoyés depuis l'adresse du comparateur, DÉSACTIVÉS
-- tant qu'ils ne sont pas relus puis activés depuis la page Campagnes. Arrêt automatique dès qu'un appel
-- aboutit, qu'un RDV est pris, que le dossier avance ou que le contact se désabonne.
insert into gpf_sequences (nom, declencheur, actif, source, etapes)
select 'Comparateur assurance de prêt — relances', 'nouveau_lead', false, 'CompareTonAssuranceDePret', '[
  {"jour": 1, "sujet": "{prenom}, votre comparatif d''assurance de prêt", "corps": "Bonjour {prenom},\n\nMerci d''avoir comparé votre assurance de prêt sur CompareTonAssuranceDePret.com. Votre récapitulatif vous a été envoyé juste après la simulation (pensez à regarder dans vos courriers indésirables s''il n''apparaît pas).\n\nLa prochaine étape, c''est un échange de 15 minutes pour vérifier les garanties exigées par votre banque : c''est ce qui permet de confirmer l''économie estimée et de lancer le changement.\n\nChoisissez le moment qui vous arrange : https://calendly.com/gabriel-perbost-gp-finances/economies\nVous pouvez aussi répondre à cet e-mail avec vos disponibilités, je vous rappelle.\n\nGabriel, votre conseiller"},
  {"jour": 3, "sujet": "Changer d''assurance de prêt : ce que la loi vous permet", "corps": "Bonjour {prenom},\n\nBeaucoup d''emprunteurs pensent que l''assurance prise avec le prêt est définitive. Ce n''est plus le cas depuis la loi Lemoine :\n\n- vous pouvez changer d''assurance de prêt à tout moment, sans frais ;\n- votre banque ne peut pas refuser si les garanties du nouveau contrat sont équivalentes à celles qu''elle exige ;\n- elle doit vous répondre dans les 10 jours ouvrés, et tout refus doit être motivé ;\n- le taux de votre crédit ne change pas.\n\nJe m''occupe de vérifier l''équivalence des garanties et des échanges avec votre banque.\n\nOn en parle ? https://calendly.com/gabriel-perbost-gp-finances/economies\n\nGabriel, votre conseiller"},
  {"jour": 6, "sujet": "Les documents utiles pour changer d''assurance", "corps": "Bonjour {prenom},\n\nPour préparer votre changement d''assurance, trois documents suffisent en général :\n\n1. votre offre de prêt (avec le tableau d''amortissement) ;\n2. la liste des garanties exigées par votre banque (souvent dans l''offre de prêt ou sur la fiche standardisée d''information) ;\n3. les conditions de votre assurance actuelle, si vous les avez.\n\nVous pouvez me les envoyer en réponse à cet e-mail : je vérifie l''équivalence des garanties et je vous confirme le tarif définitif, sans engagement.\n\nGabriel, votre conseiller"},
  {"jour": 10, "sujet": "Chaque mois compte pour votre économie", "corps": "Bonjour {prenom},\n\nTant que le changement n''est pas fait, chaque mensualité est payée au tarif de votre assurance actuelle. Plus le changement est lancé tôt, plus l''économie sur la durée restante de votre prêt est importante.\n\nLe changement se fait sans interruption de couverture : votre ancien contrat s''arrête seulement quand le nouveau est accepté par votre banque.\n\nVoulez-vous que je lance les démarches ? Répondez simplement « oui » ou choisissez un créneau : https://calendly.com/gabriel-perbost-gp-finances/economies\n\nGabriel, votre conseiller"},
  {"jour": 20, "sujet": "Vos questions sur l''assurance de prêt", "corps": "Bonjour {prenom},\n\nVoici les questions que l''on me pose le plus souvent :\n\n- Est-ce que cela change mon crédit ? Non : le taux et la durée de votre prêt restent les mêmes.\n- Faut-il remplir un questionnaire de santé ? Pas toujours : il n''est plus demandé quand la part assurée ne dépasse pas 200 000 € par personne (tous vos prêts immobiliers cumulés) et que le prêt se termine avant vos 60 ans.\n- Et si ma banque refuse ? Elle doit motiver son refus ; nous ajustons alors les garanties pour qu''elles soient équivalentes.\n- Combien coûte votre accompagnement ? Rien : il est gratuit et sans engagement.\n\nUne autre question ? Répondez à cet e-mail, je vous réponds personnellement.\n\nGabriel, votre conseiller"},
  {"jour": 35, "sujet": "Je clôture votre demande ?", "corps": "Bonjour {prenom},\n\nJe n''ai pas eu de nouvelles depuis votre comparaison d''assurance de prêt. Je ne voudrais pas vous déranger inutilement : sans réponse de votre part, je clôturerai votre demande dans quelques jours.\n\nSi votre projet est toujours d''actualité, répondez simplement « oui » à cet e-mail et je vous rappelle au moment qui vous convient.\n\nBelle journée,\nGabriel, votre conseiller"}
]'::jsonb
where not exists (select 1 from gpf_sequences where source = 'CompareTonAssuranceDePret');

-- 3. Entonnoir du comparateur : nombre de visiteurs arrivés à chaque étape, par jour.
-- Compteurs agrégés uniquement : aucun identifiant, aucune donnée personnelle, aucun cookie.
create table if not exists ctap_entonnoir (
  jour date not null,
  parcours text not null default 'inconnu',
  etape text not null,
  rang int not null default 0,
  vues int not null default 0,
  primary key (jour, parcours, etape)
);
alter table ctap_entonnoir enable row level security;

create or replace function ctap_entonnoir_compter(p_jour date, p_parcours text, p_etape text, p_rang int)
returns void
language sql
set search_path = public
as $$
  insert into ctap_entonnoir (jour, parcours, etape, rang, vues)
  values (p_jour, p_parcours, p_etape, p_rang, 1)
  on conflict (jour, parcours, etape) do update set vues = ctap_entonnoir.vues + 1, rang = greatest(ctap_entonnoir.rang, excluded.rang);
$$;
revoke all on function ctap_entonnoir_compter(date, text, text, int) from public, anon, authenticated;
