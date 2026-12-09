// Episode tags use BBSS (episode, season).
export function episodeOrder(tag) {
  if (!/^\d{4}$/.test(tag ?? '')) throw new Error('Invalid episode tag');
  const episode = Number(tag.slice(0,2)), season = Number(tag.slice(2));
  if (!episode || !season) throw new Error('Invalid episode tag');
  return season * 100 + episode;
}

// Pass only cards eligible under the existing Leitner rules.
// hasSeen must reflect persisted first exposure, not current level.
export function selectEpisodeCards(cards, {mode='auto', startTag, hasSeen=()=>false, random=Math.random}={}) {
  let eligible = cards.filter(c=>c.episodeTag);
  if (mode==='auto') eligible=eligible.filter(c=>!hasSeen(c));
  if (mode==='manual') {
    const start=episodeOrder(startTag);
    eligible=eligible.filter(c=>episodeOrder(c.episodeTag)>=start && !hasSeen(c));
  }
  if (!eligible.length) return [];
  const earliest=Math.min(...eligible.map(c=>episodeOrder(c.episodeTag)));
  const group=eligible.filter(c=>episodeOrder(c.episodeTag)===earliest);
  for(let i=group.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [group[i],group[j]]=[group[j],group[i]];
  }
  return group;
}
