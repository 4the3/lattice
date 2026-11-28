import assert from 'node:assert/strict';
import test from 'node:test';
import { lessonManifestSchema } from './index.ts';

const draft = {
  id: 'workspace-sample',
  title: 'Workspace sample',
  status: 'draft',
  revision: 1,
  objectives: ['Verify the draft content contract'],
  prerequisites: [],
  sources: [],
};
test('drafts may remain unsourced while being developed', () => {
  assert.equal(lessonManifestSchema.parse(draft).status, 'draft');
});
test('changing metadata cannot bypass the unimplemented publication review', () => {
  assert.equal(lessonManifestSchema.safeParse({ ...draft, status: 'published' }).success, false);
});
test('source records need an explicit applicable version and section', () => {
  assert.equal(
    lessonManifestSchema.safeParse({
      ...draft,
      sources: [{ title: 'Reference', url: 'https://example.com' }],
    }).success,
    false,
  );
});
