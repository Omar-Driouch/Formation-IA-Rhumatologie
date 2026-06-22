# Mini-dashboard rhumatologie — plan détaillé
*Basé sur le fichier `cohorte-rhumato-anonymisee.csv` (42 patients fictifs)*

## 1. Indicateurs clés (KPI — bandeau du haut)
| KPI | Formule Excel suggérée |
|---|---|
| Nombre de patients | `=NBVAL(A2:A1000)` |
| Âge moyen | `=MOYENNE(B2:B1000)` |
| % Femmes | `=NB.SI(C2:C1000;"F")/NBVAL(C2:C1000)` |
| CRP moyenne (mg/L) | `=MOYENNE.SI(G2:G1000;"<>NA")` |
| % en rémission | `=NB.SI(J2:J1000;"Remission")/NBVAL(J2:J1000)` |
| Suivi moyen (mois) | `=MOYENNE(I2:I1000)` |

## 2. Graphiques (5 max)
| # | Titre | Type | Axe X | Axe Y |
|---|---|---|---|---|
| 1 | Répartition des diagnostics | Camembert | Diagnostic | Nombre de patients |
| 2 | Répartition Hommes / Femmes | Barres | Sexe | Nombre de patients |
| 3 | Distribution de l'âge | Histogramme | Tranche d'âge (10 ans) | Nombre de patients |
| 4 | Traitements prescrits | Barres horizontales | Traitement | Nombre de patients |
| 5 | DAS28 moyen par diagnostic | Barres | Diagnostic | DAS28 moyen |

## 3. Filtres interactifs (segments / slicers)
- Diagnostic
- Traitement
- Statut clinique
- Tranche d'âge

## 4. Mise en page suggérée
```
┌────────── BANDEAU KPI (6 cases) ──────────┐
│ N=42  | Âge 50 | %F 76% | CRP 11 | ...    │
├────────┬────────┬────────────────────────┤
│ Diag   │ Sexe   │   Histogramme âge      │
│ (pie)  │ (bar)  │                        │
├────────┼────────┴────────────────────────┤
│ Traitements (bar horizontal)  | DAS28    │
└────────────────────────────────────────────┘
```

## 5. Synthèse automatique (à coller dans une cellule)
> Cohorte fictive de 42 patients (76 % femmes), âge moyen ~50 ans. Trois diagnostics principaux : PR, SpA axiale, arthrose. Traitements variés (MTX, anti-TNF, JAKi, IL-17). CRP moyenne modérée. Données pédagogiques, aucune interprétation clinique.

> ⚠ Plan de dashboard assisté par IA — vérifier chaque formule et chaque graphique avant utilisation.
