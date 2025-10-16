import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Highlights = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });

  useGSAP(() => {
    gsap.to([".left-column", ".right-column"], {
      scrollTrigger: {
        trigger: "#highlights",
        start: isMobile ? "bottom bottom" : "top center",
      },
      y: 0,
      opacity: 1,
      stagger: 0.5,
      duration: 1,
      ease: "power1.inOut",
    });
  });

  return (
    <section id="highlights">
      <h2>Il n’a jamais été aussi avantageux de passer à la nouvelle génération.</h2>
      <h3>Voici ce que vous offre le nouveau MacBook&nbsp;Pro.</h3>

      <div className="masonry">
        <div className="left-column">
          <div>
            <img src="/laptop.png" alt="Ordinateur portable" />
            <p>Exécutez vos tâches les plus exigeantes jusqu’à 9,8&nbsp;fois plus rapidement.</p>
          </div>
          <div>
            <img src="/sun.png" alt="Écran" />
            <p>
              Un superbe <br />
              écran Liquid&nbsp;Retina&nbsp;XDR.
            </p>
          </div>
        </div>

        <div className="right-column">
          <div className="apple-gradient">
            <img src="/ai.png" alt="Intelligence Apple" />
            <p>
              Conçu pour <br />
              <span>Apple&nbsp;Intelligence.</span>
            </p>
          </div>
          <div>
            <img src="/battery.png" alt="Batterie" />
            <p>
              Jusqu’à
              <span className="green-gradient">&nbsp;14&nbsp;heures d’autonomie&nbsp;</span>
              supplémentaires.
              <span className="text-dark-100">
                &nbsp;(Jusqu’à 24&nbsp;heures au total.)
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
