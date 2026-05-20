"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Expand,
} from "lucide-react";

type Page =
  | "home"
  | "katalog"
  | "stoneDetail"
  | "hakkimizda"
  | "projeler"
  | "projectDetail"
  | "iletisim";

type Stone = {
  title: string;
  img: string;
  desc: string;
};

type Project = {
  title: string;
  location: string;
  img: string;
  desc: string;
};

const catalog: Stone[][] = [
  [
    {
      title: "Arktik Beyaz",
      img: "/catalog/arktik-beyaz.png",
      desc: "Aydınlık mekanlar, banyo, mutfak ve modern zemin uygulamaları için ferah bir premium yüzey.",
    },
    {
      title: "Bakır Pırıltısı",
      img: "/catalog/Bakir-Piriltisi.png",
      desc: "Sıcak tonları ve metalik hissiyle lobi, tezgah ve dekoratif duvarlarda güçlü bir imza bırakır.",
    },
    {
      title: "Carrara Damarlı",
      img: "/catalog/Carrara-Damarli.png",
      desc: "Klasik İtalyan estetiğini modern çizgiyle buluşturan zarif damar yapısına sahip seçki.",
    },
    {
      title: "Damarlı Yeşim",
      img: "/catalog/Damarli-Yesim.png",
      desc: "Doğal taş hissini yeşil tonlarla güçlendiren özel, karakterli ve lüks bir yüzey.",
    },
    {
      title: "Granit Gri",
      img: "/catalog/Granit-Gri.png",
      desc: "Dayanıklı, sade ve modern alanlar için güçlü gri tonlara sahip zamansız bir seçenek.",
    },
    {
      title: "Nero Siyah",
      img: "/catalog/Nero-Siyah.png",
      desc: "Kontrast, derinlik ve premium görünüm isteyen projelerde çarpıcı siyah mermer etkisi.",
    },
  ],
];

const projects: Project[] = [
  {
    title: "Villa İç Mekan Mermer Uygulaması",
    location: "Adana / Türkiye",
    img: "/projects/villa.png",
    desc: "Villa iç mekanında premium mermer yüzeyler, modern çizgiler ve yüksek işçilik kalitesiyle uygulanmıştır.",
  },
  {
    title: "Otel Lobi Zemin & Duvar Kaplama",
    location: "Kuzey Kıbrıs",
    img: "/projects/otel-zemin.png",
    desc: "Otel lobi alanında zemin ve duvar kaplamalarıyla güçlü, şık ve prestijli bir atmosfer oluşturulmuştur.",
  },
  {
    title: "Mutfak Tezgahı ve Ada Uygulaması",
    location: "Türkiye",
    img: "/projects/mutfak-tezgahi.png",
    desc: "Mutfak tezgahı ve ada uygulamasında dayanıklı, estetik ve kullanışlı premium mermer çözümleri tercih edilmiştir.",
  },
];

export default function Page() {
  const [active, setActive] = useState<Page>("home");
  const [menu, setMenu] = useState(false);
  const [index, setIndex] = useState(0);
  const [selectedStone, setSelectedStone] = useState<Stone | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [fullscreen, setFullscreen] = useState(false);

  const go = (p: Page) => {
    setMenu(false);
    setTimeout(() => setActive(p), 250);
  };

  const openStone = (stone: Stone) => {
    setSelectedStone(stone);
    go("stoneDetail");
  };

  const openProject = (project: Project) => {
    setSelectedProject(project);
    go("projectDetail");
  };

  return (
    <main className="relative h-screen overflow-hidden bg-black text-white">
      <LuxuryBG />

      <div className="pointer-events-none fixed inset-0 z-[50] opacity-20">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[140px]" />
      </div>

      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between px-6 py-6">
        <button
          onClick={() => go("home")}
          className="text-xs uppercase tracking-[0.4em]"
        >
          İMZA MERMER
        </button>

        <button
          onClick={() => setMenu(true)}
          className="flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.3em] backdrop-blur-xl transition hover:bg-white hover:text-black"
        >
          Menü <Menu size={18} />
        </button>
      </header>

      <a
        href="https://wa.me/905326894637?text=Merhaba%20İmza%20Mermer,%20projem%20için%20teklif%20almak%20istiyorum."
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-[80] flex items-center gap-3 rounded-full border border-white/20 bg-white px-5 py-4 text-xs font-medium uppercase tracking-[0.25em] text-black shadow-2xl transition hover:scale-105"
      >
        <MessageCircle size={18} />
        WhatsApp
      </a>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            className="fixed inset-0 z-[100] bg-black/95 p-10 backdrop-blur-2xl"
          >
            <div className="flex justify-end">
              <button onClick={() => setMenu(false)}>
                <X />
              </button>
            </div>

            <div className="mt-20 flex flex-col gap-8 text-5xl font-light md:text-7xl">
              {[
                ["Katalog", "katalog"],
                ["Projeler", "projeler"],
                ["Hakkımızda", "hakkimizda"],
                ["İletişim", "iletisim"],
              ].map(([label, page]) => (
                <button
                  key={page}
                  onClick={() => go(page as Page)}
                  className="flex justify-between border-b border-white/10 pb-5 transition hover:pl-4"
                >
                  {label}
                  <ArrowUpRight />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.section
          key={active}
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 h-screen w-screen overflow-y-auto"
        >
          {active === "home" && (
            <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
              <p className="mb-6 text-xs tracking-[0.5em] text-zinc-500">
                PREMIUM DÖKÜM MERMER
              </p>

              <h1 className="max-w-5xl text-6xl font-light md:text-8xl">
                Taşa imza atıyoruz.
              </h1>

              <p className="mt-8 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
                2007 yılından bu yana estetik, dayanıklılık ve kusursuz işçilik
                anlayışıyla mermer projelerine premium dokunuş katıyoruz.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => go("katalog")}
                  className="rounded-full border border-white/20 px-8 py-4 text-xs uppercase tracking-[0.25em] transition hover:bg-white hover:text-black"
                >
                  Kataloğa Git
                </button>

                <button
                  onClick={() => go("iletisim")}
                  className="rounded-full bg-white px-8 py-4 text-xs uppercase tracking-[0.25em] text-black transition hover:scale-105"
                >
                  Teklif Al
                </button>
              </div>

              <div className="mt-16 grid w-full max-w-3xl grid-cols-3 gap-3 text-center">
                {[
                  ["17+", "Yıl Tecrübe"],
                  ["TR & KKTC", "Uygulama Alanı"],
                  ["Premium", "İşçilik"],
                ].map(([num, label]) => (
                  <div
                    key={label}
                    className="rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                  >
                    <div className="text-2xl font-light">{num}</div>
                    <div className="mt-2 text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {active === "katalog" && (
            <div className="px-6 pt-28 md:px-14">
              <div className="mb-10 flex justify-between">
                <h2 className="text-5xl font-light md:text-7xl">Taş Seçkisi</h2>
                <div className="text-xs text-zinc-500">01 / 01</div>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {catalog[index].map((item) => (
                  <motion.button
                    key={item.title}
                    type="button"
                    onClick={() => openStone(item)}
                    whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ transformStyle: "preserve-3d" }}
                    className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 text-left shadow-2xl outline-none transition [perspective:1000px] hover:border-white/30"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="h-[240px] w-full object-cover transition duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-2xl font-light">{item.title}</h3>
                      <p className="mt-3 text-sm text-zinc-500">
                        Detaylı incelemek için tıkla.
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>

              <div className="mt-10 flex justify-between">
                <button className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm opacity-50">
                  <ArrowLeft size={16} /> Önceki
                </button>

                <button className="flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm opacity-50">
                  Sonraki <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {active === "stoneDetail" && selectedStone && (
            <div className="min-h-screen px-6 pt-28 md:px-14">
              <button
                onClick={() => go("katalog")}
                className="mb-8 flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.25em] transition hover:bg-white hover:text-black"
              >
                <ArrowLeft size={16} />
                Kataloğa Dön
              </button>

              <div className="grid items-center gap-10 md:grid-cols-2">
                <div className="relative">
                  <button
                    onClick={() => setFullscreen(true)}
                    className="absolute right-6 top-6 z-30 rounded-full border border-white/20 bg-black/50 p-4 backdrop-blur-xl transition hover:scale-110 hover:bg-white hover:text-black"
                    aria-label="Görseli tam ekran aç"
                  >
                    <Expand size={20} />
                  </button>

                  <motion.div
                    initial={{ opacity: 0, rotateY: -18, scale: 0.92 }}
                    animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-3 shadow-2xl [perspective:1200px]"
                  >
                    <motion.div
                      whileHover={{ rotateX: 7, rotateY: -7, scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 180, damping: 18 }}
                      style={{ transformStyle: "preserve-3d" }}
                      className="overflow-hidden rounded-[32px]"
                    >
                      <img
                        src={selectedStone.img}
                        alt={selectedStone.title}
                        className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-125 md:h-[620px]"
                      />
                    </motion.div>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />
                  </motion.div>
                </div>

                <div>
                  <p className="mb-5 text-xs uppercase tracking-[0.45em] text-zinc-500">
                    Premium Taş Seçkisi
                  </p>

                  <h2 className="text-6xl font-light md:text-8xl">
                    {selectedStone.title}
                  </h2>

                  <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-300">
                    {selectedStone.desc}
                  </p>

                  <div className="mt-10 grid gap-4 sm:grid-cols-3">
                    {[
                      ["01", "Zoom Etkisi"],
                      ["02", "3D İnceleme"],
                      ["03", "Premium Doku"],
                    ].map(([num, label]) => (
                      <div
                        key={label}
                        className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                      >
                        <div className="text-sm text-zinc-500">{num}</div>
                        <div className="mt-2 text-sm uppercase tracking-[0.2em]">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => go("iletisim")}
                    className="mt-10 rounded-full bg-white px-8 py-4 text-xs uppercase tracking-[0.25em] text-black transition hover:scale-105"
                  >
                    Bu Taş İçin Teklif Al
                  </button>
                </div>
              </div>
            </div>
          )}

          {active === "hakkimizda" && (
            <div className="px-6 pt-28 md:px-14">
              <div className="mb-10 text-center">
                <h2 className="text-5xl font-light md:text-7xl">İmza Kadrosu</h2>
              </div>

              <div className="mx-auto mb-6 max-w-md">
                <img
                  src="/team/Ridvan-Bilgin.png"
                  alt="Rıdvan Bilgin"
                  className="h-[250px] w-full rounded-[30px] object-cover"
                />
                <p className="mt-3 text-center">Kurucu Başkan — Rıdvan Bilgin</p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[30px] border border-white/10 p-8 text-center">
                  <div className="mb-4 text-4xl">SB</div>
                  <p>Genel Koordinatör</p>
                  <h3 className="mt-2 text-xl">Sultan Bilgin</h3>
                </div>

                <div className="rounded-[30px] border border-white/10 p-8 text-center">
                  <img
                    src="/team/Ozcan-Oztas.png"
                    alt="Muhammed Özcan Öztaş"
                    className="mx-auto mb-4 h-[160px] object-contain"
                  />
                  <p>Uygulama & Saha Sorumlusu</p>
                  <h3 className="mt-2 text-xl">Muhammed Özcan Öztaş</h3>
                </div>
              </div>

              <div className="mx-auto mt-12 max-w-4xl text-center">
                <p className="text-lg leading-8 text-zinc-300">
                  İmza Mermer, 2007 yılından bu yana Rıdvan Bilgin ve Sultan
                  Bilgin’in bilgi birikimi, profesyonel ve estetik uygulamalarıyla
                  aynı zamanda dayanıklı ve kusursuz işçilik anlayışıyla
                  projelerinize imza atmaktadır.
                </p>

                <p className="mt-6 text-xs uppercase tracking-[0.4em] text-zinc-500">
                  Türkiye’den Kuzey Kıbrıs’a uzanan başarı hikayesi
                </p>
              </div>
            </div>
          )}

          {active === "projeler" && (
            <div className="px-6 pt-28 md:px-14">
              <div className="mb-10 max-w-6xl">
                <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
                  Seçili Uygulamalar
                </p>
                <h2 className="text-5xl font-light md:text-8xl">
                  Türkiye’den Kuzey Kıbrıs’a uzanan premium mermer projeleri
                </h2>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {projects.map((project) => (
                  <motion.button
                    key={project.title}
                    type="button"
                    onClick={() => openProject(project)}
                    whileHover={{ y: -8 }}
                    whileTap={{ scale: 0.98 }}
                    className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left outline-none transition hover:border-white/30"
                  >
                    <div className="h-[280px] overflow-hidden bg-zinc-900">
                      <img
                        src={project.img}
                        alt={project.title}
                        className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100"
                      />
                    </div>
                    <div className="p-6">
                      <p className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-zinc-500">
                        <MapPin size={14} /> {project.location}
                      </p>
                      <h3 className="text-2xl font-light">{project.title}</h3>
                      <p className="mt-4 text-sm text-zinc-500">
                        Detaylı incelemek için tıkla.
                      </p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          )}

          {active === "projectDetail" && selectedProject && (
            <div className="min-h-screen px-6 pt-28 md:px-14">
              <button
                onClick={() => go("projeler")}
                className="mb-8 flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.25em] transition hover:bg-white hover:text-black"
              >
                <ArrowLeft size={16} />
                Projelere Dön
              </button>

              <div className="grid items-center gap-10 md:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, rotateY: -12, scale: 0.95 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-3 shadow-2xl"
                >
                  <img
                    src={selectedProject.img}
                    alt={selectedProject.title}
                    className="h-[420px] w-full rounded-[32px] object-cover md:h-[620px]"
                  />
                </motion.div>

                <div>
                  <p className="mb-5 text-xs uppercase tracking-[0.45em] text-zinc-500">
                    Premium Proje
                  </p>

                  <h2 className="text-5xl font-light md:text-7xl">
                    {selectedProject.title}
                  </h2>

                  <p className="mt-6 flex items-center gap-3 text-zinc-400">
                    <MapPin size={18} />
                    {selectedProject.location}
                  </p>

                  <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-300">
                    {selectedProject.desc}
                  </p>

                  <div className="mt-10 grid gap-4 sm:grid-cols-3">
                    {[
                      ["01", "Özel Uygulama"],
                      ["02", "Premium İşçilik"],
                      ["03", "Dayanıklı Yüzey"],
                    ].map(([num, label]) => (
                      <div
                        key={label}
                        className="rounded-[24px] border border-white/10 bg-white/5 p-5"
                      >
                        <div className="text-sm text-zinc-500">{num}</div>
                        <div className="mt-2 text-sm uppercase tracking-[0.2em]">
                          {label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/905326894637?text=${encodeURIComponent(
                      `Merhaba, ${selectedProject.title} projesi hakkında bilgi almak istiyorum.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-10 inline-flex rounded-full bg-white px-8 py-4 text-xs uppercase tracking-[0.25em] text-black transition hover:scale-105"
                  >
                    WhatsApp’tan Bilgi Al
                  </a>
                </div>
              </div>
            </div>
          )}

          {active === "iletisim" && (
            <div className="min-h-screen px-6 pt-28 pb-20 text-white md:px-14">
              <button
                onClick={() => go("home")}
                className="mb-10 flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.25em] backdrop-blur-xl transition hover:bg-white hover:text-black"
              >
                <ArrowLeft size={16} />
                Ana Sayfaya Dön
              </button>

              <div className="grid min-h-[70vh] items-end gap-12 md:grid-cols-2">
                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.4em] text-zinc-500">
                    İletişim
                  </p>

                  <h2 className="text-6xl font-light md:text-8xl">
                    Projenizi konuşalım
                  </h2>

                  <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">
                    Mermer seçimi, uygulama, ölçü ve teklif süreçleri için bizimle
                    iletişime geçin. Projenize en uygun premium çözümü birlikte
                    belirleyelim.
                  </p>
                </div>

                <div className="grid gap-4">
                  <a
                    href="tel:+905326894637"
                    className="group rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white hover:text-black"
                  >
                    <Phone className="mb-6" />
                    <p className="text-sm text-zinc-500 group-hover:text-black/50">Telefon</p>
                    <p className="mt-2 text-2xl font-light">+90 532 689 46 37</p>
                  </a>

                  <a
                    href="mailto:info@imzamermer.com.tr"
                    className="group rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white hover:text-black"
                  >
                    <Mail className="mb-6" />
                    <p className="text-sm text-zinc-500 group-hover:text-black/50">E-posta</p>
                    <p className="mt-2 text-2xl font-light">info@imzamermer.com.tr</p>
                  </a>

                  <div className="rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl">
                    <MapPin className="mb-6" />
                    <p className="text-sm text-zinc-500">Konum</p>
                    <p className="mt-2 text-2xl font-light">Adana / Türkiye</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      <AnimatePresence>
        {fullscreen && selectedStone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 backdrop-blur-2xl"
          >
            <button
              onClick={() => setFullscreen(false)}
              className="absolute right-6 top-6 z-20 rounded-full border border-white/20 bg-white/10 p-4 backdrop-blur-xl transition hover:bg-white hover:text-black"
              aria-label="Tam ekranı kapat"
            >
              <X size={24} />
            </button>

            <div className="absolute left-6 top-6 z-20">
              <p className="text-xs uppercase tracking-[0.45em] text-zinc-500">
                Tam Ekran İnceleme
              </p>
              <h3 className="mt-2 text-2xl font-light md:text-4xl">
                {selectedStone.title}
              </h3>
            </div>

            <motion.img
              initial={{ scale: 0.82, opacity: 0, rotateX: 10 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.82, opacity: 0 }}
              transition={{ duration: 0.5 }}
              src={selectedStone.img}
              alt={selectedStone.title}
              className="max-h-[94vh] max-w-[96vw] rounded-[28px] object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function LuxuryBG() {
  return (
    <div className="fixed inset-0 z-0 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_70%,#caa56a,transparent_35%)] opacity-20" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent_0px,transparent_2px,white_2px,transparent_4px)] opacity-10" />
    </div>
  );
}
