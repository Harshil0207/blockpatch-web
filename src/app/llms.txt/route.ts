import { GUIDES, SITE } from '@/content/site';

/**
 * llms.txt: a plain text overview for AI assistants and crawlers. Built from the same content
 * as the pages, so the summary and links stay in step with the site.
 */
export function GET() {
  const guides = GUIDES.map(guide => `- [${guide.h1}](${SITE.url}/${guide.slug}): ${guide.description}`).join('\n');

  const body = `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a block puzzle game for Android and iOS. Players drag colorful pieces onto a board, clear full rows and columns, and build combos that multiply each line they clear. The game offers Classic, Daily, Timed, and Custom modes.

## Key pages

- [Home](${SITE.url}/): overview, game modes, combo scoring, settings, and frequently asked questions
${guides}

## Facts

- Platforms: Android and iOS
- Genre: puzzle
- Modes: Classic, Daily, Timed, Custom
- Standard board is 8 by 8, and Custom boards range from 8 to 10
- Each set of three pieces refills after all three are placed
- Official site: ${SITE.officialUrl}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
