const $ = id => document.getElementById(id);
const sections = {
  top: 'Başlanğıc', upcoming: 'Tezliklə', films: 'Film seçimi', quiz: 'Mini-test',
  cards: 'Fləşkartlar', leitner: 'Leitner', music: 'Musiqi', dictionary: 'Lüğət', join: 'Erkən giriş',
};
const stages = {
  visits: 'Səhifəni açdı', ctaSeen: 'WhatsApp düyməsini gördü', ctaClicks: 'WhatsApp düyməsinə toxundu',
  messages: 'WhatsApp-da yazdı', invited: 'Dəvət aldı', registered: 'Hesab açdı',
};
let report;

function renderRows(node, labels, values) {
  node.replaceChildren();
  for (const [key, label] of Object.entries(labels)) {
    const row = node.insertRow();
    row.insertCell().textContent = label;
    row.insertCell().textContent = values[key] ?? 0;
  }
}

function renderGrid() {
  const section = $('section').value;
  const points = report.clicks.filter(click => click.section === section);
  const peak = Math.max(0, ...points.map(click => click.visits));
  const byCell = new Map(points.map(point => [point.y * 10 + point.x, point.visits]));
  const grid = $('grid');
  grid.replaceChildren();
  grid.setAttribute('aria-label', sections[section] + ' bölməsində kliklərin 10 × 10 xəritəsi');
  for (let i = 0; i < 100; i++) {
    const cell = document.createElement('span');
    const count = byCell.get(i);
    if (count) {
      cell.textContent = count;
      cell.style.background = 'hsl(' + Math.round(48 - 43 * count / peak) + ' 86% ' +
        Math.round(91 - 32 * count / peak) + '%)';
    }
    grid.append(cell);
  }
  $('top-cell').textContent = peak ? 'Ən çox toxunulan xana: ' + peak + ' ziyarət.' : 'Bu bölmədə klik qeydə alınmayıb.';
}

function authHeaders() {
  if (!$('key').reportValidity()) throw new Error('İdarəetmə açarını daxil et.');
  return { Authorization: 'Bearer ' + $('key').value.trim() };
}

async function readResult(response) {
  if (response.ok) return response.json();
  if (response.status === 401) throw new Error('İdarəetmə açarı qəbul edilmədi.');
  if (response.status === 404) throw new Error('İstinad koduna uyğun ziyarət tapılmadı.');
  throw new Error('Sorğu tamamlanmadı. Bir qədər sonra yenidən cəhd et.');
}

for (const [id, label] of Object.entries(sections)) $('section').add(new Option(label, id));
$('section').addEventListener('change', renderGrid);
$('report').addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.submitter;
  button.disabled = true;
  $('report-status').textContent = 'Yüklənir…';
  $('results').hidden = true;
  try {
    const query = new URLSearchParams({ device: $('device').value, days: $('days').value });
    report = await readResult(await fetch('/api/heatmap?' + query, { headers: authHeaders() }));
    renderRows($('funnel'), stages, report.funnel);
    renderRows($('reach'), sections, report.sections);
    renderGrid();
    $('results').hidden = false;
    $('report-status').textContent = '';
  } catch (error) {
    $('report-status').textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

$('invitations').addEventListener('submit', async event => {
  event.preventDefault();
  const button = event.submitter;
  const action = button.value;
  const reference = $('reference').value.trim().toLowerCase() || null;
  if ((reference && !/^[a-f0-9]{12}$/.test(reference)) || (action === 'message' && !reference)) {
    $('invite-status').textContent = 'Mesajdakı 12 simvolluq kodu daxil et.';
    return;
  }
  button.disabled = true;
  $('output').hidden = true;
  $('invite-link').value = '';
  $('invite-status').textContent = 'Göndərilir…';
  try {
    const result = await readResult(await fetch('/api/invitations', {
      method: 'POST',
      headers: { ...authHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, reference }),
    }));
    if (result.token) {
      $('invite-link').value = new URL('/practice.html#invite=' + result.token, location.origin).href;
      $('output').hidden = false;
    }
    $('invite-status').textContent = result.token ? 'Dəvət hazırdır.' : 'Müraciət qeydə alındı.';
  } catch (error) {
    $('invite-status').textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('invite-link').value);
    $('invite-status').textContent = 'Dəvət linki kopyalandı.';
  } catch {
    $('invite-link').select();
  }
});
