import { DeckCard, DialectText } from '../../types';

interface DialectPatch {
  sentence: { 'es-419': string; 'es-ES': string };
  clozeTarget?: DialectText;
  literalNote?: DialectText;
}

/**
 * Genuine Latin America (es-419) <-> Spain (es-ES) text variants applied to existing
 * high-frequency Spanish cards while preserving every card ID.
 */
export const ES_DECK_DIALECT_PATCHES: Record<string, DialectPatch> = {
  'es-c023': {
    sentence: { 'es-419': '¿Cuánto cuesta un boleto de ida y vuelta?', 'es-ES': '¿Cuánto cuesta un billete de ida y vuelta?' },
    clozeTarget: { 'es-419': 'boleto', 'es-ES': 'billete' },
    literalNote: { 'es-419': 'boleto = ticket (LatAm); ida y vuelta = round-trip.', 'es-ES': 'billete = ticket (Spain); ida y vuelta = round-trip.' }
  },
  'es-c033': {
    sentence: { 'es-419': 'Nunca olvido llevar mis lentes de sol.', 'es-ES': 'Nunca olvido llevar mis gafas de sol.' },
    clozeTarget: { 'es-419': 'lentes', 'es-ES': 'gafas' },
    literalNote: { 'es-419': 'lentes de sol = sunglasses (LatAm).', 'es-ES': 'gafas de sol = sunglasses (Spain).' }
  },
  'es-c058': {
    sentence: { 'es-419': 'Te llamo al celular cuando llegue a casa.', 'es-ES': 'Te llamo al móvil cuando llegue a casa.' },
    clozeTarget: { 'es-419': 'celular', 'es-ES': 'móvil' },
    literalNote: { 'es-419': 'celular = cell phone (LatAm).', 'es-ES': 'móvil = mobile phone (Spain).' }
  },
  'es-c081': {
    sentence: { 'es-419': 'No creo que sea una buena idea manejar con nieve.', 'es-ES': 'No creo que sea una buena idea conducir con nieve.' },
    clozeTarget: { 'es-419': 'manejar', 'es-ES': 'conducir' },
    literalNote: { 'es-419': 'manejar = to drive (LatAm).', 'es-ES': 'conducir = to drive (Spain).' }
  },
  'es-c111': {
    sentence: { 'es-419': 'Se le rompió la pantalla del celular al tropezar.', 'es-ES': 'Se le rompió la pantalla del móvil al tropezar.' },
    clozeTarget: { 'es-419': 'celular', 'es-ES': 'móvil' },
    literalNote: { 'es-419': 'Accidental se + celular (LatAm).', 'es-ES': 'Accidental se + móvil (Spain).' }
  },
  'es-a1-073': {
    sentence: { 'es-419': 'El mesero nos recomienda el plato del día.', 'es-ES': 'El camarero nos recomienda el plato del día.' },
    clozeTarget: { 'es-419': 'mesero', 'es-ES': 'camarero' },
    literalNote: { 'es-419': 'mesero = waiter (LatAm).', 'es-ES': 'camarero = waiter (Spain).' }
  },
  'es-a1-107': {
    sentence: { 'es-419': '¿Dónde puedo comprar un boleto de ida y vuelta?', 'es-ES': '¿Dónde puedo comprar un billete de ida y vuelta?' },
    clozeTarget: { 'es-419': 'boleto', 'es-ES': 'billete' },
    literalNote: { 'es-419': 'boleto = ticket (LatAm).', 'es-ES': 'billete = ticket (Spain).' }
  },
  'es-a1-112': {
    sentence: { 'es-419': 'El refrigerador está lleno de comida fresca para toda la semana.', 'es-ES': 'La nevera está llena de comida fresca para toda la semana.' },
    clozeTarget: { 'es-419': 'refrigerador', 'es-ES': 'nevera' },
    literalNote: { 'es-419': 'el refrigerador (or refri) = fridge in LatAm.', 'es-ES': 'la nevera = fridge in Spain.' }
  },
  'es-a1-122': {
    sentence: { 'es-419': 'Me pongo un suéter grueso cuando baja la temperatura.', 'es-ES': 'Me pongo un jersey grueso cuando baja la temperatura.' },
    clozeTarget: { 'es-419': 'suéter', 'es-ES': 'jersey' },
    literalNote: { 'es-419': 'suéter = sweater (LatAm).', 'es-ES': 'jersey = sweater (Spain).' }
  },
  'es-a1-123': {
    sentence: { 'es-419': '¿Cuánto cuesta esta chamarra verde?', 'es-ES': '¿Cuánto cuesta esta chaqueta verde?' },
    clozeTarget: { 'es-419': 'chamarra', 'es-ES': 'chaqueta' },
    literalNote: { 'es-419': 'chamarra = jacket (Mexico/Central America).', 'es-ES': 'chaqueta / cazadora = jacket (Spain).' }
  },
  'es-a1-134': {
    sentence: { 'es-419': 'En verano siempre uso gorra y lentes de sol.', 'es-ES': 'En verano siempre llevo gorra y gafas de sol.' },
    clozeTarget: { 'es-419': 'lentes', 'es-ES': 'gafas' },
    literalNote: { 'es-419': 'usar lentes de sol (LatAm).', 'es-ES': 'llevar gafas de sol (Spain).' }
  },
  'es-a1-153': {
    sentence: { 'es-419': 'Estos lentes nuevos me ayudan a leer mucho mejor.', 'es-ES': 'Estas gafas nuevas me ayudan a leer mucho mejor.' },
    clozeTarget: { 'es-419': 'lentes', 'es-ES': 'gafas' },
    literalNote: { 'es-419': 'los lentes = glasses (masc. pl., LatAm).', 'es-ES': 'las gafas = glasses (fem. pl., Spain).' }
  },
  'es-a1-155': {
    sentence: { 'es-419': 'Esta chamarra impermeable es ideal para días de lluvia.', 'es-ES': 'Esta chaqueta impermeable es ideal para días de lluvia.' },
    clozeTarget: { 'es-419': 'chamarra', 'es-ES': 'chaqueta' },
    literalNote: { 'es-419': 'chamarra = jacket (LatAm).', 'es-ES': 'chaqueta = jacket (Spain).' }
  },
  'es-a1-170': {
    sentence: { 'es-419': 'Pongo mi celular en silencio durante las reuniones.', 'es-ES': 'Pongo mi móvil en silencio durante las reuniones.' },
    clozeTarget: { 'es-419': 'celular', 'es-ES': 'móvil' },
    literalNote: { 'es-419': 'celular = cell phone (LatAm).', 'es-ES': 'móvil = mobile phone (Spain).' }
  },
  'es-a2-010': {
    sentence: { 'es-419': 'Rentamos un carro pequeño para recorrer la costa.', 'es-ES': 'Alquilamos un coche pequeño para recorrer la costa.' },
    clozeTarget: { 'es-419': 'carro', 'es-ES': 'coche' },
    literalNote: { 'es-419': 'rentar un carro = to rent a car (LatAm).', 'es-ES': 'alquilar un coche = to rent a car (Spain).' }
  },
  'es-a2-023': {
    sentence: { 'es-419': 'Los boletos están listos; los imprimí ayer por la noche.', 'es-ES': 'Los billetes están listos; los imprimí ayer por la noche.' },
    clozeTarget: { 'es-419': 'boletos', 'es-ES': 'billetes' },
    literalNote: { 'es-419': 'boletos = tickets (LatAm).', 'es-ES': 'billetes = tickets (Spain).' }
  },
  'es-a2-056': {
    sentence: { 'es-419': 'Me mareo un poco si leo dentro del carro.', 'es-ES': 'Me mareo un poco si leo dentro del coche.' },
    clozeTarget: { 'es-419': 'carro', 'es-ES': 'coche' },
    literalNote: { 'es-419': 'carro = car (LatAm).', 'es-ES': 'coche = car (Spain).' }
  },
  'es-a2-069': {
    sentence: { 'es-419': 'Necesito actualizar la aplicación en mi celular.', 'es-ES': 'Necesito actualizar la aplicación en mi móvil.' },
    clozeTarget: { 'es-419': 'celular', 'es-ES': 'móvil' },
    literalNote: { 'es-419': 'celular = cell phone (LatAm).', 'es-ES': 'móvil = mobile phone (Spain).' }
  },
  'es-a2-091': {
    sentence: { 'es-419': 'El tren de alta velocidad es más rápido que el carro.', 'es-ES': 'El tren de alta velocidad es más rápido que el coche.' },
    clozeTarget: { 'es-419': 'carro', 'es-ES': 'coche' },
    literalNote: { 'es-419': 'carro / auto = car (LatAm).', 'es-ES': 'coche = car (Spain).' }
  },
  'es-a2-132': {
    sentence: { 'es-419': 'Antes vivíamos en un apartamento pequeño cerca del río.', 'es-ES': 'Antes vivíamos en un piso pequeño cerca del río.' },
    clozeTarget: { 'es-419': 'apartamento', 'es-ES': 'piso' },
    literalNote: { 'es-419': 'apartamento = apartment (LatAm).', 'es-ES': 'piso = flat/apartment (Spain).' }
  },
  'es-a2-174': {
    sentence: { 'es-419': '¿Dónde pusiste mis lentes de lectura?', 'es-ES': '¿Dónde has puesto mis gafas de lectura?' },
    clozeTarget: { 'es-419': 'lentes', 'es-ES': 'gafas' },
    literalNote: { 'es-419': 'LatAm prefers preterite (pusiste) + lentes.', 'es-ES': 'Spain prefers present perfect (has puesto) + gafas.' }
  },
  'es-a2-181': {
    sentence: { 'es-419': 'Pagué treinta dólares por esta chamarra en el mercado.', 'es-ES': 'Pagué treinta euros por esta chaqueta en el mercadillo.' },
    clozeTarget: { 'es-419': 'chamarra', 'es-ES': 'chaqueta' },
    literalNote: { 'es-419': 'chamarra = jacket (LatAm).', 'es-ES': 'chaqueta / mercadillo (Spain).' }
  },
  'es-b1-045': {
    sentence: { 'es-419': 'Busco un departamento que tenga buena luz natural.', 'es-ES': 'Busco un piso que tenga buena luz natural.' },
    clozeTarget: { 'es-419': 'departamento', 'es-ES': 'piso' },
    literalNote: { 'es-419': 'departamento / apartamento = apartment (LatAm).', 'es-ES': 'piso = apartment (Spain).' }
  },
  'es-b1-068': {
    sentence: { 'es-419': 'Así que reservamos dos boletos para el tren de la mañana.', 'es-ES': 'Así que reservamos dos billetes para el tren de la mañana.' },
    clozeTarget: { 'es-419': 'boletos', 'es-ES': 'billetes' },
    literalNote: { 'es-419': 'boletos = tickets (LatAm).', 'es-ES': 'billetes = tickets (Spain).' }
  },
  'es-b1-074': {
    sentence: { 'es-419': 'En lugar de manejar, tomamos la bicicleta hasta el centro.', 'es-ES': 'En lugar de conducir, cogemos la bicicleta hasta el centro.' },
    clozeTarget: { 'es-419': 'manejar', 'es-ES': 'conducir' },
    literalNote: { 'es-419': 'manejar / tomar (LatAm).', 'es-ES': 'conducir / coger (Spain).' }
  },
  'es-b1-148': {
    sentence: { 'es-419': 'Nos quedamos platicando en la sobremesa hasta medianoche.', 'es-ES': 'Nos quedamos charlando en la sobremesa hasta medianoche.' },
    clozeTarget: { 'es-419': 'platicando', 'es-ES': 'charlando' },
    literalNote: { 'es-419': 'platicar = to chat (Mexico/Central America).', 'es-ES': 'charlar = to chat (Spain).' }
  },
  'es-b1-193': {
    sentence: { 'es-419': 'La renta subió bastante en los barrios cercanos al metro.', 'es-ES': 'El alquiler subió bastante en los barrios cercanos al metro.' },
    clozeTarget: { 'es-419': 'renta', 'es-ES': 'alquiler' },
    literalNote: { 'es-419': 'la renta = rent (Mexico/LatAm).', 'es-ES': 'el alquiler = rent (Spain).' }
  },
  'es-b2-199': {
    sentence: { 'es-419': 'Se le rompió la pantalla del celular al bajar del carro.', 'es-ES': 'Se le rompió la pantalla del móvil al bajar del coche.' },
    clozeTarget: { 'es-419': 'carro', 'es-ES': 'coche' },
    literalNote: { 'es-419': 'celular / carro (LatAm).', 'es-ES': 'móvil / coche (Spain).' }
  },
  'es-b2-209': {
    sentence: { 'es-419': 'Se nos hizo tarde platicando en la terraza del hotel.', 'es-ES': 'Se nos hizo tarde charlando en la terraza del hotel.' },
    clozeTarget: { 'es-419': 'platicando', 'es-ES': 'charlando' },
    literalNote: { 'es-419': 'platicando = chatting (LatAm).', 'es-ES': 'charlando = chatting (Spain).' }
  },
  'es-c2-127': {
    sentence: { 'es-419': 'El mecánico tiene el carro averiado desde mayo: en casa de herrero, cuchillo de palo.', 'es-ES': 'El mecánico tiene el coche averiado desde mayo: en casa de herrero, cuchillo de palo.' },
    clozeTarget: { 'es-419': 'carro', 'es-ES': 'coche' },
    literalNote: { 'es-419': 'carro (LatAm) — proverb meaning the cobbler’s children have no shoes.', 'es-ES': 'coche (Spain) — proverb meaning the cobbler’s children have no shoes.' }
  },
  'es-c2-197': {
    sentence: { 'es-419': 'El niño se nos durmió en el carro antes de salir de la autopista.', 'es-ES': 'El niño se nos durmió en el coche antes de salir de la autopista.' },
    clozeTarget: { 'es-419': 'carro', 'es-ES': 'coche' },
    literalNote: { 'es-419': 'carro (LatAm) + ethical dative se nos durmió.', 'es-ES': 'coche (Spain) + ethical dative se nos durmió.' }
  }
};

/**
 * Additional high-frequency LatAm <-> Spain dialect contrast cards (A1-B1)
 * covering core everyday pairs: computadora/ordenador, papa/patata, estacionar/aparcar,
 * alberca/piscina, playera/camiseta, enojado/enfadado, extrañar/echar de menos,
 * ustedes/vosotros, banqueta/acera, billetera/cartera, botana/tapa, etc.
 */
export const ES_EXTRA_DIALECT_CARDS: DeckCard[] = [
  {
    id: 'es-dia-01', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': 'Me encantan las papas fritas con sal marina.', 'es-ES': 'Me encantan las patatas fritas con sal marina.' },
    clozeTarget: { 'es-419': 'papas', 'es-ES': 'patatas' },
    translation: 'I love French fries with sea salt.',
    literalNote: { 'es-419': 'papa = potato (LatAm).', 'es-ES': 'patata = potato (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-02', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': '¿Dónde puedo estacionar el carro cerca del museo?', 'es-ES': '¿Dónde puedo aparcar el coche cerca del museo?' },
    clozeTarget: { 'es-419': 'estacionar', 'es-ES': 'aparcar' },
    translation: 'Where can I park the car near the museum?',
    literalNote: { 'es-419': 'estacionar el carro (LatAm).', 'es-ES': 'aparcar el coche (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-03', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': 'Llevo mi computadora portátil a la cafetería.', 'es-ES': 'Llevo mi ordenador portátil a la cafetería.' },
    clozeTarget: { 'es-419': 'computadora', 'es-ES': 'ordenador' },
    translation: 'I bring my laptop to the coffee shop.',
    literalNote: { 'es-419': 'computadora portátil (LatAm).', 'es-ES': 'ordenador portátil (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-04', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': 'Los niños nadan en la alberca del hotel.', 'es-ES': 'Los niños nadan en la piscina del hotel.' },
    clozeTarget: { 'es-419': 'alberca', 'es-ES': 'piscina' },
    translation: 'The children swim in the hotel pool.',
    literalNote: { 'es-419': 'alberca = swimming pool (Mexico; piscina in much of South America).', 'es-ES': 'piscina = swimming pool (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-05', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': 'Compré una playera azul de algodón para el verano.', 'es-ES': 'Compré una camiseta azul de algodón para el verano.' },
    clozeTarget: { 'es-419': 'playera', 'es-ES': 'camiseta' },
    translation: 'I bought a blue cotton T-shirt for the summer.',
    literalNote: { 'es-419': 'playera = T-shirt (Mexico; remera in Argentina).', 'es-ES': 'camiseta = T-shirt (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-06', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': '¿Ustedes quieren tomar un café con nosotros?', 'es-ES': '¿Vosotros queréis tomar un café con nosotros?' },
    clozeTarget: { 'es-419': 'quieren', 'es-ES': 'queréis' },
    translation: 'Do you all want to have a coffee with us?',
    literalNote: { 'es-419': 'ustedes + 3rd-person plural (LatAm).', 'es-ES': 'vosotros + -áis/-éis/-ís (Spain).' },
    grammarTag: 'Dialect & Pronouns'
  },
  {
    id: 'es-dia-07', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': '¿A qué hora llegan ustedes al aeropuerto?', 'es-ES': '¿A qué hora llegáis vosotros al aeropuerto?' },
    clozeTarget: { 'es-419': 'llegan', 'es-ES': 'llegáis' },
    translation: 'What time do you all arrive at the airport?',
    literalNote: { 'es-419': 'ustedes llegan (LatAm).', 'es-ES': 'vosotros llegáis (Spain).' },
    grammarTag: 'Dialect & Pronouns'
  },
  {
    id: 'es-dia-08', level: 'A1', freqBand: 'top-500',
    sentence: { 'es-419': 'El mesero trajo el menú y dos vasos de agua.', 'es-ES': 'El camarero trajo la carta y dos vasos de agua.' },
    clozeTarget: { 'es-419': 'menú', 'es-ES': 'carta' },
    translation: 'The waiter brought the menu and two glasses of water.',
    literalNote: { 'es-419': 'el mesero / el menú (LatAm).', 'es-ES': 'el camarero / la carta (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-09', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'Caminamos por la banqueta sombreada hasta la plaza.', 'es-ES': 'Caminamos por la acera sombreada hasta la plaza.' },
    clozeTarget: { 'es-419': 'banqueta', 'es-ES': 'acera' },
    translation: 'We walked along the shaded sidewalk to the square.',
    literalNote: { 'es-419': 'banqueta = sidewalk (Mexico; vereda in Southern Cone).', 'es-ES': 'acera = sidewalk (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-10', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'No encuentro mi billetera con las tarjetas de crédito.', 'es-ES': 'No encuentro mi cartera con las tarjetas de crédito.' },
    clozeTarget: { 'es-419': 'billetera', 'es-ES': 'cartera' },
    translation: 'I cannot find my wallet with the credit cards.',
    literalNote: { 'es-419': 'billetera = wallet (LatAm).', 'es-ES': 'cartera = wallet (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-11', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'Mi amigo estaba un poco enojado por el retraso.', 'es-ES': 'Mi amigo estaba un poco enfadado por el retraso.' },
    clozeTarget: { 'es-419': 'enojado', 'es-ES': 'enfadado' },
    translation: 'My friend was a little angry about the delay.',
    literalNote: { 'es-419': 'enojado = angry (LatAm).', 'es-ES': 'enfadado = angry (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-12', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'Extraño mucho la comida casera de mi abuela.', 'es-ES': 'Echo mucho de menos la comida casera de mi abuela.' },
    clozeTarget: { 'es-419': 'Extraño', 'es-ES': 'Echo' },
    translation: 'I really miss my grandmother’s home cooking.',
    literalNote: { 'es-419': 'extrañar = to miss (LatAm).', 'es-ES': 'echar de menos = to miss (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-13', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'Pedimos unas botanas para compartir antes de la cena.', 'es-ES': 'Pedimos unas tapas para compartir antes de la cena.' },
    clozeTarget: { 'es-419': 'botanas', 'es-ES': 'tapas' },
    translation: 'We ordered some snacks to share before dinner.',
    literalNote: { 'es-419': 'botanas = snacks/appetizers (Mexico; picada in Argentina).', 'es-ES': 'tapas = small plates/snacks (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-14', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'Voy a tomar el metro para llegar más rápido.', 'es-ES': 'Voy a coger el metro para llegar más rápido.' },
    clozeTarget: { 'es-419': 'tomar', 'es-ES': 'coger' },
    translation: 'I am going to take the subway to get there faster.',
    literalNote: { 'es-419': 'Always use tomar (not coger!) for transit in Latin America.', 'es-ES': 'coger el metro/bus/tren is standard everyday Spanish in Spain.' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-15', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': '¿Ustedes conocen un buen restaurante por acá?', 'es-ES': '¿Vosotros conocéis un buen restaurante por aquí?' },
    clozeTarget: { 'es-419': 'conocen', 'es-ES': 'conocéis' },
    translation: 'Do you all know a good restaurant around here?',
    literalNote: { 'es-419': 'ustedes conocen / por acá (LatAm).', 'es-ES': 'vosotros conocéis / por aquí (Spain).' },
    grammarTag: 'Dialect & Pronouns'
  },
  {
    id: 'es-dia-16', level: 'A2', freqBand: 'top-1500',
    sentence: { 'es-419': 'El jugo de durazno está muy frío y refrescante.', 'es-ES': 'El zumo de melocotón está muy frío y refrescante.' },
    clozeTarget: { 'es-419': 'durazno', 'es-ES': 'melocotón' },
    translation: 'The peach juice is very cold and refreshing.',
    literalNote: { 'es-419': 'jugo de durazno (LatAm).', 'es-ES': 'zumo de melocotón (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-17', level: 'B1', freqBand: 'top-1500',
    sentence: { 'es-419': 'Si manejan despacio por la sierra, disfrutarán el paisaje.', 'es-ES': 'Si conducís despacio por la sierra, disfrutaréis el paisaje.' },
    clozeTarget: { 'es-419': 'manejan', 'es-ES': 'conducís' },
    translation: 'If you all drive slowly through the mountains, you will enjoy the scenery.',
    literalNote: { 'es-419': 'manejar + ustedes (LatAm).', 'es-ES': 'conducir + vosotros (Spain).' },
    grammarTag: 'Dialect & Pronouns'
  },
  {
    id: 'es-dia-18', level: 'B1', freqBand: 'top-1500',
    sentence: { 'es-419': 'Esta mañana recibí tu correo en la computadora de la oficina.', 'es-ES': 'Esta mañana he recibido tu correo en el ordenador de la oficina.' },
    clozeTarget: { 'es-419': 'computadora', 'es-ES': 'ordenador' },
    translation: 'This morning I received your email on the office computer.',
    literalNote: { 'es-419': 'Preterite (recibí) + computadora (LatAm).', 'es-ES': 'Present perfect for today (he recibido) + ordenador (Spain).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'es-dia-19', level: 'B1', freqBand: 'top-1500',
    sentence: { 'es-419': 'Ojalá ustedes puedan quedarse un día más con nosotros.', 'es-ES': 'Ojalá vosotros podáis quedaros un día más con nosotros.' },
    clozeTarget: { 'es-419': 'puedan', 'es-ES': 'podáis' },
    translation: 'Hopefully you all can stay one more day with us.',
    literalNote: { 'es-419': 'ustedes puedan quedarse (LatAm).', 'es-ES': 'vosotros podáis quedaros (Spain).' },
    grammarTag: 'Dialect & Pronouns'
  },
  {
    id: 'es-dia-20', level: 'B1', freqBand: 'top-1500',
    sentence: { 'es-419': 'Reservamos dos boletos de avión y un apartamento céntrico.', 'es-ES': 'Reservamos dos billetes de avión y un piso céntrico.' },
    clozeTarget: { 'es-419': 'boletos', 'es-ES': 'billetes' },
    translation: 'We booked two plane tickets and a central apartment.',
    literalNote: { 'es-419': 'boletos / apartamento (LatAm).', 'es-ES': 'billetes / piso (Spain).' },
    grammarTag: 'Dialect Vocab'
  }
];

export function applySpanishDialectEnrichment(cards: DeckCard[]): DeckCard[] {
  const enriched = cards.map((card) => {
    const patch = ES_DECK_DIALECT_PATCHES[card.id];
    if (!patch) return card;
    return {
      ...card,
      sentence: patch.sentence,
      clozeTarget: patch.clozeTarget ?? card.clozeTarget,
      literalNote: patch.literalNote ?? card.literalNote,
      dialectVariants: {
        'es-419': {
          target: patch.sentence['es-419'],
          answer: typeof patch.clozeTarget === 'object' ? patch.clozeTarget['es-419'] : undefined,
          note: typeof patch.literalNote === 'object' ? patch.literalNote['es-419'] : undefined
        },
        'es-ES': {
          target: patch.sentence['es-ES'],
          answer: typeof patch.clozeTarget === 'object' ? patch.clozeTarget['es-ES'] : undefined,
          note: typeof patch.literalNote === 'object' ? patch.literalNote['es-ES'] : undefined
        }
      }
    };
  });
  return [...enriched, ...ES_EXTRA_DIALECT_CARDS];
}
