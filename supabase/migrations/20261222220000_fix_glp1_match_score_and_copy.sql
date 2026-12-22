-- =====================================================
-- Fix GLP-1 cross-category match score & neutralize copy
-- =====================================================

-- 1. Remove percentage match score on the probiotic/berberine pairing
--    and update description to label-neutral language.
UPDATE products
SET
  match_percentage = NULL,
  description = 'Multi-ingredient metabolic formula containing Akkermansia muciniphila and berberine phytosome. Listed alongside Pendulum Metabolic Daily as a category pairing rather than a direct molecule-for-molecule substitute.'
WHERE slug = 'akkermansia-berberine-phytosome-complex';

-- 2. Neutralize Pendulum Metabolic Daily description to avoid
--    unsubstantiated disease/glycemic or GLP-1 production claims.
UPDATE products
SET
  description = 'Capsule supplement featuring Akkermansia muciniphila and polyphenol ingredients, audited by label disclosure and listed certification status.'
WHERE slug = 'pendulum-metabolic-daily';

-- 3. Neutralize category description wording to avoid "GLP-1 pathway optimization" framing.
UPDATE categories
SET
  description = 'Supplements grouped around metabolic, microbiome, and appetite-adjacent nutrition topics for label and cost-per-serving review.'
WHERE slug = 'glp-1-natural-companions';
