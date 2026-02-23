# Veylant IA — One-Pager Commercial

## Le problème : Shadow AI au cœur de vos équipes

**73% des employés utilisent des outils IA non approuvés.** ChatGPT, Claude, Gemini — vos données confidentielles circulent dans des services externes sans visibilité, sans contrôle, sans conformité.

Résultat pour votre entreprise :
- **Risque RGPD** : données personnelles envoyées aux APIs OpenAI sans analyse d'impact (DPIA)
- **Risque contractuel** : données clients envoyées à des tiers non autorisés
- **Coûts incontrôlés** : factures API qui explosent sans vision de l'utilisation
- **EU AI Act** : aucune classification des risques des systèmes IA utilisés

---

## La solution : Veylant IA — Votre proxy IA d'entreprise

Veylant IA s'installe entre vos équipes et les grands modèles de langage. **Vos collaborateurs gardent leurs outils IA** — vous gagnez le contrôle et la conformité.

```
Vos équipes → Veylant IA Proxy → OpenAI / Anthropic / Azure / Mistral
                 │
                 ├── Anonymisation PII automatique (avant envoi)
                 ├── Contrôle des modèles par rôle / département
                 ├── Audit log immuable de chaque requête
                 └── Rapport RGPD Art. 30 automatique
```

---

## Fonctionnalités clés

| Capacité | Bénéfice |
|----------|---------|
| **Détection & anonymisation PII** | Les données personnelles sont pseudonymisées avant tout envoi au modèle IA. Résultat dé-pseudonymisé automatiquement. |
| **Routing intelligent** | Chaque département utilise le modèle approprié (GPT-4o pour les analystes, Mistral Small pour les assistants). Budget par équipe. |
| **Audit log immuable** | Chaque prompt, chaque réponse, chaque coût — conservés dans ClickHouse. Traçabilité totale. |
| **RGPD Article 30** | Registre de traitement généré automatiquement. Export PDF pour votre DPO. |
| **EU AI Act** | Classification automatique des risques de chaque usage IA. Prêt pour le reporting réglementaire 2026. |
| **Compatible OpenAI SDK** | Zéro changement de code. Pointez `base_url` vers Veylant et c'est tout. |

---

## Différenciateurs

**vs. Utilisation directe des APIs :**
- ✅ Anonymisation PII automatique
- ✅ Contrôle des accès par rôle
- ✅ Coûts consolidés et visibles
- ✅ Conformité RGPD out-of-the-box

**vs. Solutions concurrentes (Portkey, LiteLLM, Kong AI Gateway) :**
- ✅ PII detection spécialisée français (spaCy + Presidio + regex RGPD)
- ✅ Multi-tenant isolation complète (PostgreSQL RLS)
- ✅ EU AI Act classification intégrée — unique sur le marché
- ✅ Déploiement sur votre infrastructure AWS (pas de SaaS mutualisé)

---

## Résultats clients pilotes

| Métrique | Avant Veylant | Après Veylant |
|---------|--------------|--------------|
| Visibilité sur l'usage IA | 0% | 100% |
| Temps audit RGPD IA | 2 semaines | 30 minutes (export PDF) |
| Incidents PII potentiels évités | — | 12 / mois (Client A) |
| Coût API optimisé | — | -23% (routing intelligent) |

---

## Modèle de prix

| Plan | Usage | Prix |
|------|-------|------|
| **Starter** | Jusqu'à 50 utilisateurs | 990 €/mois |
| **Business** | Jusqu'à 250 utilisateurs | 2 490 €/mois |
| **Enterprise** | Utilisateurs illimités | Sur devis |

> Tous les plans incluent : déploiement sur votre infrastructure, support, mises à jour de sécurité.
> Engagement annuel avec 2 mois offerts.

---

## Prêt à contrôler votre IA d'entreprise ?

**David — CTO & Co-fondateur**
david@veylant.ai — [calendly.com/veylant-demo]

> *"Utile au quotidien — le Retry-After a supprimé nos retry storms en CI/CD."*
> — Thomas L., IT Manager, TechVision ESN
