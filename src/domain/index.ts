/**
 * Public entry point for RECEPY Astra's zero-dependency, deterministic
 * bilingual (ES/EN) culinary text engine and mobile gesture/viewport primitives.
 *
 * Every module exported here has zero external runtime dependencies and runs
 * identically across Node.js 22+, web browsers, and React Native.
 */

export {
  parseRecipeText,
  scaleIngredient,
  formatDuration,
  exampleRecipeText,
  exampleRecipeTextEnglish,
  type RecipeLanguage,
  type Ingredient,
  type RecipeStep,
  type ParsedRecipe,
} from './recipeParser.ts';

export {
  reviewRecipeClarity,
  type RecipeClarityHint,
} from './recipeReview.ts';

export {
  buildStepGuide,
  instructionWithoutTitle,
  type TechniqueHelp,
  type StepGuide,
} from './cookingGuide.ts';

export {
  isInsideMenuRect,
  menuTargetAt,
  menuTargetsInBar,
  resolveMenuRelease,
  type MenuPoint,
  type MenuRect,
} from './menuGesture.ts';

export {
  shouldCapturePanel,
  clampPanelOffset,
  shouldDismissPanel,
  type PanelMotion,
} from './panelGesture.ts';

export {
  keyboardOverlap,
  type KeyboardViewport,
  type KeyboardFrame,
} from './keyboardLayout.ts';
