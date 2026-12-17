import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('飢餓遊戲兩篇文章共用單集，單集可返回兩篇文章', () => {
  const episodeSlug = 'episode-2c29ed3ea799ba9ea87a';
  const episode = readFileSync(`dist/podcast/${episodeSlug}/index.html`, 'utf8');
  for (const slug of ['hunger-games-haymitch-resistance', 'hunger-games-coin-revolution']) {
    const article = readFileSync(`dist/articles/${slug}/index.html`, 'utf8');
    assert.ok(article.includes(`/podcast/${episodeSlug}/`));
    assert.ok(episode.includes(`/articles/${slug}/`));
  }
  const rows = JSON.parse(readFileSync('src/data/podcast.json', 'utf8'));
  assert.equal(rows.filter((row) => row.slug === episodeSlug).length, 1);
});
