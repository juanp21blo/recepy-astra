import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildStepGuide,
  clampPanelOffset,
  formatDuration,
  keyboardOverlap,
  parseRecipeText,
  reviewRecipeClarity,
  scaleIngredient,
} from './index.ts';

test('domain SDK barrel exposes bilingual parser, scaling, review, and gesture primitives', () => {
  const parsed = parseRecipeText(
    [
      'Pan con tomate',
      'Porciones: 2',
      'Tiempo: 10 minutos',
      'Ingredientes:',
      '- 2 rebanadas de pan',
      '- 1 tomate maduro',
      'Preparación:',
      '1. Tuesta el pan durante 3 minutos hasta que esté dorado.',
    ].join('\n'),
  );

  assert.equal(parsed.language, 'es');
  assert.equal(parsed.servings, 2);
  assert.equal(parsed.ingredients.length, 2);
  assert.equal(scaleIngredient(parsed.ingredients[0], 2, 4), '4 rebanadas');
  assert.equal(formatDuration(parsed.steps[0].durationSeconds ?? 0), '3:00');
  assert.equal(reviewRecipeClarity(parsed).length, 0);
  assert.equal(buildStepGuide(parsed.steps[0].instruction).signals.length, 1);
  assert.equal(clampPanelOffset('recipe', -40, 320), -40);
  assert.equal(
    keyboardOverlap(
      { x: 0, y: 0, width: 390, height: 844 },
      { screenX: 0, screenY: 544, width: 390, height: 300 },
    ),
    300,
  );
});
