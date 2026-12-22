// Chargé seulement quand on analyse une photo.
import Anthropic from '@anthropic-ai/sdk';
import { betaJSONSchemaOutputFormat } from '@anthropic-ai/sdk/helpers/beta/json-schema';

const n = { type: 'number' };
const schema = {
  type: 'object', additionalProperties: false, required: ['aliments'],
  properties: {
    aliments: {
      type: 'array',
      items: {
        type: 'object', additionalProperties: false,
        required: ['nom', 'grammes', 'kcal', 'proteines', 'glucides', 'lipides'],
        properties: { nom: { type: 'string' }, grammes: n, kcal: n, proteines: n, glucides: n, lipides: n },
      },
    },
  },
};

const prompt = (note) => `Estime les aliments visibles sur cette photo de repas, pour un journal alimentaire.
Pour chaque aliment : un nom court en français, le poids servi en grammes, puis les kcal, protéines, glucides et lipides (en grammes) pour ce poids total, pas pour 100 g.
Compte à part les matières grasses et sauces probables quand elles se voient. Regroupe un plat composé en un seul aliment si ses ingrédients sont indissociables.
Si la photo ne montre aucun aliment, renvoie une liste vide.${note ? `\nPrécision donnée par la personne : ${note}` : ''}`;

export async function analyse(apiKey, base64, note) {
  // La clé appartient à la personne et ne quitte son téléphone que vers Anthropic.
  const client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true, timeout: 90_000, maxRetries: 1 });
  let r;
  try {
    r = await client.beta.messages.parse({
      model: 'claude-opus-5-6',
      max_tokens: 16000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'medium', format: betaJSONSchemaOutputFormat(schema) },
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: base64 } },
          { type: 'text', text: prompt(note) },
        ],
      }],
    });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new Error('Clé API refusée. Vérifie-la dans les réglages.');
    if (e instanceof Anthropic.RateLimitError) throw new Error('Limite atteinte. Réessaie dans une minute.');
    if (e instanceof Anthropic.APIConnectionError) throw new Error('Pas de connexion. Réessaie avec du réseau.');
    if (e instanceof Anthropic.BadRequestError && /credit/i.test(e.message)) throw new Error('Plus de crédit sur ton compte API Anthropic.');
    if (e instanceof Anthropic.APIError) throw new Error(`Analyse impossible (erreur ${e.status ?? 'inconnue'}). Réessaie plus tard.`);
    throw new Error('Réponse illisible. Relance l’analyse.');
  }
  if (r.stop_reason !== 'end_turn' || !Array.isArray(r.parsed_output?.aliments)) throw new Error('Analyse incomplète. Relance-la.');
  const ok = (x) => Number.isFinite(x) && x >= 0;
  return r.parsed_output.aliments
    .filter((a) => a.nom && a.grammes > 0 && [a.kcal, a.proteines, a.glucides, a.lipides].every(ok))
    .map((a) => {
      const k = 100 / a.grammes;
      return { name: a.nom, src: 'ia', g: Math.round(a.grammes), b: { kcal: a.kcal * k, p: a.proteines * k, c: a.glucides * k, f: a.lipides * k } };
    });
}
