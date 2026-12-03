"use client";

import { useEffect, useState } from "react";

const words = ["Ayubowan", "Vanakkam", "Hello", "Salaam", "Bonjour", "Hola", "Jambo", "Namaste", "Merhaba", "Olá", "Konnichiwa", "Ciao"];

/** "Hello" in the languages of the world, starting with Sri Lanka's own. */
export function Greeting() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="h-hero lg:text-[clamp(5rem,10vw,10rem)]">
      <span className="sr-only">Ayubowan. Welcome.</span>
      <span key={i} aria-hidden="true" className="greeting inline-block">
        {words[i]}
      </span>
    </p>
  );
}
