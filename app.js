const API = 'https://script.google.com/macros/s/AKfycbzE1Ds92qBZWmoB5PdZCSLm-VcgYkTA8jMnGGyZHSIU5rxoJn-N_BcOjAvbpIq4EaHS/exec';
const $ = s => document.querySelector(s);
const cv = $('#cv'), job = $('#job'), go = $('#go'), out = $('#out'), hint = $('#hint');
const esc = s => String(s || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function render(d) {
  out.hidden = false;
  const score = Math.max(0, Math.min(100, Number(d.score) || 0));
  $('#score').textContent = score;
  const deg = score * 3.6;
  const color = score >= 70 ? '#047857' : score >= 45 ? '#1d4ed8' : '#b91c1c';
  $('#ring').style.background = 'conic-gradient(' + color + ' ' + deg + 'deg,#e5e7eb ' + deg + 'deg)';
  $('#verdict').textContent = d.verdict || '';
  $('#matched').innerHTML = (d.matched || []).map(m =>
    '<li><strong>' + esc(m.skill) + '</strong><em>«' + esc(m.evidence) + '»</em></li>').join('') || '<li>لا شيء مطابق صريح</li>';
  $('#missing').innerHTML = (d.missing || []).map(m => '<li>' + esc(m) + '</li>').join('') ||
    '<li style="background:#d1fae5;color:#065f46">لا نقص ظاهر</li>';
  $('#bullets').innerHTML = (d.bullets || []).map(b => '<li>' + esc(b) + '</li>').join('');
}

async function analyze() {
  const c = cv.value.trim(), j = job.value.trim();
  if (c.length < 40 || j.length < 40) { hint.textContent = 'السيرة والإعلان لازم يكونوا أطول من كده'; return; }
  go.disabled = true; hint.textContent = 'بيقرأ الإعلان ويقارن…';
  try {
    const r = await fetch(API + '?fit=1&cv=' + encodeURIComponent(c) + '&job=' + encodeURIComponent(j));
    const d = await r.json();
    if (d.error) { hint.textContent = d.error; } else { render(d); hint.textContent = 'التحليل جاهز'; }
  } catch (e) { hint.textContent = 'تعذر الاتصال بالخدمة، جرّب تاني'; }
  finally { go.disabled = false; }
}
go.addEventListener('click', analyze);
