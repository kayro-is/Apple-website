import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { performanceImages, performanceImgPositions } from "../constants/index.js";
import { useMediaQuery } from "react-responsive";

const Performance = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      // Animation du texte
      gsap.fromTo(
        ".content p",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          ease: "power1.out",
          scrollTrigger: {
            trigger: ".content p",
            start: "top bottom",
            end: "top center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );

      if (isMobile) return;

      // Animation des positions d'images
      const tl = gsap.timeline({
        defaults: { duration: 2, ease: "power1.inOut", overwrite: "auto" },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      performanceImgPositions.forEach((item) => {
        if (item.id === "p5") return;

        const selector = `.${item.id}`;
        const vars = {};

        if (typeof item.left === "number") vars.left = `${item.left}%`;
        if (typeof item.right === "number") vars.right = `${item.right}%`;
        if (typeof item.bottom === "number") vars.bottom = `${item.bottom}%`;

        if (item.transform) vars.transform = item.transform;

        tl.to(selector, vars, 0);
      });
    },
    { scope: sectionRef, dependencies: [isMobile] }
  );

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Performance graphique de nouvelle génération. Que le jeu commence.</h2>

      <div className="wrapper">
        {performanceImages.map((item, index) => (
          <img
            key={index}
            src={item.src}
            className={item.id}
            alt={item.alt || `Image de performance #${index + 1}`}
          />
        ))}
      </div>

      <div className="content">
        <p>
          Exécutez des tâches graphiques intensives avec une réactivité à la hauteur de votre imagination.
          La famille de puces <span className="text-white font-semibold">M4</span> intègre un GPU doté
          d&apos;un moteur de <span className="text-white font-semibold">ray tracing matériel de deuxième génération</span>,
          capable de rendre les images plus rapidement, rendant ainsi{" "}
          <span className="text-white">les jeux plus immersifs et réalistes que jamais.</span>{" "}
          De plus, la technologie <span className="text-white font-semibold">Dynamic Caching</span> optimise la mémoire
          ultra-rapide intégrée afin d&apos;augmenter considérablement l&apos;utilisation moyenne du GPU — offrant ainsi
          un <span className="text-white font-semibold">gain de performances majeur</span> pour les applications professionnelles
          et les jeux les plus exigeants.
        </p>
      </div>
    </section>
  );
};

export default Performance;
