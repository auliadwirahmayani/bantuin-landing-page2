// Isi dengan URL endpoint formulir (mis. Formspree/Google Apps Script) agar data minat tersimpan.
// Jika kosong, formulir hanya divalidasi dan menampilkan pesan mode pratinjau.
const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbyG70i1ZGZIkF29p8z__fP7gZYVluEpl9wio78Y4QW7T73Ld6pVWvXNixyC7VbEPK_3lw/exec";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Menu mobile */
const burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
$$("#menu a").forEach(a => a.addEventListener("click", () => {
  menu.classList.remove("open");
  burger.setAttribute("aria-expanded", "false");
}));

/* Tab cara kerja */
$$(".tab").forEach(tab => tab.addEventListener("click", () => {
  $$(".tab").forEach(t => t.setAttribute("aria-selected", t === tab));
  $$(".steps").forEach(p => p.classList.toggle("on", p.id === tab.getAttribute("aria-controls")));
}));

/* FAQ accordion */
$$(".q button").forEach(btn => btn.addEventListener("click", () => {
  const open = btn.getAttribute("aria-expanded") === "true";
  $$(".q button").forEach(b => b.setAttribute("aria-expanded", "false"));
  btn.setAttribute("aria-expanded", String(!open));
}));

/* Animasi muncul + bar survei */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-w]", e.target).forEach(i => (i.style.width = i.dataset.w + "%"));
  io.unobserve(e.target);
}), { threshold: 0.2 }) : null;
$$(".rv").forEach(el => (io ? io.observe(el) : (el.classList.add("in"), $$("[data-w]", el).forEach(i => (i.style.width = i.dataset.w + "%")))));

/* Formulir */
const form = $("#form"), ok = $("#ok");
const gReq = $("#g-req"), gTsk = $("#g-tsk");

$$('input[name="peran"]').forEach(r => r.addEventListener("change", () => {
  gReq.classList.toggle("hide", r.value !== "Requester");
  gTsk.classList.toggle("hide", r.value !== "Tasker");
}));

const setErr = (field, msg) => {
  const box = field.closest(".fld"), out = $(".err", box);
  box.classList.toggle("bad", !!msg);
  out.hidden = !msg;
  out.textContent = msg || "";
  return !msg;
};

form.addEventListener("submit", async e => {
  e.preventDefault();
  ok.hidden = true;
  const v = n => form.elements[n].value.trim();
  const peran = (form.querySelector('input[name="peran"]:checked') || {}).value;
  let valid = true;
  valid = setErr(form.nama, v("nama").length < 3 ? "Tulis nama lengkapmu (minimal 3 karakter)." : "") && valid;
  const wa = v("whatsapp").replace(/[\s-]/g, "");
  valid = setErr(form.whatsapp, /^(\+62|62|0)8\d{8,12}$/.test(wa) ? "" : "Nomor WhatsApp belum benar. Contoh: 081234567890.") && valid;
  valid = setErr(form.domisili, v("domisili").length < 3 ? "Isi domisilimu." : "") && valid;
  valid = setErr($('input[name="peran"]'), peran ? "" : "Pilih salah satu peran.") && valid;
  let minat = [];
  if (peran === "Requester") {
    const l = form.querySelector('input[name="layanan"]:checked');
    valid = setErr($('input[name="layanan"]'), l ? "" : "Pilih layanan yang kamu butuhkan.") && valid;
    if (l) minat = [l.value];
  } else if (peran === "Tasker") {
    minat = $$('input[name="pekerjaan"]:checked').map(c => c.value);
    valid = setErr($('input[name="pekerjaan"]'), minat.length ? "" : "Pilih minimal satu pekerjaan.") && valid;
  }
  if (!valid) { const bad = $(".bad input, .bad select", form); if (bad) bad.focus(); return; }

  const data = { nama: v("nama"), whatsapp: wa, domisili: v("domisili"), peran, minat };
  if (!FORM_ENDPOINT) {
    ok.textContent = "Data sudah valid. Mode pratinjau: formulir belum terhubung ke penyimpanan data.";
    ok.hidden = false;
    return;
  }
try {
  await fetch(FORM_ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    redirect: "follow",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(data)
  });

  form.reset();
  gReq.classList.add("hide");
  gTsk.classList.add("hide");

  ok.textContent = "Terima kasih! Permintaan pendaftaran sedang diproses. Tim BantuIn akan menghubungi melalui WhatsApp.";
} catch (error) {
  console.error("Gagal mengirim formulir:", error);
  ok.textContent = "Maaf, pengiriman formulir gagal. Silakan coba lagi.";
}
  ok.hidden = false;
});

// Tandai bahwa JavaScript siap; animasi hanya disembunyikan setelah skrip berhasil dijalankan.
document.documentElement.classList.add("js-ready");
