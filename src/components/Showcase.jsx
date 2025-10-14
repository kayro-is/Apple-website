import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Showcase = () => {
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    if (!isTablet) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#showcase",
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
        },
      });

      tl.to(".mask img", { scale: 1.1 })
        .to(".content", { opacity: 1, y: 0, ease: "power1.in" });

      return () => tl.kill();
    }
  }, [isTablet]);

  return (
    <section id="showcase">
      <div className="media">
        <video src="/videos/game.mp4" loop muted autoPlay playsInline />
        <div className="mask">
          <img src="/mask-logo.svg" />
        </div>
      </div>

      <div className="content">
        <div className="wrapper">
          <div className="lg:max-w-md">
            <h2>Rocket Chip</h2>
            <div className="space-y-5 mt-7 pe-10">
              <p>
                Présentation du{" "}
                <span className="text-white">
                  M4, la nouvelle génération de puces Apple Silicon.
                </span>
                . M4 Powers
              </p>
              <p>
                alimente Apple Intelligence sur l’iPad Pro, pour que vous
                puissiez écrire, créer et accomplir davantage en toute
                simplicité. Tout cela dans un design incroyablement fin, léger
                et puissant.
              </p>

              <p>
                Un tout nouveau moteur d’affichage offre une précision, une
                fidélité des couleurs et une luminosité à couper le souffle. Et
                un GPU nouvelle génération avec ray tracing matériel apporte des
                graphismes dignes d’une console au bout de vos doigts.
              </p>
              <p className="text-primary">
                En savoir plus sur Apple Intelligence
              </p>
            </div>
          </div>
          <div className="max-w-3xs space-y-8 mt-8">
            <div className="space-y-2">
              <p>Jusqu’à</p>
              <h3 className="text-white">4 fois plus rapide</h3>
              <p>en performance de rendu professionnel que le M2</p>
            </div>
            <div className="space-y-2">
              <p>Jusqu’à</p>
              <h3 className="text-white">1,5 fois plus rapide</h3>
              <p>en performance du processeur (CPU) que le M2</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
