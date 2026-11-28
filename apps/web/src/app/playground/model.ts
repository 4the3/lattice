export type Identity = 'mira' | 'jonas' | 'guest';
export const documents = [
  {
    id: '101',
    title: 'Launch notes',
    owner: 'mira',
    body: 'Draft launch: Monday. Review the release checklist first.',
  },
  {
    id: '102',
    title: 'Incident checklist',
    owner: 'jonas',
    body: 'Confirm scope, preserve the supplied evidence, then record the timeline.',
  },
] as const;
export interface ModelInput {
  identity: Identity;
  documentId: string;
  enforceOwnership: boolean;
}
export function evaluate(input: ModelInput) {
  const document = documents.find((item) => item.id === input.documentId);
  if (input.identity === 'guest')
    return { status: 401, label: 'Unauthenticated', body: '{ "error": "Sign in required" }' };
  if (!document)
    return { status: 404, label: 'Not found', body: '{ "error": "Document not found" }' };
  if (input.enforceOwnership && document.owner !== input.identity)
    return { status: 403, label: 'Forbidden', body: '{ "error": "You do not own this document" }' };
  return {
    status: 200,
    label: 'OK',
    body: JSON.stringify(
      { id: document.id, title: document.title, content: document.body },
      null,
      2,
    ),
  };
}
export function checks(enforceOwnership: boolean) {
  return (['mira', 'jonas', 'guest'] as const).flatMap((identity) =>
    documents.map((document) => {
      const actual = evaluate({ identity, documentId: document.id, enforceOwnership }).status;
      const expected = identity === 'guest' ? 401 : document.owner === identity ? 200 : 403;
      return { identity, document: document.id, expected, actual, passed: actual === expected };
    }),
  );
}
