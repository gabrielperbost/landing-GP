-- GPF CRM — Migration 017 : simulations CompareTonAssuranceDePret.com (détail, résultats affichés, preuves de consentement)
-- Appliquée par le serveur via gpf_exec_sql.
-- Aucune donnée médicale : seulement le statut fumeur et les réponses « activités à risque »
-- demandées par les outils de tarification, avec consentement explicite (version + empreinte du texte).

create table if not exists ctap_simulations (
  id uuid primary key,
  created_at timestamptz not null default now(),
  client_id uuid references gpf_clients(id) on delete set null,
  parcours text not null check (parcours in ('changement', 'nouveau')),
  prenom text not null,
  nom text not null,
  email text not null,
  telephone text not null,
  code_postal text,
  ville text,
  emprunteurs jsonb not null,
  credit jsonb not null,
  assurance_actuelle jsonb,
  garanties_recherchees text[] not null default '{}',
  resultat_statut text not null,
  resultats jsonb,
  cout_actuel jsonb,
  cout_moyen_banque jsonb,
  moteur jsonb,
  consentements jsonb not null,
  suivi jsonb,
  demandes jsonb not null default '[]'::jsonb,
  ip_hash text,
  user_agent text
);
create index if not exists ctap_simulations_client_idx on ctap_simulations (client_id);
create index if not exists ctap_simulations_created_idx on ctap_simulations (created_at desc);
create index if not exists ctap_simulations_email_idx on ctap_simulations (lower(email));
-- Accès uniquement par le serveur (clé service_role) : aucune politique publique.
alter table ctap_simulations enable row level security;
