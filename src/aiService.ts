import { MIKRO_NODES, MIKRO_LINKS, type DomainNode, type DomainLink } from './data';
import { expandPathToValidGraphEdges } from './graphPathfinder';
import { NODE_CONSTELLATIONS } from './satelliteData';

export type AnalysisMode = 'behavioral' | 'literary' | 'philosophical';
export type DimensionFocus = 'balanced' | 'science' | 'psychology' | 'philosophy';

export interface TraceStep {
  step: number;
  nodeId: string;
  title: string;
  trigger: string;
  whatHappened: string;
  whyItHappened: string;
  quote?: string;
  isSelfObserver?: boolean;
  satelliteId?: string;
  satelliteLabel?: string;
}

export interface LeveragePoint {
  targetEdge: string;
  interventionNode: string;
  rationale: string;
}

export interface EdgeExplanation {
  fromNodeId: string;
  toNodeId: string;
  transitionText: string;
}

export interface SituationAnalysisResult {
  initialStory?: string;
  interviewAnswers?: Record<string, string>;
  createdAt?: string;
  analysisMode?: AnalysisMode;
  dimensionFocus?: DimensionFocus;
  summary: string;
  storyNodes: string[];
  matchedLinks: DomainLink[];
  edgeExplanations: EdgeExplanation[];
  steps: TraceStep[];
  observerRoleSummary: string;
  observerBypassed?: boolean;
  detectedCycles?: string[][];
  disconnectedGaps?: Array<{ from: string; to: string }>;
  leveragePoint?: LeveragePoint;
  rootCause: string;
  operationalLifehack: string;
  usedModel?: string;
}

export interface StreamCallbacks {
  onLog?: (msg: string, type?: 'info' | 'warn' | 'error' | 'success', stage?: 1 | 2 | 3) => void;
  onToken?: (chunk: string, stage?: 1 | 2 | 3) => void;
  onReasoning?: (thought: string, stage?: 1 | 2 | 3) => void;
  onRawSseChunk?: (rawSse: string, stage?: 1 | 2 | 3) => void;
  onRequestPayload?: (payload: object, stage?: 1 | 2 | 3) => void;
  onProviderInfo?: (info: { provider?: string; model?: string; ttftMs?: number }, stage?: 1 | 2 | 3) => void;
  onMetrics?: (metrics: { promptTokens: number; completionTokens: number; speedTokSec: number; durationMs: number }, stage?: 1 | 2 | 3) => void;
  onStageProgress?: (stage: 1 | 2 | 3, stageName: string, data?: any) => void;
}

const DEFAULT_API_KEY = '';
const DEFAULT_MODEL = import.meta.env.VITE_OPENROUTER_MODEL || 'google/gemma-4-31b-it:free';

const FALLBACK_MODELS = [
  'google/gemma-4-31b-it:free',
  'google/gemma-2-9b-it:free',
  'meta-llama/llama-3.3-70b-instruct:free',
  'qwen/qwen-2.5-72b-instruct:free',
  'deepseek/deepseek-r1:free',
  'openrouter/free'
];

function formatNodesCompact(nodes: DomainNode[]): string {
  return nodes
    .map((n) => `- Węzeł "${n.id}" (${n.title}): ${n.description}`)
    .join('\n');
}

function formatLinksCompact(links: DomainLink[]): string {
  return links
    .map((l) => `- Relacja: ${l.from} -> ${l.to} [Etykieta: "${l.label}"]`)
    .join('\n');
}

function formatActiveNodes3D(activeNodes: DomainNode[]): string {
  return activeNodes
    .map((n) => {
      let text = `=== WĘZEŁ ${n.id} ("${n.title}") ===\n- Opis: ${n.description}`;
      if (n.science) text += `\n- PERSPEKTYWA NAUKOWA / NEUROBIOLOGIA: ${n.science}`;
      if (n.psychology) text += `\n- PERSPEKTYWA PSYCHOLOGICZNA: ${n.psychology}`;
      if (n.philosophy) text += `\n- PERSPEKTYWA FILOZOFICZNA: ${n.philosophy}`;
      return text;
    })
    .join('\n\n');
}

function formatActiveLinks3D(activeLinks: DomainLink[]): string {
  return activeLinks
    .map((l) => {
      let text = `=== KRAWĘDŹ ${l.from} -> ${l.to} [${l.label}] ===\n- Opis: ${l.description}`;
      if (l.science) text += ` | Nauka: ${l.science}`;
      if (l.psychology) text += ` | Psychologia: ${l.psychology}`;
      if (l.philosophy) text += ` | Filozofia: ${l.philosophy}`;
      return text;
    })
    .join('\n');
}

function formatActiveSatellitesCompact(nodeIds: string[]): string {
  const uniqueIds = [...new Set(nodeIds)];
  return uniqueIds
    .map((id) => {
      const c = NODE_CONSTELLATIONS[id];
      if (!c) return '';
      const sats = c.satellites.map((s) => `${s.id} ("${s.label}")`).join(', ');
      return `- Węzeł ${id} (${c.title}): ${sats}`;
    })
    .filter(Boolean)
    .join('\n');
}

function resolveSatelliteMeta(nodeId: string, satId?: string): { satelliteId?: string; satelliteLabel?: string } {
  if (!satId) return {};
  const c = NODE_CONSTELLATIONS[nodeId];
  if (!c) return {};
  const match = c.satellites.find((s) => s.id === satId);
  return match ? { satelliteId: match.id, satelliteLabel: match.label } : {};
}

function buildDefaultLeveragePoint(storyNodes: string[], observerBypassed: boolean): LeveragePoint {
  const targetEdge =
    storyNodes.length >= 2
      ? `${storyNodes[Math.min(1, storyNodes.length - 2)]} -> ${storyNodes[Math.min(2, storyNodes.length - 1)]}`
      : 'm4 -> m5';
  if (observerBypassed) {
    return {
      targetEdge,
      interventionNode: 'm1 (Jaźń / Obserwator) lub m10 (Affect Labeling)',
      rationale: 'Reakcja przebiegła automatycznie z pominięciem metauważności; nazwanie stanu emocjonalnego (m10) lub wprowadzenie pauzy oddechowej (m2 -> m7) w tym punkcie przerywa przejście afektu w odruch.'
    };
  }
  return {
    targetEdge,
    interventionNode: 'm12 (Uwaga i Istotność) / m2 (Wola)',
    rationale: 'Przekierowanie uwagi na konkretne bodźce zewnętrzne i weryfikacja interpretacji poznawczej w tym ogniwie ogranicza eskalację kaskady.'
  };
}

function cleanJsonResponse(raw: string, fallbackJson?: any): any {
  if (!raw || typeof raw !== 'string') {
    return fallbackJson !== undefined ? fallbackJson : {};
  }

  // 1. Strip OpenRouter telemetry/safety footers, thought blocks, and markdown code fences
  let cleaned = raw
    .replace(/User Safety:\s*[\s\S]*?(?=\n\n|\{|\[|$)/gi, '')
    .replace(/Response Safety:\s*[\s\S]*?(?=\n\n|\{|\[|$)/gi, '')
    .replace(/System Safety:\s*[\s\S]*?(?=\n\n|\{|\[|$)/gi, '')
    .replace(/We need to decide if user input is safe[\s\S]*?(?=\n\n|\{|\[|$)/gi, '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();

  const tryParse = (str: string): any => {
    try {
      const trimmed = str.trim().replace(/,\s*([\]}])/g, '$1');
      return JSON.parse(trimmed);
    } catch {
      try {
        const sanitized = str.replace(/[\u0000-\u001F\u007F-\u009F]/g, '').replace(/,\s*([\]}])/g, '$1');
        return JSON.parse(sanitized);
      } catch {
        return null;
      }
    }
  };

  let res = tryParse(cleaned);
  if (res !== null) return res;

  // 2. Find outermost curly braces {} or square brackets []
  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
    res = tryParse(cleaned.substring(firstBrace, lastBrace + 1));
    if (res !== null) return res;
  }

  const firstBracket = cleaned.indexOf('[');
  const lastBracket = cleaned.lastIndexOf(']');
  if (firstBracket !== -1 && lastBracket !== -1 && lastBracket > firstBracket) {
    res = tryParse(cleaned.substring(firstBracket, lastBracket + 1));
    if (res !== null) return res;
  }

  // 3. Regex scan for nested JSON objects
  const matches = cleaned.match(/\{[\s\S]*?\}/g);
  if (matches) {
    for (const match of matches) {
      res = tryParse(match);
      if (res !== null) return res;
    }
  }

  if (fallbackJson !== undefined) {
    return fallbackJson;
  }
  return {};
}

export async function generateClarifyingQuestions(
  userStory: string,
  customApiKey?: string,
  customModel?: string,
  callbacks?: StreamCallbacks
): Promise<string[]> {
  const apiKey = customApiKey || localStorage.getItem('human_model_openrouter_key') || DEFAULT_API_KEY;
  const requestedModel = customModel || localStorage.getItem('human_model_openrouter_model') || DEFAULT_MODEL;

  if (!apiKey || apiKey.trim() === '') {
    throw new Error('Brak klucza API. Zaloguj się lub podaj klucz API w ustawieniach.');
  }

  const trimmedKey = apiKey.trim();
  const prompt = `Działasz jako analityk kognitywno-behawioralny. Użytkownik podał opis sytuacji: "${userStory}".
Zadaj dokładnie 3 konkretne, precyzyjne pytania doprecyzowujące w języku polskim, które pozwolą ustalić chronologię i mechanizm zdarzenia (np. stan pobudzenia somatycznego, moment utraty dystansu poznawczego, reakcja otoczenia).

Zwróć wyłącznie poprawny obiekt JSON:
{
  "questions": [
    "Pytanie 1?",
    "Pytanie 2?",
    "Pytanie 3?"
  ]
}`;

  const candidateModels = [
    requestedModel,
    ...FALLBACK_MODELS.filter((m) => m !== requestedModel)
  ];

  callbacks?.onLog?.(`Generowanie pytań doprecyzowujących...`, 'info');

  for (const targetModel of candidateModels) {
    try {
      callbacks?.onLog?.(`Połączenie z modelem: ${targetModel}...`, 'info');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${trimmedKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://humanmodel.app',
          'X-Title': 'Human Model AI Tracer'
        },
        body: JSON.stringify({
          model: targetModel,
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3
        }),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        callbacks?.onLog?.(`Model ${targetModel} zwrócił kod ${response.status}. Przejście do kolejnego...`, 'warn');
        continue;
      }

      const data = await response.json();
      const raw = data.choices?.[0]?.message?.content;
      if (!raw) continue;

      const parsed = cleanJsonResponse(raw);
      if (Array.isArray(parsed.questions) && parsed.questions.length >= 3) {
        callbacks?.onLog?.(`Wygenerowano 3 pytania doprecyzowujące.`, 'success');
        return parsed.questions.slice(0, 3);
      }
    } catch (err: any) {
      callbacks?.onLog?.(`Model ${targetModel} nie odpowiedział: ${err.message}`, 'warn');
    }
  }

  callbacks?.onLog?.(`Zastosowano zestaw pytań bazowych.`, 'info');
  return [
    'Czy ta reakcja pojawiła się nagle, czy napięcie narastało stopniowo?',
    'Jakie sygnały płynęły z ciała i jak zareagowało otoczenie w punkcie kulminacyjnym?',
    'Czy w trakcie zdarzenia pojawiła się pauza na samoobserwację (Obserwator m1), czy impuls natychmiast zdeterminował działanie?'
  ];
}

async function callOpenRouterApiStream(
  apiKey: string,
  candidateModels: string[],
  systemPrompt: string,
  userContent: string,
  callbacks?: StreamCallbacks,
  stage?: 1 | 2 | 3
): Promise<{ rawContent: string; usedModel: string }> {
  const reasoningEffort = localStorage.getItem('human_model_reasoning_effort') || 'medium';
  let lastErrorMsg = '';

  for (const targetModel of candidateModels) {
    try {
      const payloadObject = {
        model: targetModel,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userContent }
        ],
        temperature: 0.2,
        stream: true,
        include_reasoning: true,
        reasoning: { effort: reasoningEffort },
        stream_options: { include_usage: true }
      };

      callbacks?.onRequestPayload?.(payloadObject, stage);
      callbacks?.onLog?.(`Połączenie SSE (Model: ${targetModel}, Reasoning: ${reasoningEffort})...`, 'info', stage);

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);

      const fetchStartTime = Date.now();
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'https://humanmodel.app',
          'X-Title': 'Human Model AI Tracer'
        },
        body: JSON.stringify(payloadObject),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorText = await response.text();
        let parsedMsg = errorText;
        try {
          const errJson = JSON.parse(errorText);
          if (errJson.error?.message) parsedMsg = errJson.error.message;
        } catch {}

        callbacks?.onLog?.(`Błąd modelu ${targetModel} (${response.status}): ${parsedMsg}`, 'warn', stage);
        lastErrorMsg = `(${response.status}) ${parsedMsg}`;
        continue;
      }

      callbacks?.onLog?.(`Połączenie SSE zaakceptowane (200 OK). Odczyt strumienia...`, 'success', stage);

      const reader = response.body?.getReader();
      if (!reader) throw new Error('Nie udało się utworzyć czytnika strumienia.');

      const decoder = new TextDecoder('utf-8');
      let buffer = '';
      let rawContent = '';
      let rawReasoning = '';
      let inThinkBlock = false;
      let promptTokens = Math.round(systemPrompt.length / 3.5);
      let completionTokens = 0;
      const startTime = Date.now();
      let firstTokenTime = 0;
      let providerDetected = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const decodedChunk = decoder.decode(value, { stream: true });
        buffer += decodedChunk;
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith(':')) continue;

          callbacks?.onRawSseChunk?.(trimmed, stage);

          if (trimmed === 'data: [DONE]') continue;

          if (trimmed.startsWith('data: ')) {
            try {
              const jsonStr = trimmed.slice(6);
              const parsed = JSON.parse(jsonStr);

              if (!providerDetected && (parsed.provider || parsed.model)) {
                providerDetected = true;
                callbacks?.onProviderInfo?.({
                  provider: parsed.provider || 'OpenRouter Auto Provider',
                  model: parsed.model || targetModel,
                  ttftMs: firstTokenTime ? firstTokenTime - fetchStartTime : Date.now() - fetchStartTime
                }, stage);
              }

              if (parsed.usage) {
                if (parsed.usage.prompt_tokens) promptTokens = parsed.usage.prompt_tokens;
                if (parsed.usage.completion_tokens) completionTokens = parsed.usage.completion_tokens;
              }

              const delta = parsed.choices?.[0]?.delta;
              if (delta) {
                if (delta.reasoning) {
                  rawReasoning += delta.reasoning;
                  callbacks?.onReasoning?.(delta.reasoning, stage);
                }

                if (delta.content) {
                  if (!firstTokenTime) firstTokenTime = Date.now();

                  let contentChunk = delta.content;

                  if (contentChunk.includes('<think>')) {
                    inThinkBlock = true;
                    const parts = contentChunk.split('<think>');
                    if (parts[0]) {
                      rawContent += parts[0];
                      callbacks?.onToken?.(parts[0], stage);
                    }
                    if (parts[1]) {
                      rawReasoning += parts[1];
                      callbacks?.onReasoning?.(parts[1], stage);
                    }
                  } else if (inThinkBlock && contentChunk.includes('</think>')) {
                    const parts = contentChunk.split('</think>');
                    rawReasoning += parts[0];
                    callbacks?.onReasoning?.(parts[0], stage);
                    inThinkBlock = false;
                    if (parts[1]) {
                      rawContent += parts[1];
                      callbacks?.onToken?.(parts[1], stage);
                    }
                  } else if (inThinkBlock) {
                    rawReasoning += contentChunk;
                    callbacks?.onReasoning?.(contentChunk, stage);
                  } else {
                    rawContent += contentChunk;
                    callbacks?.onToken?.(contentChunk, stage);
                  }

                  const durationSec = Math.max((Date.now() - (firstTokenTime || startTime)) / 1000, 0.1);
                  const estimatedCompletionTok = Math.round(rawContent.length / 4);
                  const speedTokSec = Math.round(estimatedCompletionTok / durationSec);

                  callbacks?.onMetrics?.({
                    promptTokens,
                    completionTokens: completionTokens || estimatedCompletionTok,
                    speedTokSec: Math.max(speedTokSec, 1),
                    durationMs: Date.now() - startTime
                  }, stage);
                }
              }
            } catch {}
          }
        }
      }

      if (rawContent.trim()) {
        const testParsed = cleanJsonResponse(rawContent, null);
        if (testParsed === null) {
          callbacks?.onLog?.(`Model ${targetModel} zwrócił odpowiedź niebędącą poprawnym JSON-em (np. wyłącznie raport bezpieczeństwa). Przejście do kolejnego modelu...`, 'warn', stage);
          lastErrorMsg = `Brak poprawnej struktury JSON w odpowiedzi z ${targetModel}`;
          continue;
        }
        return { rawContent, usedModel: targetModel };
      }
    } catch (err: any) {
      callbacks?.onLog?.(`Błąd zapytania dla ${targetModel}: ${err.message}`, 'warn');
      lastErrorMsg = err.message || 'Błąd SSE';
    }
  }

  throw new Error(`Wszystkie modele nie powiodły się. Ostatni błąd: ${lastErrorMsg}`);
}

export async function analyzeSituation(
  userStory: string,
  userAnswers?: Record<string, string>,
  customApiKey?: string,
  customModel?: string,
  callbacks?: StreamCallbacks,
  analysisMode: AnalysisMode = 'behavioral',
  dimensionFocus: DimensionFocus = 'balanced'
): Promise<SituationAnalysisResult> {
  const apiKey = customApiKey || localStorage.getItem('human_model_openrouter_key') || DEFAULT_API_KEY;
  const requestedModel = customModel || localStorage.getItem('human_model_openrouter_model') || DEFAULT_MODEL;

  if (!apiKey || apiKey.trim() === '') {
    throw new Error('Brak klucza API. Podaj klucz OpenRouter lub Google AI Studio w ustawieniach panelu AI.');
  }

  const trimmedKey = apiKey.trim();

  if (trimmedKey.startsWith('AIzaSy')) {
    callbacks?.onLog?.(`Wykryto klucz Google AI Studio (Gemini REST API)...`, 'info');
    const res = await analyzeWithGoogleDirect(userStory, userAnswers, trimmedKey, callbacks);
    res.initialStory = userStory;
    res.interviewAnswers = userAnswers;
    res.analysisMode = analysisMode;
    res.dimensionFocus = dimensionFocus;
    res.createdAt = new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' });
    return res;
  }

  const candidateModels = [
    requestedModel,
    ...FALLBACK_MODELS.filter((m) => m !== requestedModel)
  ];

  let formattedAnswersContext = '';
  if (userAnswers && Object.keys(userAnswers).length > 0) {
    formattedAnswersContext = '\nFakty z wywiadu doprecyzowującego:\n' +
      Object.entries(userAnswers)
        .map(([q, a]) => `- Pytanie: "${q}" -> Odpowiedź: "${a}"`)
        .join('\n') + '\n';
  }

  // ==========================================
  // ETAP 1: Fast Path Finder (~600 tokenów)
  // ==========================================
  callbacks?.onLog?.(`══════════════════════════════════════════════════════════════`, 'info');
  callbacks?.onLog?.(`▶ ETAP 1/3: Wyznaczanie ścieżki (Tryb: ${analysisMode.toUpperCase()})...`, 'info');
  callbacks?.onLog?.(`══════════════════════════════════════════════════════════════`, 'info');
  callbacks?.onStageProgress?.(1, 'Wyznaczanie ścieżki w modelu...');

  const compactNodes = formatNodesCompact(MIKRO_NODES);
  const compactLinks = formatLinksCompact(MIKRO_LINKS);

  let modeInstruction1 = 'Twoim celem jest wyznaczenie sekwencji węzłów (storyNodes) odzwierciedlającej dynamikę opisanej sytuacji.';
  if (analysisMode === 'literary') {
    modeInstruction1 = 'Twoim celem jest wyznaczenie sekwencji węzłów (storyNodes) odwzorowującej strukturę i motywy przewodnie utworu.';
  } else if (analysisMode === 'philosophical') {
    modeInstruction1 = 'Twoim celem jest wyznaczenie sekwencji węzłów (storyNodes) odwzorowującej pojęcia i założenia filozoficzne tekstu.';
  }

  const stage1Prompt = `Działasz jako silnik wnioskowania w systemie Human Model.
Twoim zadaniem jest odwzorowanie podanej treści na sekwencję przejść pomiędzy węzłami modelu kognitywno-behawioralnego.
${modeInstruction1}

Dostępne węzły:
${compactNodes}

Dozwolone przejścia:
${compactLinks}
${formattedAnswersContext}
Wymagania:
1. Węzeł 'm1' (Jaźń / Obserwator) uwzględnij WYŁĄCZNIE wtedy, gdy w opisie pojawia się realny dystans poznawczy, autorefleksja lub zauważenie własnego stanu. Jeśli opis przedstawia reakcję automatyczną lub impulsywną bez refleksji, NIE włączaj 'm1' do ścieżki.
2. Używaj wyłącznie dozwolonych przejść skierowanych zgodnie z kierunkiem strzałki (from -> to).
3. Sekwencja powinna liczyć od 4 do 8 węzłów (może zawierać pętlę zwrotną, jeśli sytuacja ma charakter samopodtrzymujący).
4. Odpowiedz wyłącznie poprawnym obiektem JSON w formacie:
{
  "storyNodes": ["m11", "m7", "m4", "m3", "m5", "m6"]
}`;

  let storyNodes: string[] = [];
  let matchedLinks: DomainLink[] = [];
  let detectedCycles: string[][] = [];
  let disconnectedGaps: Array<{ from: string; to: string }> = [];
  let usedModelName = requestedModel;

  try {
    const stage1Result = await callOpenRouterApiStream(
      trimmedKey,
      candidateModels,
      stage1Prompt,
      `Oto treść do analizy: "${userStory}"`,
      callbacks,
      1
    );

    usedModelName = stage1Result.usedModel;
    const parsedStage1 = cleanJsonResponse(stage1Result.rawContent, null);
    const validNodeIds = new Set(MIKRO_NODES.map((n) => n.id));
    const rawNodes = (parsedStage1?.storyNodes || []).filter((id: string) => validNodeIds.has(id));
    const pathExp = expandPathToValidGraphEdges(rawNodes.length > 0 ? rawNodes : (analysisMode === 'literary' ? ['m13', 'm8', 'm1', 'm7', 'm4', 'm3'] : ['m11', 'm7', 'm4', 'm3', 'm5', 'm6']));
    storyNodes = pathExp.expandedNodes;
    matchedLinks = pathExp.matchedLinks;
    detectedCycles = pathExp.detectedCycles;
    disconnectedGaps = pathExp.disconnectedGaps;
  } catch (err: any) {
    callbacks?.onLog?.(`[WARN] API OpenRouter niedostępne dla Etapu 1. Zastosowano wbudowaną heurystykę modelu...`, 'warn', 1);
    const fallbackDefaultNodes = analysisMode === 'literary'
      ? ['m13', 'm8', 'm1', 'm7', 'm4', 'm3']
      : ['m11', 'm7', 'm4', 'm3', 'm5', 'm6'];
    const pathExp = expandPathToValidGraphEdges(fallbackDefaultNodes);
    storyNodes = pathExp.expandedNodes;
    matchedLinks = pathExp.matchedLinks;
    detectedCycles = pathExp.detectedCycles;
    disconnectedGaps = pathExp.disconnectedGaps;
    usedModelName = 'Human Model Fallback Engine';
  }

  callbacks?.onLog?.(`[ETAP 1/3 Sukces]: Ścieżka wyznaczona (${storyNodes.join(' -> ')}).`, 'success', 1);
  callbacks?.onStageProgress?.(1, 'Ścieżka wyznaczona', { storyNodes, matchedLinks });

  // ==========================================
  // ETAP 2: Analiza Wielowymiarowa Kroków
  // ==========================================
  callbacks?.onLog?.(`══════════════════════════════════════════════════════════════`, 'info', 2);
  callbacks?.onLog?.(`▶ ETAP 2/3: Analiza wielowymiarowa kroków (Tryb: ${analysisMode.toUpperCase()}, Akcent: ${dimensionFocus.toUpperCase()})...`, 'info', 2);
  callbacks?.onLog?.(`══════════════════════════════════════════════════════════════`, 'info', 2);
  callbacks?.onStageProgress?.(2, 'Analiza wielowymiarowa kroków...');

  const activeNodesDefs = MIKRO_NODES.filter((n) => storyNodes.includes(n.id));
  const activeNodes3D = formatActiveNodes3D(activeNodesDefs);
  const activeLinks3D = formatActiveLinks3D(matchedLinks);
  const activeSatellitesCompact = formatActiveSatellitesCompact(storyNodes);

  let modeInstruction2 = '';
  if (analysisMode === 'literary') {
    modeInstruction2 = `WYMÓG TRYBU LITERACKIEGO:
Dla każdego kroku w "steps" podaj pole "quote" zawierające bezpośredni cytat (strofę lub wers) z tekstu użytkownika. Dopasuj cytat bezpośrednio do funkcji danego węzła.`;
  } else if (analysisMode === 'philosophical') {
    modeInstruction2 = `WYMÓG TRYBU FILOZOFICZNEGO:
Dla każdego kroku w "steps" podaj pole "quote" zawierające cytowany fragment, ideę lub pojęcie oraz przeprowadź analizę ontologiczną i fenomenologiczną.`;
  }

  let focusInstruction = '';
  if (dimensionFocus === 'philosophy') {
    focusInstruction = `GŁÓWNY NACISK: Poświęć szczególną uwagę perspektywie filozoficznej (stoicyzm, fenomenologia, epistemologia, anatta).`;
  } else if (dimensionFocus === 'psychology') {
    focusInstruction = `GŁÓWNY NACISK: Poświęć szczególną uwagę perspektywie psychologicznej (CBT, ACT, regulacja emocjonalna, fuzja poznawcza, schematy).`;
  } else if (dimensionFocus === 'science') {
    focusInstruction = `GŁÓWNY NACISK: Poświęć szczególną uwagę perspektywie naukowej (neurobiologia, kora przedczołowa, sieć DMN, neuroprzekaźniki, biochemia).`;
  }

  const stage2Prompt = `Działasz jako precyzyjny analityk kognitywistyki i fenomenologii w systemie Human Model.
Wyznaczono następującą sekwencję przejść: ${storyNodes.join(' -> ')}.

Wiedza dziedzinowa w 3 perspektywach (nauka, psychologia, filozofia) dla aktywnych węzłów i relacji:
${activeNodes3D}

${activeLinks3D}
${formattedAnswersContext}
${modeInstruction2}
${focusInstruction}

Dostępne pod-procesy (satelity konstelacji) dla aktywnych węzłów (opcjonalnie dopasuj "satelliteId", jeśli treść wyraźnie wskazuje konkretny pod-proces):
${activeSatellitesCompact}

Zasady analizy:
1. Wszelkie sformułowania w języku polskim, w precyzyjnym rejestrze naukowym i fenomenologicznym, bez kolokwializmów i anglicyzmów.
2. Dla każdego węzła w sekwencji (${storyNodes.join(', ')}) przygotuj element tablicy "steps":
   - "quote": bezpośredni cytat lub odniesienie do fragmentu wypowiedzi użytkownika.
   - "satelliteId": opcjonalne ID pod-procesu z listy powyżej (np. "sat_m4_anger" lub "sat_m3_catastrophizing"), wyłącznie gdy wynika z tekstu.
   - "trigger": bezpośredni bodziec wyzwalający.
   - "whatHappened": obserwowalna reakcja behawioralna lub poznawcza.
   - "whyItHappened": wielowymiarowy mechanizm (nauka, psychologia, filozofia) łączący kontekst z dynamiką węzła.
3. W "edgeExplanations" dla każdego przejścia podaj "transitionText" opisujący dynamikę transferu pobudzenia.

Zwróć wyłącznie poprawny obiekt JSON:
{
  "edgeExplanations": [
    { "fromNodeId": "m13", "toNodeId": "m8", "transitionText": "Przełamanie presji społecznej modyfikuje milczące założenia poznawcze." }
  ],
  "steps": [
    {
      "step": 1,
      "nodeId": "m13",
      "title": "Rezonans Interpersonalny",
      "quote": "You don't have to fit into the norm",
      "trigger": "Nacisk grupy na konformizm",
      "whatHappened": "Zawieszenie automatycznego dopasowywania się do oczekiwań otoczenia.",
      "whyItHappened": "Nauka: Wygaszenie automatycznej odpowiedzi układu neuronów lustrzanych na sygnały presji. Psychologia: Wzrost autonomii poznawczej i redukcja lęku przed odrzuceniem. Filozofia: Przejście od nieautentycznego podporządkowania (Das Man) do autonomicznego samookreślenia."
    }
  ]
}`;

  let steps: TraceStep[] = [];
  let edgeExplanations: EdgeExplanation[] = [];

  try {
    const stage2Result = await callOpenRouterApiStream(
      trimmedKey,
      candidateModels,
      stage2Prompt,
      `Oto treść: "${userStory}"`,
      callbacks,
      2
    );

    const parsedStage2 = cleanJsonResponse(stage2Result.rawContent, null);
    if (parsedStage2 && Array.isArray(parsedStage2.steps) && parsedStage2.steps.length > 0) {
      steps = parsedStage2.steps;
      edgeExplanations = parsedStage2.edgeExplanations || [];
    } else {
      throw new Error('Pusta struktura kroków w odpowiedzi API');
    }
  } catch (err: any) {
    callbacks?.onLog?.(`[WARN] API OpenRouter niedostępne dla Etapu 2. Zastosowano wbudowany mechanizm dekompozycji...`, 'warn', 2);
    
    const lines = userStory.split('\n').map(l => l.trim()).filter(l => l.length > 3);
    
    steps = storyNodes.map((nodeId, idx) => {
      const nodeDef = MIKRO_NODES.find(n => n.id === nodeId);
      const quote = lines[idx % lines.length] || `Wers ${idx + 1}`;
      
      let why = `Perspektywa naukowa: ${nodeDef?.science || 'Aktywacja struktur korowo-podkorowych.'} Perspektywa psychologiczna: ${nodeDef?.psychology || 'Proces poznawczo-afektywny.'} Perspektywa filozoficzna: ${nodeDef?.philosophy || 'Ujęcie fenomenologiczne.'}`;
      if (dimensionFocus === 'philosophy') {
        why = `Perspektywa filozoficzna: ${nodeDef?.philosophy || 'Analiza ontologiczna i epistemologiczna.'} | Psychologia: ${nodeDef?.psychology || ''} | Nauka: ${nodeDef?.science || ''}`;
      } else if (dimensionFocus === 'psychology') {
        why = `Perspektywa psychologiczna: ${nodeDef?.psychology || 'Regulacja afektu i kontrola wolicjonalna.'} | Filozofia: ${nodeDef?.philosophy || ''} | Nauka: ${nodeDef?.science || ''}`;
      } else if (dimensionFocus === 'science') {
        why = `Perspektywa naukowa: ${nodeDef?.science || 'Neurobiologia i dynamika neuroprzekaźników.'} | Psychologia: ${nodeDef?.psychology || ''} | Filozofia: ${nodeDef?.philosophy || ''}`;
      }

      return {
        step: idx + 1,
        nodeId: nodeId,
        title: nodeDef?.title || nodeId,
        quote: (analysisMode === 'literary' || analysisMode === 'philosophical') ? quote : undefined,
        trigger: `Aktywacja węzła ${nodeDef?.title || nodeId}`,
        whatHappened: nodeDef?.description || 'Przeniesienie pobudzenia w sekwencji przyczynowo-skutkowej.',
        whyItHappened: why,
        isSelfObserver: nodeId === 'm1'
      };
    });

    edgeExplanations = matchedLinks.map(l => ({
      fromNodeId: l.from,
      toNodeId: l.to,
      transitionText: `${l.label}: ${l.description}`
    }));
  }

  callbacks?.onLog?.(`[ETAP 2/3 Sukces]: Zakończono analizę wielowymiarową wszystkich kroków.`, 'success', 2);
  callbacks?.onStageProgress?.(2, 'Zakończono analizę wielowymiarową kroków', { steps, edgeExplanations });

  // ==========================================
  // ETAP 3: Synteza Systemowa i Protokół Operacyjny
  // ==========================================
  callbacks?.onLog?.(`══════════════════════════════════════════════════════════════`, 'info', 3);
  callbacks?.onLog?.(`▶ ETAP 3/3: Synteza systemowa i protokół operacyjny...`, 'info', 3);
  callbacks?.onLog?.(`══════════════════════════════════════════════════════════════`, 'info', 3);
  callbacks?.onStageProgress?.(3, 'Synteza systemowa i protokół operacyjny...');

  const activeLifehacks = activeNodesDefs
    .map((n) => `- ${n.title}: ${n.lifehack}`)
    .join('\n');

  const stage3Prompt = `Działasz jako analityk syntezy systemowej Human Model.
Kroki analizowanej sekwencji (tryb: ${analysisMode}): ${JSON.stringify(steps || [])}.
Wykryte pętle zwrotne: ${detectedCycles.length > 0 ? detectedCycles.map((c) => c.join(' -> ')).join('; ') : 'brak'}.
Status węzła m1 (Obserwator): ${storyNodes.includes('m1') ? 'obecny w ścieżce' : 'pominięty (reakcja automatyczna)'}.

Dostępne protokoły operacyjne dla aktywnych węzłów:
${activeLifehacks}

Sformułuj wnioski analityczne w języku polskim, wyraźnie rozdzielając opis rzeczywistego przebiegu od kontrfaktycznego punktu dźwigni:
1. "summary": Zwięzła synteza rzeczywistego przebiegu sytuacji (2-3 zdania).
2. "observerRoleSummary": Status Jaźni / Obserwatora (m1) w przebiegu zdarzenia: jeśli m1 wystąpiło w ścieżce, opisz jak działało; jeśli zostało pominięte, wskaż wprost, że reakcja przebiegła automatycznie bez aktywacji metauważności.
3. "rootCause": Przyczyna źródłowa oraz punkt zwrotny w dynamice kaskady.
4. "leveragePoint": Obiekt kontrfaktycznej interwencji wskazujący, gdzie przerwać pętlę:
   - "targetEdge": konkretna krawędź do przerwania (np. "m4 -> m5"),
   - "interventionNode": węzeł do aktywacji (np. "m1", "m10", "m12" lub "m2"),
   - "rationale": 1-2 zdania dlaczego interwencja w tym punkcie przerywa kaskadę.
5. "operationalLifehack": Konkretna, wykonalna procedura poznawcza, behawioralna lub somatyczna.

Zwróć wyłącznie poprawny obiekt JSON:
{
  "summary": "...",
  "observerRoleSummary": "...",
  "rootCause": "...",
  "leveragePoint": {
    "targetEdge": "m4 -> m5",
    "interventionNode": "m10 (Affect Labeling)",
    "rationale": "..."
  },
  "operationalLifehack": "..."
}`;

  const observerBypassed = !storyNodes.includes('m1');
  let summary = 'Sekwencja ukazuje przeniesienie napięcia z poziomu somatycznego na decyzyjny przy ograniczonej samoregulacji.';
  let observerRoleSummary = observerBypassed
    ? 'Reakcja przebiegła automatycznie bez aktywacji Jaźni / Obserwatora (m1): pobudzenie przeszło w działanie zanim pojawił się dystans poznawczy.'
    : 'Jaźń (m1) pojawiła się w sekwencji jako punkt możliwego zdystansowania się wobec dominującego pobudzenia.';
  let rootCause = 'Przeciążenie fizjologiczne i poznawcze osłabiło kontrolę wykonawczą, faworyzując szybką reakcję nawykową.';
  let leveragePoint: LeveragePoint = buildDefaultLeveragePoint(storyNodes, observerBypassed);
  let operationalLifehack = 'Wprowadź 10-sekundową pauzę somatyczną (wydłużony wydech) i nazwij emocję jednym precyzyjnym słowem przed podjęciem działania.';

  try {
    const stage3Result = await callOpenRouterApiStream(
      trimmedKey,
      candidateModels,
      stage3Prompt,
      `Treść: "${userStory}"`,
      callbacks,
      3
    );

    const parsedStage3 = cleanJsonResponse(stage3Result.rawContent, null);
    if (parsedStage3) {
      if (parsedStage3.summary) summary = parsedStage3.summary;
      if (parsedStage3.observerRoleSummary) observerRoleSummary = parsedStage3.observerRoleSummary;
      if (parsedStage3.rootCause) rootCause = parsedStage3.rootCause;
      if (parsedStage3.operationalLifehack) operationalLifehack = parsedStage3.operationalLifehack;
      if (parsedStage3.leveragePoint?.targetEdge && parsedStage3.leveragePoint?.rationale) {
        leveragePoint = {
          targetEdge: String(parsedStage3.leveragePoint.targetEdge),
          interventionNode: String(parsedStage3.leveragePoint.interventionNode || 'm1 / m12'),
          rationale: String(parsedStage3.leveragePoint.rationale)
        };
      }
    }
  } catch (err: any) {
    callbacks?.onLog?.(`[WARN] API OpenRouter niedostępne dla Etapu 3. Zastosowano domyślną syntezę modelu...`, 'warn', 3);
  }

  callbacks?.onLog?.(`[ETAP 3/3 Sukces]: Analiza sekwencji zakończona pomyślnie.`, 'success', 3);

  const patchedSteps = patchStepsToCoverExpandedNodes(steps, storyNodes);

  const finalResult: SituationAnalysisResult = {
    initialStory: userStory,
    interviewAnswers: userAnswers,
    createdAt: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }),
    analysisMode,
    dimensionFocus,
    summary,
    storyNodes,
    matchedLinks,
    edgeExplanations,
    steps: patchedSteps,
    observerRoleSummary,
    observerBypassed,
    detectedCycles,
    disconnectedGaps,
    leveragePoint,
    rootCause,
    operationalLifehack,
    usedModel: usedModelName
  };

  const sanitized = sanitizeAnalysisResult(finalResult);
  callbacks?.onStageProgress?.(3, 'Generowanie zakończone', { result: sanitized });

  return sanitized;
}

function sanitizeAnalysisResult(result: SituationAnalysisResult): SituationAnalysisResult {
  if (!result) return result;

  if (Array.isArray(result.edgeExplanations)) {
    result.edgeExplanations = result.edgeExplanations.map((edge) => {
      let text = edge.transitionText || '';
      const isEnglish = (
        /\b(Metabolic depletion|reduces glucose|Somatic tension|activates|Emotions fuel|Overwhelming thoughts|Loss of observer|Impulse overwhelms|Depleted willpower|relational action|impulsive|observer's|executive control|somatic stress)\b/i.test(text)
      );

      if (isEnglish) {
        const linkDef = MIKRO_LINKS.find((l) => l.from === edge.fromNodeId && l.to === edge.toNodeId);
        if (linkDef) {
          text = linkDef.label ? `${linkDef.label}: ${linkDef.description}` : linkDef.description;
        } else {
          const fromNode = MIKRO_NODES.find((n) => n.id === edge.fromNodeId);
          const toNode = MIKRO_NODES.find((n) => n.id === edge.toNodeId);
          text = `Przeniesienie sygnału z ${fromNode?.title || edge.fromNodeId} do ${toNode?.title || edge.toNodeId}.`;
        }
      }

      return {
        ...edge,
        transitionText: text
      };
    });
  }

  return result;
}

function patchStepsToCoverExpandedNodes(rawSteps: TraceStep[], expandedNodes: string[]): TraceStep[] {
  const stepsMap = new Map<string, TraceStep>();
  rawSteps.forEach((s) => stepsMap.set(s.nodeId, s));

  return expandedNodes.map((nodeId, idx) => {
    const nodeDef = MIKRO_NODES.find((n) => n.id === nodeId);
    const existing = stepsMap.get(nodeId);

    if (existing) {
      const satMeta = resolveSatelliteMeta(nodeId, existing.satelliteId);
      return {
        ...existing,
        ...satMeta,
        step: idx + 1,
        isSelfObserver: nodeId === 'm1'
      };
    }

    return {
      step: idx + 1,
      nodeId: nodeId,
      title: nodeDef?.title || nodeId,
      trigger: 'Ogniwo pośrednie przepływu systemowego',
      whatHappened: nodeDef?.description || 'Przeniesienie sygnału w układowym ciągu przyczynowym.',
      whyItHappened: `Aktywacja układu na poziomie ${nodeDef?.title || nodeId} w reakcji na narastające napięcie.`,
      isSelfObserver: nodeId === 'm1'
    };
  });
}

async function analyzeWithGoogleDirect(
  userStory: string,
  userAnswers?: Record<string, string>,
  apiKey?: string,
  callbacks?: StreamCallbacks
): Promise<SituationAnalysisResult> {
  const compactNodes = formatNodesCompact(MIKRO_NODES);
  const compactLinks = formatLinksCompact(MIKRO_LINKS);

  let formattedAnswers = '';
  if (userAnswers) {
    formattedAnswers = JSON.stringify(userAnswers);
  }

  callbacks?.onLog?.(`Wysyłanie zapytania do Google AI Studio REST API (Gemini 2.5 Flash)...`, 'info');

  const prompt = `Działasz jako precyzyjny analityk kognitywistyki w systemie Human Model.
Wszystkie opisy i analizy w wygenerowanym obiekcie JSON muszą być sformułowane w języku polskim, w ścisłym rejestrze naukowo-filozoficznym.

Węzły:
${compactNodes}

Krawędzie:
${compactLinks}

Wywiad doprecyzowujący: ${formattedAnswers}

Wymogi odnośnie kroków:
Dla każdego kroku pole "whyItHappened" musi łączyć 3 perspektywy:
- Perspektywa naukowa (neurobiologia, biochemia)
- Perspektywa psychologiczna (mechanizmy poznawczo-behawioralne, regulacja emocji)
- Perspektywa filozoficzna (fenomenologia, epistemologia, egzystencja)

Zwróć wyłącznie poprawny obiekt JSON:
{
  "summary": "Naukowa synteza mechaniki całej sytuacji (2-3 zdania)",
  "storyNodes": ["m11", "m7", "m4", "m3", "m1", "m5", "m2", "m6"],
  "edgeExplanations": [
    { "fromNodeId": "m11", "toNodeId": "m7", "transitionText": "Opis przeniesienia pobudzenia po polsku" }
  ],
  "steps": [
    {
      "step": 1,
      "nodeId": "m11",
      "title": "Biochemia / Stan Metaboliczny",
      "trigger": "Wielogodzinny wysiłek poznawczy bez regeneracji",
      "whatHappened": "Wyczerpanie rezerw metabolicznych kory przedczołowej",
      "whyItHappened": "Perspektywa naukowa: Przewlekły wysiłek poznawczy wiąże się z akumulacją glutaminianu w bocznej korze przedczołowej i adenozyny, co obniża gotowość do dalszej kontroli. Perspektywa psychologiczna: Model kosztu alternatywnego (Inzlicht, Kurzban) opisuje przełączenie z kontroli celowej na tańsze reakcje nawykowe. Perspektywa filozoficzna: Racjonalny namysł pozostaje uwarunkowany stanem nośnika somatycznego.",
      "isSelfObserver": false
    }
  ],
  "observerRoleSummary": "Rola Jaźni / Obserwatora w sekwencji",
  "rootCause": "Przyczyna źródłowa kaskady",
  "operationalLifehack": "Protokół operacyjny do zastosowania w momencie krytycznym"
}

Sytuacja: "${userStory}"`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    callbacks?.onLog?.(`Błąd Google AI Studio (${response.status}): ${errText}`, 'error');
    throw new Error(`Błąd Google AI Studio (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const rawContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawContent) throw new Error('Otrzymano pustą odpowiedź z Google AI Studio');

  callbacks?.onLog?.(`Otrzymano odpowiedź z Google AI Studio. Parsowanie JSON...`, 'success');

  const result: SituationAnalysisResult = cleanJsonResponse(rawContent);

  const validNodeIds = new Set(MIKRO_NODES.map((n) => n.id));
  const rawNodes = (result.storyNodes || []).filter((id) => validNodeIds.has(id));

  const pathExp = expandPathToValidGraphEdges(rawNodes.length > 0 ? rawNodes : ['m11', 'm7', 'm4', 'm3', 'm5', 'm6']);
  result.storyNodes = pathExp.expandedNodes;
  result.matchedLinks = pathExp.matchedLinks;
  result.detectedCycles = pathExp.detectedCycles;
  result.disconnectedGaps = pathExp.disconnectedGaps;
  result.observerBypassed = !result.storyNodes.includes('m1');
  if (!result.leveragePoint) {
    result.leveragePoint = buildDefaultLeveragePoint(result.storyNodes, result.observerBypassed);
  }
  result.steps = patchStepsToCoverExpandedNodes(result.steps || [], result.storyNodes);
  result.usedModel = 'Google AI Studio (Gemini 2.5 Flash)';

  return sanitizeAnalysisResult(result);
}
