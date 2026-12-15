// BBSS is a display format, not a numeric sort key.
export function episodeOrder(tag) {
  if (typeof tag !== 'string' || !/^\d{4}$/.test(tag)) throw new Error('Bölüm etiketi BBSS formatında olmalıdır (məsələn, 0103).');
  const episode = Number(tag.slice(0, 2)), season = Number(tag.slice(2));
  if (!episode || !season) throw new Error('Bölüm və sezon sıfır ola bilməz.');
  return season * 100 + episode;
}

export function selectEpisodeCards(cards, {mode = 'auto', startTag, hasSeen = () => false, random = Math.random} = {}) {
  const start = mode === 'manual' ? episodeOrder(startTag) : 0;
  let earliest = Infinity, group = [];
  for (const card of cards) {
    if (!card.episodeTag || (mode !== 'level' && hasSeen(card))) continue;
    const order = episodeOrder(card.episodeTag);
    if (order < start || order > earliest) continue;
    if (order < earliest) { earliest = order; group = []; }
    group.push(card);
  }
  for (let i = group.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [group[i], group[j]] = [group[j], group[i]];
  }
  return group;
}

export function practiceEpisodePool(cards, {box, startTag, progress, tagged}) {
  if (!tagged) return cards;
  // Mixed decks may also contain cards moved from a regular deck.
  const plain = cards.filter(card => !card.episodeTag);
  if (plain.length && !startTag) {
    const episodes = cards.filter(card => card.episodeTag);
    if (!episodes.length) return plain;
    return [...practiceEpisodePool(episodes,{box,startTag,progress,tagged:true}),...plain];
  }
  const manual = startTag && (box === 'all' || box === 'new');
  if (box !== 'all' && box !== 'new') {
    // Explicit numeric/neutral levels use the oldest eligible episode first;
    // ordinary review selections keep their existing Leitner order.
    return (/^(?:[1-9]|1[0-2])$/.test(box) || box === 'neutral')
      ? selectEpisodeCards(cards, {mode:'level'})
      : cards;
  }
  const items = selectEpisodeCards(cards, {
    mode:manual ? 'manual' : 'auto', startTag,
    hasSeen:card => { const p = progress(card.id); return p.seenAt > 0 || p.reviews > 0; }
  });
  if (items.length || box === 'new') return items;
  return manual ? cards.filter(card => card.episodeTag && episodeOrder(card.episodeTag) >= episodeOrder(startTag)) : cards;
}

export function safeSeenAt(value) {
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
}

export function episodeCardKey(card, normalize) {
  const base = card.type + '|' + normalize(card.term);
  return card.episodeTag ? base + '|' + normalize(card.translation) : base;
}

export function firstEpisode(a,b) {
  if (!a.episodeTag) return b;
  if (!b.episodeTag) return a;
  return episodeOrder(b.episodeTag) < episodeOrder(a.episodeTag) ? b : a;
}
