import { ArrowRight } from "lucide-react";

import { AutoCarousel, type Slide } from "@/components/AutoCarousel";

// Photos sent from the job site: 1600×1000 (16:10) with a 400×250 thumbnail (th-NN) each.
const full = import.meta.glob("../assets/em-breve/eb-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
const thumbs = import.meta.glob("../assets/em-breve/th-*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const eb = (n: string) => ({
  src: full[`../assets/em-breve/eb-${n}.webp`] ?? "",
  thumb: thumbs[`../assets/em-breve/th-${n}.webp`] ?? "",
});

const slides: Slide[] = [
  {
    ...eb("03"),
    area: "Fachada",
    title: "Pórtico de entrada em pedra e madeira",
    text: "Volumes em concreto e pedra natural recebem os últimos acabamentos.",
  },
  {
    ...eb("04"),
    area: "Interiores",
    title: "Escada escultural e parede em pedra",
    text: "Pé-direito duplo e luz natural em um grande vão de integração.",
  },
  {
    ...eb("01"),
    area: "Fachada",
    title: "Fachada em fase final",
    text: "Pedra natural, concreto aparente e cobertura em balanço compõem a entrada da casa.",
  },
  {
    ...eb("05"),
    area: "Lazer",
    title: "Piscina e deck de madeira",
    text: "Pátio interno com piscina, bancada em pedra e deck amadeirado.",
  },
  {
    ...eb("08"),
    area: "Interiores",
    title: "Living com pé-direito duplo",
    text: "Estar, escada e área externa integrados em um único ambiente.",
  },
  {
    ...eb("06"),
    area: "Vista",
    title: "Vista do terraço",
    text: "O terraço abre a casa para a paisagem do entorno.",
  },
  {
    ...eb("07"),
    area: "Interiores",
    title: "Ambiente com varanda",
    text: "Esquadrias amplas e boa entrada de luz natural.",
  },
  {
    ...eb("02"),
    area: "Acesso",
    title: "Escadaria de acesso",
    text: "Degraus largos conduzem ao pórtico de entrada.",
  },
];

export function EmBreve() {
  return (
    <div className="mt-14 md:mt-20">
      <div className="mb-8 grid gap-6 md:grid-cols-12 md:items-end">
        <p className="max-w-xl text-sm leading-relaxed text-paper/65 md:col-span-7 md:text-base">
          Mais uma obra da BRMIS chega à reta final. Acompanhe as fotos reais
          do canteiro enquanto preparamos a entrega das chaves.
        </p>
        <dl className="grid grid-cols-3 border-t border-paper/15 pt-4 text-xs md:col-span-4 md:col-start-9">
          <div>
            <dt className="technical-label text-paper/55">Tipo</dt>
            <dd className="mt-2 text-paper/85">Residencial</dd>
          </div>
          <div>
            <dt className="technical-label text-paper/55">Região</dt>
            <dd className="mt-2 text-paper/85">Indaiatuba e região</dd>
          </div>
          <div>
            <dt className="technical-label text-paper/55">Status</dt>
            <dd className="mt-2 text-signal">Reta final</dd>
          </div>
        </dl>
      </div>
      <AutoCarousel
        label="Em breve, mais uma família — obra da BRMIS"
        slides={slides}
        altSuffix=" — obra em fase final da BRMIS"
        duration={5000}
      />
      <div className="mt-10 flex flex-col gap-6 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-relaxed text-paper/55">
          Fotos reais do canteiro de obras, registradas pela equipe da BRMIS.
        </p>
        <a
          href="#contato"
          className="group inline-flex items-center gap-3 border-b border-signal pb-2 text-sm font-semibold sm:ml-auto"
        >
          Quero uma obra assim
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  );
}
