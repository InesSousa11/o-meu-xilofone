// ---------------------------------------------------------------
//  THE XYLOPHONE'S STARTING COLOURS, AND THE NAME ON THE PRESENT
// ---------------------------------------------------------------

export const CONFIG = {
  // The name on the present. Keep this as '' here: the real name is added during
  // the build by tools/add-name.mjs, so that it never appears in the public code.
  // Use a first name or nickname only: anyone with the link can open the app.
  // Without a name there is no present, and the app first asks who will play.
  name: '',

  // The bars of the real xylophone, from LEFT (longest) to RIGHT (shortest).
  // These are the starting colours. Mum can change them inside the app.
  bars: [
    { note: 'C',  label: 'Dó',  paint: 'red' },
    { note: 'D',  label: 'Ré',  paint: 'orange' },
    { note: 'E',  label: 'Mi',  paint: 'yellow' },
    { note: 'F',  label: 'Fá',  paint: 'green' },
    { note: 'G',  label: 'Sol', paint: 'lightblue' },
    { note: 'A',  label: 'Lá',  paint: 'blue' },
    { note: 'B',  label: 'Si',  paint: 'purple' },
    { note: "C'", label: 'Dó',  paint: 'pink' },
  ],
};

// Every colour a bar can have. `back` fills the screen while a song plays: a little
// deeper, so that the falling notes stand out without an outline. `ink` is the text.
export const PAINTS = {
  red:       { name: 'Vermelho',     color: '#E5383B', back: '#C6202B', ink: '#FFFFFF' },
  orange:    { name: 'Laranja',      color: '#F78321', back: '#DF6300', ink: '#3A1D00' },
  yellow:    { name: 'Amarelo',      color: '#FFCE1F', back: '#F0AB00', ink: '#4A3500' },
  lime:      { name: 'Verde-claro',  color: '#A3D139', back: '#88B21C', ink: '#2A3A00' },
  green:     { name: 'Verde',        color: '#3DAA4F', back: '#21903A', ink: '#FFFFFF' },
  teal:      { name: 'Verde-azulado', color: '#12908E', back: '#007674', ink: '#FFFFFF' },
  lightblue: { name: 'Azul-claro',   color: '#4CC3EE', back: '#259FCC', ink: '#06344A' },
  blue:      { name: 'Azul-escuro',  color: '#2456B8', back: '#123E97', ink: '#FFFFFF' },
  purple:    { name: 'Roxo',         color: '#7B3FA8', back: '#602A8A', ink: '#FFFFFF' },
  pink:      { name: 'Cor-de-rosa',  color: '#F277A8', back: '#D85D90', ink: '#4A0A26' },
  white:     { name: 'Branco',       color: '#FFFFFF', back: '#EADCC2', ink: '#3B2A22' },
};
