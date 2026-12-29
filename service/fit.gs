
// ---- mutabiq: CV to job-posting fit analysis ----
// GET  ?fit=1&cv=...&job=...
// POST {cv, job}
var FIT_PROMPT = 'أنت محلل توظيف. لديك سيرة ذاتية وإعلان وظيفة. حلل التوافق بينهما بصدق.\n' +
  'قواعد صارمة:\n' +
  '- لا تخترع خبرة غير موجودة في السيرة. أي مهارة مطلوبة وغير مذكورة في السيرة تُحسب ناقصة.\n' +
  '- الاقتباس في evidence يجب أن يكون نصاً حرفياً من السيرة الذاتية.\n' +
  '- النقاط المقترحة يجب أن تعيد صياغة ما في السيرة فقط، بلا إضافة.\n' +
  'أعد JSON فقط بالشكل:\n' +
  '{"score":0-100,"verdict":"سطر واحد","matched":[{"skill":"...","evidence":"..."}],' +
  '"missing":["..."],"bullets":["...","...","..."]}\n\n' +
  'السيرة الذاتية:\n{cv}\n\nإعلان الوظيفة:\n{job}';

function fitAnalyze(cv, job) {
  var key = KEY;
  var prompt = FIT_PROMPT.replace('{cv}', cv.slice(0, 6000)).replace('{job}', job.slice(0, 6000));
  var res = UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + MODEL + ':generateContent', {
    method: 'post', contentType: 'application/json',
    headers: { 'x-goog-api-key': key },
    payload: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.2, maxOutputTokens: 1200, responseMimeType: 'application/json' }
    }),
    muteHttpExceptions: true
  });
  var text = '';
  try { text = JSON.parse(res.getContentText()).candidates[0].content.parts[0].text; } catch (e) {
    return { error: 'تعذر التحليل الآن' };
  }
  var out;
  try { out = JSON.parse(text); } catch (e) {
    var m = text.match(/\{[\s\S]*\}/);
    out = m ? JSON.parse(m[0]) : { error: 'صيغة غير مفهومة' };
  }
  return out;
}

function fitFromEvent(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) {}
  var cv = String(body.cv || e.parameter.cv || '').slice(0, 8000);
  var job = String(body.job || e.parameter.job || '').slice(0, 8000);
  if (cv.length < 40 || job.length < 40) return { error: 'السيرة أو الإعلان قصير جداً' };
  return fitAnalyze(cv, job);
}
