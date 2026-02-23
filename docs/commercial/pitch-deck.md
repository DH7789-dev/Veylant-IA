# Veylant IA — Pitch Deck (10 slides)

*Format : présentation 16:9, 20 minutes + 10 minutes Q&A*

---

## Slide 1 — Titre

**Veylant IA**
*La gouvernance IA pour l'entreprise européenne*

> Contrôlez, sécurisez et conformez votre usage de l'IA — sans bloquer vos équipes.

David [Nom] — CTO | [Ville], [DATE]

---

## Slide 2 — Le Problème : Shadow AI

### "73% de vos collaborateurs utilisent ChatGPT au travail. Aucun d'eux n'a demandé la permission."

**Ce que vous ne savez pas :**
- Quelles données personnelles ont été envoyées à OpenAI ce mois-ci ?
- Combien vous coûte l'IA en réalité ?
- Quels modèles IA sont utilisés, pour quels usages ?

**Les risques concrets :**
- 🔴 **RGPD** : amende jusqu'à 4% du CA mondial (Art. 83)
- 🔴 **EU AI Act** : sanctions dès 2026 pour les systèmes IA non classifiés
- 🔴 **Contractuel** : données clients envoyées à des tiers non autorisés
- 🟡 **Budget** : 30% de sur-consommation API sans routing intelligent

*[Visuel : iceberg — partie visible = ChatGPT, partie cachée = risques réels]*

---

## Slide 3 — La Solution : Veylant IA

### Un proxy IA qui s'installe en 30 minutes, invisible pour vos équipes.

```
Vos équipes (OpenAI SDK, Cursor, etc.)
          ↓
    Veylant IA Proxy          ← Anonymisation PII
    (api.votreentreprise.fr)  ← Contrôle RBAC
                              ← Audit immuable
                              ← Routing intelligent
          ↓
OpenAI · Anthropic · Azure · Mistral · Ollama
```

**Compatible nativement** avec OpenAI SDK, LangChain, LlamaIndex — **zéro changement de code**.

---

## Slide 4 — Démo : PII Anonymization

### Ce que le modèle IA ne voit jamais

**Prompt original de l'employé :**
> "Rédige un email pour Jean Dupont (jean.dupont@acme.fr, tél. +33 6 12 34 56 78) concernant son contrat IBAN FR76..."

**Ce que Veylant envoie au modèle :**
> "Rédige un email pour [PERSONNE_001] ([EMAIL_001], tél. [TEL_001]) concernant son contrat IBAN [IBAN_001]..."

**Ce que l'employé reçoit :**
> "Objet : Votre contrat — Jean Dupont, ..."  ← Données réelles réinjectées

**Résultat :** Le modèle ne voit jamais de données personnelles réelles. RGPD respecté par design.

---

## Slide 5 — Gouvernance & Contrôle

### Qui peut faire quoi avec quel modèle ?

| Rôle | Modèles autorisés | Quota mensuel |
|------|------------------|---------------|
| Analyste Senior | GPT-4o, Claude Sonnet | 500k tokens |
| Développeur | GPT-4o-mini, Mistral | 200k tokens |
| Assistant RH | GPT-3.5-turbo | 50k tokens |
| Audit | Lecture seule — pas d'accès chat | — |

**Dashboard temps réel :**
- Coût par département / par utilisateur
- Latence p99 par provider
- Alertes dépassement budget

---

## Slide 6 — Conformité RGPD + EU AI Act

### Le reporting réglementaire en un clic

**RGPD Article 30 — Registre des traitements :**
- Généré automatiquement depuis les logs d'audit
- Export PDF pour le DPO en 30 secondes
- Mise à jour en temps réel à chaque nouveau cas d'usage

**EU AI Act — Classification des risques :**
- Catégorisation automatique : No Risk / Limited Risk / High Risk / Unacceptable
- Rapport de conformité par système IA utilisé
- Prêt pour l'entrée en vigueur des obligations Haute Risque (août 2026)

> *"Le rapport RGPD qui prenait 2 semaines de consultant se génère en 30 minutes."*
> — Sophie M., DPO, RH Conseil

---

## Slide 7 — Business Model

### Revenus récurrents, alignés sur la valeur

**SaaS B2B — Abonnement annuel**

| Plan | Cible | ARR par client |
|------|-------|----------------|
| Starter (≤ 50 users) | PME, cabinets | 11 880 € |
| Business (≤ 250 users) | ETI, ESN | 29 880 € |
| Enterprise (illimité) | Grands comptes, secteur public | > 60 000 € |

**Modèle de déploiement :** Infrastructure client (AWS, Azure, GCP) — pas de SaaS mutualisé.
Avantage : sécurité maximale, différenciateur fort sur les secteurs réglementés.

**Métriques actuelles (fin Sprint 12) :**
- 2 clients pilotes actifs (50 + 20 utilisateurs)
- NPS pilote : 7/10 → objectif 8/10 post-Sprint 12
- Pipeline commercial : 3 ESN en discussion

---

## Slide 8 — Roadmap

### V1 — Production (Sprint 13, Juin 2026)
- Cluster AWS eu-west-3 multi-AZ
- 2 clients pilotes migrés
- Pentest grey box passé (0 Critical/High)

### V1.1 — Q3 2026
- Webhooks Slack sur alertes rate limit
- Export CSV optimisé (< 1s pour 10k lignes)
- SDK Python natif Veylant

### V2 — Q4 2026 / 2027
- ML anomaly detection (détection Shadow AI proactive)
- SIEM integrations (Splunk, Datadog)
- Isolation physique multi-tenant (cluster dédié par client)

---

## Slide 9 — L'Équipe

**David** — CTO & Co-fondateur
- 10 ans d'expérience en SRE et architecture distribuée
- Ex-[Entreprise] — mis en production 50M users/jour
- Spécialiste Go, Kubernetes, conformité RGPD

**Marie** — Customer Success
- 7 ans en SaaS B2B, spécialiste DPO accompagnement
- Réseau de 50 DPO dans les secteurs RH, finance, ESN

**[Nom]** — CEO & Co-fondateur
- [Background commercial / product]

---

## Slide 10 — Call to Action

### Rejoignez le programme Beta — 3 places disponibles

**Ce que vous obtenez :**
- ✅ 6 mois de Veylant IA Business (valeur 14 940 €) **offerts**
- ✅ Intégration guidée en 30 minutes
- ✅ Rapport RGPD AI Act offert (valeur consultant 5 000 €)
- ✅ Influence directe sur la roadmap V1.1

**Ce que nous vous demandons :**
- 1 session de feedback mensuelle (1h)
- Témoignage / référence pour nos premières ventes entreprise

**Prochaine étape :**
Démo technique personnalisée — 45 minutes
Disponibilités : [Calendly] ou david@veylant.ai

> *Veylant IA — Parce que l'IA d'entreprise mérite une gouvernance d'entreprise.*
