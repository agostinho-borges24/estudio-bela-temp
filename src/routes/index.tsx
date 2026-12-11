import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Instagram, Facebook, MapPin, Clock } from "lucide-react";
import { siteConfig as c } from "@/config";
import { formatKz, serviceMessage, whatsappLink } from "@/lib/whatsapp";
import { PillLink, WaLink } from "@/components/site/WaButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: c.seo.titulo },
      { name: "description", content: c.seo.descricao },
      { property: "og:title", content: c.seo.titulo },
      { property: "og:description", content: c.seo.descricao },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_AO" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const t = c.textos;
const nav = [
  ["servicos", t.nav.servicos], ["galeria", t.nav.galeria], ["equipa", t.nav.equipa], ["contacto", t.nav.contacto],
] as const;

function Arch({ src, alt, className = "" }: { src?: string | undefined; alt: string; className?: string }) {
  return (
    <div className={`arch ${className}`} role={src ? undefined : "img"} aria-label={src ? undefined : alt}>
      {src ? <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" /> : null}
    </div>
  );
}

function SectionTitle({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-xl">
      <h2 className="text-4xl leading-tight font-medium md:text-5xl">{title}</h2>
      {intro && <p className="mt-3 text-muted-foreground">{intro}</p>}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2">
        Saltar para o conteúdo
      </a>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
          <a href="#topo" className="font-display text-2xl italic">{c.nome}</a>
          <nav aria-label="Principal">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {nav.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className="text-muted-foreground hover:text-primary">{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* Hero */}
        <section id="topo" className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-20 md:grid-cols-[1.2fr_1fr] md:pt-20">
          <div>
            <h1 className="text-6xl leading-[0.95] font-medium tracking-tight sm:text-7xl lg:text-8xl">
              {c.nome.split(" ").map((w, i) => (
                <span key={i} className={i % 2 ? "block italic text-primary" : "block"}>{w}</span>
              ))}
            </h1>
            <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">{c.slogan}</p>
            <p className="mt-4 max-w-md text-muted-foreground">{c.descricao}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <WaLink message={c.mensagemGeral}><MessageCircle className="size-4" aria-hidden />{t.botaoMarcarHorario}</WaLink>
              <PillLink href="#servicos" variant="outline">{t.botaoServicos}</PillLink>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-3 rounded-[999px_999px_1.75rem_1.75rem] border border-primary/40" aria-hidden />
            <Arch src={c.galeria[0]?.src} alt={c.galeria[0]?.alt ?? c.nome} className="aspect-[3/4] w-full shadow-soft" />
          </div>
        </section>

        {/* Serviços */}
        <section id="servicos" className="bg-card py-20">
          <div className="mx-auto max-w-4xl px-5">
            <SectionTitle title={t.servicosTitulo} intro={t.servicosIntro} />
            <ul className="divide-y divide-border border-y border-border">
              {c.servicos.map((s) => (
                <li key={s.nome} className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-3 py-6 sm:grid-cols-[1fr_auto_auto] sm:items-center">
                  <div>
                    <h3 className="text-xl font-medium md:text-2xl">{s.nome}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.descricao}</p>
                  </div>
                  <p className="text-right font-display text-xl whitespace-nowrap">
                    {s.aPartirDe && <span className="block font-sans text-xs text-muted-foreground">{t.aPartirDe}</span>}
                    {formatKz(s.preco)}
                  </p>
                  <WaLink message={serviceMessage(s.nome)} variant="ghost" className="col-span-2 justify-self-start px-5 py-2 sm:col-span-1" label={`${t.botaoMarcar}: ${s.nome}`}>
                    {t.botaoMarcar}
                  </WaLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Galeria */}
        <section id="galeria" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle title={t.galeriaTitulo} intro={t.galeriaIntro} />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {c.galeria.map((g, i) => (
              <li key={i} className={i % 3 === 1 ? "md:translate-y-10" : ""}>
                <Arch src={g.src} alt={g.alt} className="aspect-[3/4] w-full" />
              </li>
            ))}
          </ul>
        </section>

        {/* Equipa */}
        <section id="equipa" className="border-t border-border py-20 md:mt-10">
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle title={t.equipaTitulo} />
            <ul className="grid gap-10 md:grid-cols-3">
              {c.equipa.map((p, i) => (
                <li key={p.nome} className="flex gap-5">
                  <span className="font-display text-5xl italic text-primary" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <div className="border-l border-border pl-5">
                    <h3 className="text-3xl font-medium">{p.nome}</h3>
                    <p className="text-sm uppercase tracking-widest text-primary">{p.funcao}</p>
                    <p className="mt-3 text-muted-foreground">{p.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testemunhos */}
        <section aria-labelledby="testemunhos" className="bg-foreground py-20 text-background">
          <div className="mx-auto max-w-5xl px-5">
            <h2 id="testemunhos" className="mb-12 text-4xl font-medium md:text-5xl">{t.testemunhosTitulo}</h2>
            <div className="space-y-14">
              {c.testemunhos.map((q, i) => (
                <figure key={i} className={i % 2 ? "md:ml-auto md:max-w-3xl md:text-right" : "md:max-w-3xl"}>
                  <blockquote className="font-display text-2xl leading-snug italic md:text-4xl">“{q.texto}”</blockquote>
                  <figcaption className="mt-4 text-sm tracking-widest uppercase text-blush">— {q.autora}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="mx-auto max-w-6xl px-5 py-20">
          <SectionTitle title={t.contactoTitulo} />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-card p-8">
              <h3 className="flex items-center gap-2 text-2xl font-medium"><Clock className="size-5 text-primary" aria-hidden />{t.horarioTitulo}</h3>
              <dl className="mt-6 divide-y divide-border">
                {c.horario.map((h) => (
                  <div key={h.dias} className="flex justify-between gap-4 py-3">
                    <dt>{h.dias}</dt><dd className="text-muted-foreground">{h.horas}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="rounded-3xl border border-border p-8">
              <h3 className="flex items-center gap-2 text-2xl font-medium"><MapPin className="size-5 text-primary" aria-hidden />{t.moradaTitulo}</h3>
              <address className="mt-6 not-italic text-muted-foreground">{c.morada.linha1}<br />{c.morada.linha2}</address>
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d615.4771787383993!2d13.405439266368193!3d-12.5855332133525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1spt-PT!2sao!4v1796982265713!5m2!1spt-PT!2sao" width="400" height="300" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin"></iframe>
              <h4 className="mt-8 text-sm uppercase tracking-widest text-muted-foreground">{t.redesTitulo}</h4>
              <div className="mt-3 flex gap-3">
                <PillLink href={c.redes.instagram} external variant="outline" className="px-4"><Instagram className="size-4" aria-hidden />Instagram</PillLink>
                <PillLink href={c.redes.facebook} external variant="outline" className="px-4"><Facebook className="size-4" aria-hidden />Facebook</PillLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 pb-24 text-center text-sm text-muted-foreground">
        <p className="font-display text-lg italic text-foreground">{c.nome}</p>
        <p className="mt-2">
          {t.creditos}{" "}
          {c.freelancer.url ? <a href={c.freelancer.url} className="underline hover:text-primary">{c.freelancer.nome}</a> : c.freelancer.nome}
        </p>
      </footer>

      <a href={whatsappLink(c.mensagemGeral)} target="_blank" rel="noopener noreferrer" aria-label={t.whatsappFlutuante}
        className="fixed right-5 bottom-5 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition-colors hover:bg-foreground">
        <MessageCircle className="size-6" aria-hidden />
      </a>
    </div>
  );
}
