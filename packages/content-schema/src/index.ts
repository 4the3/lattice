import { z } from 'zod';

/** Draft schema. Production publishing must independently verify approvals of exact revisions. */
export const lessonManifestSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string().min(1),
    status: z.enum(['draft', 'published', 'withdrawn']),
    revision: z.number().int().positive(),
    objectives: z.array(z.string().min(1)).min(1),
    prerequisites: z.array(z.string().min(1)),
    sources: z.array(
      z
        .object({
          title: z.string().min(1),
          url: z.url().refine((value) => new URL(value).protocol === 'https:'),
          section: z.string().min(1),
          version: z.string().min(1),
        })
        .strict(),
    ),
  })
  .strict()
  .superRefine((lesson, ctx) => {
    if (lesson.status === 'published') {
      ctx.addIssue({
        code: 'custom',
        message:
          'Public publishing is disabled until independent review and release verification are implemented.',
      });
    }
  });

export type LessonManifest = z.infer<typeof lessonManifestSchema>;
