// Firebase is optional. Without VITE_FIREBASE_* in .env the site still builds and runs:
// the brief builder opens the visitor's mail app and /portal shows a coming-soon note.
// The SDK is loaded only when it is used, so visitors who never send a brief never download it.
import type { FirebaseApp } from 'firebase/app';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

export const hasFirebase = Boolean(config.apiKey && config.projectId && config.appId);

export async function firebaseApp(): Promise<FirebaseApp> {
  const { getApps, initializeApp } = await import('firebase/app');
  return getApps()[0] ?? initializeApp(config);
}

/** Save a brief from the contact section. Returns false when Firebase isn't configured. */
export async function saveBrief(data: { have: string; needs: string[]; line: string; contact: string; text: string }) {
  if (!hasFirebase) return false;
  const { getFirestore, collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  await addDoc(collection(getFirestore(await firebaseApp()), 'briefs'), {
    ...data,
    createdAt: serverTimestamp(),
    source: typeof location !== 'undefined' ? location.href : '',
  });
  return true;
}

// ---- help assistant (Firebase AI Logic, Gemini Developer API)

// The model can be changed without touching code: set VITE_GEMINI_MODEL in .env.
const MODEL = (import.meta.env.VITE_GEMINI_MODEL as string | undefined) || 'gemini-3.5-flash-lite';
// App Check keeps other sites and scripts from spending the project's quota. Optional, strongly advised.
const RECAPTCHA_KEY = import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined;

type Session = { sendMessageStream(text: string): Promise<{ stream: AsyncIterable<{ text(): string }> }> };
let session: Promise<Session> | null = null;

async function startSession(instruction: string): Promise<Session> {
  const app = await firebaseApp();
  if (RECAPTCHA_KEY) {
    const { initializeAppCheck, ReCaptchaEnterpriseProvider } = await import('firebase/app-check');
    initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_KEY), isTokenAutoRefreshEnabled: true });
  }
  const { getAI, getGenerativeModel, GoogleAIBackend } = await import('firebase/ai');
  const model = getGenerativeModel(getAI(app, { backend: new GoogleAIBackend() }), {
    model: MODEL,
    systemInstruction: instruction,
    generationConfig: { maxOutputTokens: 300, temperature: 0.2 },
  });
  return model.startChat();
}

/**
 * Ask the assistant one question in the visitor's running conversation. `onText` receives the
 * answer as it is written. Throws when Firebase is not configured or the model cannot be reached;
 * the caller then falls back to the FAQ.
 */
export async function askAssistant(question: string, instruction: string, onText: (soFar: string) => void): Promise<string> {
  if (!hasFirebase) throw new Error('Firebase is not configured');
  session ??= startSession(instruction);
  let chat: Session;
  try { chat = await session; } catch (e) { session = null; throw e; }
  const result = await chat.sendMessageStream(question);
  let answer = '';
  for await (const chunk of result.stream) {
    answer += chunk.text();
    if (answer) onText(answer);
  }
  return answer;
}
