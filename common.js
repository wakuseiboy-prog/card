// 공통 기능: 데이터 불러오기, 파일 이름, 학습 기록
(function () {
  const params = new URLSearchParams(location.search);
  const PREVIEW = params.has("preview");

  // 관리자 페이지의 미리보기: 저장 전 초안을 사용
  if (PREVIEW) {
    try {
      const d = localStorage.getItem("kc_draft_data");
      const c = localStorage.getItem("kc_draft_config");
      const sp = localStorage.getItem("kc_draft_speak");
      if (d) window.LESSONS = JSON.parse(d);
      if (sp) window.SPEAK = JSON.parse(sp);
      if (c) window.CONFIG = JSON.parse(c);
    } catch (e) {}
  }

  const C = window.CONFIG || {};
  const dir = C.mediaDir || "";

  function speakSet(id) { return (window.SPEAK || []).find(s => s.id === String(id)); }
  function lesson(no) { return (window.LESSONS || []).find(l => l.no === Number(no)); }

  function sentImg(no, i, s)   { const l = lesson(no) || {}; return s.img || `${dir}${no}-${i + 1}.${l.imgExt || C.imgExt || "png"}`; }
  function sentAudio(no, i, s) { return s.audio || `${dir}${no}-${i + 1}.${C.audioExt || "mp3"}`; }
  function wordAudio(no, i, w) { return w.audio || `${dir}${no}-w${i + 1}.${C.audioExt || "mp3"}`; }
  function wordImg(no, i, w)   { return w.img || ""; }

  // 학습 기록 (학생 휴대폰에 저장)
  const KEY = "kc_marks";
  function loadMarks() {
    try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { return {}; }
  }
  function saveMarks(m) {
    try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {}
  }
  function mark(id, ok) { const m = loadMarks(); m[id] = ok ? 1 : 0; saveMarks(m); }

  // 모드별로 그 과의 카드 목록 만들기
  function cards(mode, no) {
    if (mode === "speak") {
      const s = speakSet(no);
      if (!s) return [];
      const sd = C.speakDir || "";
      return (s.items || []).map((it, i) => ({
        id: `s:${s.id}:${i}`, no: s.id, ko: it.ko, ja: it.ja, kanji: "", img: it.img || "",
        audio: it.audio || `${sd}${s.id}-${String(i + 1).padStart(2, "0")}.${C.audioExt || "mp3"}`
      }));
    }
    const l = lesson(no);
    if (!l) return [];
    if (mode === "word") {
      return (l.words || []).map((w, i) => ({
        id: `w:${no}:${i}`, no, ko: w.ko, ja: w.ja, kanji: w.kanji || "",
        img: wordImg(no, i, w), audio: wordAudio(no, i, w)
      }));
    }
    const p = mode === "listen" ? "l" : "m";
    return (l.sentences || []).map((s, i) => ({
      id: `${p}:${no}:${i}`, no, ko: s.ko, ja: s.ja, kanji: "",
      img: sentImg(no, i, s), audio: sentAudio(no, i, s)
    }));
  }

  function published(mode) {
    if (mode === "speak") return (C.speak || []).map(String).filter(id => speakSet(id));
    const key = mode === "listen" ? "listening" : mode === "word" ? "words" : "meaning";
    return (C[key] || []).filter(no => lesson(no)).sort((a, b) => a - b);
  }

  window.KC = { PREVIEW, C, lesson, speakSet, cards, published, loadMarks, mark,
                withPreview: url => PREVIEW ? url + (url.includes("?") ? "&" : "?") + "preview=1" : url };
})();
