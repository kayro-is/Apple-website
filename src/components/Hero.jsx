import React, { useRef, useEffect } from "react";

const Hero = () => {

    const videoRef = useRef();

    useEffect(() => {
        if(videoRef.current) videoRef.current.playbackRate = 2;
           
        
    }, []);

    return (
    <section id='hero'>
        <div>
            <h1>MacBook Pro</h1>
            <img src="/title.png"  alt="" />
        </div>

        <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline></video>

      <button>Acheter</button>

      <p>À partir de 1599 € ou 133 €/mois pendant 12 mois.</p>
    </section>
  );
}

export default Hero;