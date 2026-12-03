import { SlideLayout } from "@/components/SlideLayout";
import alaorEscritorio from "@/assets/alaor-escritorio.jpg";

export function Slide31() {
  return (
    <SlideLayout variant="hero" tone="dark">

      {/* Giant background number */}
      <div
        aria-hidden
        className="absolute pointer-events-none select-none animate-fade-in"
        style={{
          right: "-4%",
          bottom: "-18%",
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: 1500,
          lineHeight: 1,
          letterSpacing: "-0.08em",
          color: "oklch(1 0 0 / 0.035)",
        }}
      >
        31
      </div>

      {/* Photo — left side, fades into the background towards the text */}
      <div className="absolute inset-y-0 left-0 overflow-hidden animate-fade-in" style={{ width: "40%" }}>
        <img
          src={alaorEscritorio}
          alt="Alaor Pedro de Oliveira"
          className="w-full h-full object-cover"
          style={{
            filter: "grayscale(1) contrast(1.15) brightness(0.92)",
            objectPosition: "30% center",
            transform: "scale(1.7)",
            transformOrigin: "30% 34%",
          }}
          draggable={false}
        />
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{ background: "var(--onmid-lime)", opacity: 0.5 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.13 0.005 240 / 0) 55%, oklch(0.13 0.005 240 / 0.85) 88%, oklch(0.13 0.005 240) 100%)",
          }}
        />
      </div>

      <div className="absolute left-[42%] top-1/2 -translate-y-1/2 max-w-[1000px]">
        <div
          className="h-3 mb-10 animate-slide-in-left"
          style={{ width: 200, background: "var(--onmid-lime)" }}
        />
        <h1
          className="text-foreground uppercase animate-fade-in-up"
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 900,
            fontSize: 144,
            lineHeight: 0.92,
            letterSpacing: "-0.055em",
          }}
        >
          Obrigado<br />
          <span className="text-lime">pelo tempo</span><br />
          e presença
        </h1>

        <div
          className="mt-14 animate-fade-in-up flex items-center gap-6"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="w-1 self-stretch" style={{ background: "var(--onmid-lime)" }} />
          <div>
            <p
              className="font-black text-foreground"
              style={{ fontSize: 32, lineHeight: 1.1 }}
            >
              Alaor Pedro de Oliveira
            </p>
            <p
              className="text-foreground/55 mt-1 font-light"
              style={{ fontSize: 22, letterSpacing: "0.02em" }}
            >
              Diretor de Planejamento · Onmid
            </p>
            <p
              className="font-black mt-2"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 24,
                letterSpacing: "-0.02em",
                color: "var(--onmid-lime)",
              }}
            >
              @alaorpedro10
            </p>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
}
