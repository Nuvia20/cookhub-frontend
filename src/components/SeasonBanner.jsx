import { useState } from 'react';

const seasonData = {
  primavera: {
    title: 'Sabores de primavera',
    text: 'Descubre recetas frescas, ligeras y llenas de color para tu próxima mesa.',
  },
  verano: {
    title: 'Brisa de verano',
    text: 'Refresca tu cocina con opciones dulces, frías y vibrantes para compartir.',
  },
  otoño: {
    title: 'Sabores de otoño',
    text: 'Acompaña tus tardes con recetas reconfortantes, cálidas y aromáticas.',
  },
  invierno: {
    title: 'Luz de invierno',
    text: 'Encuentra platos acogedores para cocinar a fuego lento y compartir en familia.',
  },
};

function SeasonBanner() {
  const [season, setSeason] = useState('primavera');
  const current = seasonData[season];

  const handleChange = () => {
    const nextSeason = {
      primavera: 'verano',
      verano: 'otoño',
      otoño: 'invierno',
      invierno: 'primavera',
    }[season];

    setSeason(nextSeason);
  };

  return (
    <section className="season-banner">
      <div>
        <p className="eyebrow">Temporada</p>
        <h2>{current.title}</h2>
        <p>{current.text}</p>
      </div>
      <button type="button" className="season-button" onClick={handleChange}>
        Cambiar temporada
      </button>
    </section>
  );
}

export default SeasonBanner;
