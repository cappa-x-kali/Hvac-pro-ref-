# Phase 3 — R-454B
Restauration des valeurs bulle/rosée du rapport d'audit du 15 novembre 2026 (Arkema / Forane). Source historique : https://forane.arkema.com/files/live/sites/shared_arkema/files/downloads/fluorochemicals/Forane%20Ref%20PT%20Regular%20Chart%20EN
La source primaire n'a pas été consultée de nouveau. Interpolation interne logarithmique conservée. Sélecteur P/T et SH/SC corrigés. R410A reste une approximation à courbe unique. R22 et R32 non validés. GWP et autres propriétés non revérifiés.
Tests exécutés : node --experimental-strip-types scripts/test-refrigerants.mjs : PASS (tests historiques et nouvelles courbes). Aucun build ni test Android, ni contrôle TypeScript complet. Les seuils de diagnostic SH/SC restent indicatifs.
