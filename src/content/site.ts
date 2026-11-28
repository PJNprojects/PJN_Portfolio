// Every word and every picture on the site lives here. Edit this file, not the components.
// Confidentiality: describe what a device does, never the specific parts inside it.

/** Files in public/media. Replace a file with a newer one of the same name and the site picks it up. */
const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`;

export type Picture = { src: string; srcSet: string; width: number; height: number; alt: string };

const picture = (name: string, large: number, small: number, ratio: number, alt: string): Picture => ({
  src: media(`${name}-${large}.webp`),
  srcSet: `${media(`${name}-${small}.webp`)} ${small}w, ${media(`${name}-${large}.webp`)} ${large}w`,
  width: large,
  height: Math.round(large * ratio),
  alt,
});

export const site = {
  name: 'Panchajanyam',
  email: 'contact@pjnprojects.com',
  // WhatsApp and phone. Digits only with the country code (91 = India), no plus sign or spaces.
  phone: '919701522230',
  phoneShown: '+91 97015 22230',
  description:
    'Panchajanyam is a product engineering studio. You bring the idea. We design the electronics, model the parts in 3D, print, cast and fabricate them, and get the product made.',
  nav: [
    { label: 'What we make', href: '#make' },
    { label: 'Projects', href: '#projects' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Help', href: '#help' },
  ],
  cta: { label: 'Start a project', href: '#brief' },
  // Add { label: 'LinkedIn', href: 'https://…' } here when the pages exist. Empty means no links are shown.
  social: [] as { label: string; href: string }[],
};

export const hero = {
  line1: 'Idea in.',
  line2: 'Product out.',
  cta: 'Tell us your idea',
  second: 'See what we make',
  pickLabel: 'Show the part as',
  hint: 'Drag the part to turn it. Pick a process to change what it is made of.',
};

// The six things the studio does. The home page's turning part and the "what we make" section
// both read this list. `id` picks the material drawn on the part (see the materials in global.css).
export const makes = [
  {
    id: 'pcb', name: 'Electronics',
    line: 'Circuit boards, firmware and wireless, designed from scratch.',
    text: 'Our own schematics and board layouts, proven on a breadboard first, with the firmware that runs on them.',
    points: ['Schematic and PCB layout', 'Firmware', 'Bluetooth, Wi-Fi and RFID'],
  },
  {
    id: 'cad', name: '3D design',
    line: 'Parts and enclosures modelled from a blank file.',
    text: 'We model a part from a sketch, a sample or a description, sized to fit what goes inside it and ready for the process that will make it.',
    points: ['3D models from scratch', 'Enclosures built around a board', 'Files ready to print, cast or mould'],
  },
  {
    id: 'fdm', name: '3D printing',
    line: 'Printed prototypes and working parts.',
    text: 'Filament printing for prototypes you can hold the same week, and for working parts in small numbers.',
    points: ['PLA and ABS', 'Fit and function prototypes', 'Short runs'],
  },
  {
    id: 'resin', name: 'Resin printing',
    line: 'Fine detail and a smooth surface.',
    text: 'Resin prints where small features, accuracy and surface finish matter more than speed.',
    points: ['Fine features', 'Smooth finish', 'Masters for casting'],
  },
  {
    id: 'metal', name: 'Metal fabrication',
    line: 'Metal parts made to the design.',
    text: 'Metal parts made to drawing, such as the counterweight on our first device.',
    points: ['Parts made to drawing', 'Weights and fittings', 'Matched to the printed parts'],
  },
  {
    id: 'rubber', name: 'Rubber fabrication',
    line: 'Flexible parts that seal, grip and protect.',
    text: 'Rubber parts made to fit the rest of the product.',
    points: ['Made to fit the design', 'Flexible and hard-wearing', 'Small batches'],
  },
];

export const make = {
  heading: 'What we make',
  lead: 'Electronics is one bench. Next to it we design parts in 3D and make them: printed, cast, in metal and in rubber. Bring the whole product or one part of it.',
  note: 'Need a process that is not listed? Ask. We also cast small batches and prepare designs for injection moulding.',
};

export const marquee = [
  'Electronics', 'Firmware', '3D design', '3D printing', 'Resin printing', 'Metal fabrication', 'Rubber fabrication', 'Vacuum casting', 'Production',
];

export const work = {
  heading: 'One collar, taken apart',
  intro:
    'Markwave needed a collar that tells a farmer when a buffalo is in heat or running a temperature. We built it from the first schematic to the counterweight, and it is now a working prototype in its final phase. Here is what is inside, and what each part says about us.',
  provesLabel: 'What this shows',
  steps: [
    {
      title: 'Enclosure',
      label: 'The base, straight off the printer',
      text:
        'Top and base, modelled from scratch to fit our own board, then 3D-printed. This is the base as it left the printer: strap slots, screw bosses, layer lines and all. The lid is the part you saw at the top of the page.',
      proves: ['3D design from a blank file', '3D printing in PLA and ABS', 'Vacuum-casting trials for small batches'],
      picture: picture('collar-base', 1120, 640, 1400 / 1120, 'The 3D-printed base of the collar enclosure, black, with two strap slots and four screw bosses'),
    },
    {
      title: 'Circuit board',
      label: 'Our own board, assembled',
      text:
        'Our own layout, proven on a breadboard first and then made as a board. Motion sensing, a tag reader, radio and power management share one small board that runs on batteries.',
      proves: ['Schematic and PCB layout', 'SMD soldering and rework', 'Firmware for sensing, radio and power'],
      picture: picture('collar-board', 1086, 640, 1448 / 1086, 'The collar circuit board, green, populated with surface-mount parts and four battery spring contacts'),
    },
    {
      title: 'Antenna coil',
      label: 'The reader antenna',
      text:
        'The collar reads a microchip placed under the animal’s skin, which reports identity and body temperature. This coil is the reader’s antenna: it powers the chip and listens for the answer through hide and hair.',
      proves: ['Low-frequency RFID', 'Antenna tuning', 'Bluetooth and Wi‑Fi links'],
      picture: picture('collar-coil', 1086, 640, 1448 / 1086, 'A flat wound antenna coil on a ferrite plate with two leads'),
    },
    {
      title: 'Bench test',
      label: 'The carrier on the scope',
      text:
        'Nothing leaves the bench on trust. This is the reader’s carrier on the oscilloscope, steady at 133.33 kHz. A design counts as working when the instrument agrees.',
      proves: ['Oscilloscope and signal debugging', 'Breadboard first, board second', 'Measured, then shipped'],
      picture: picture('bench-scope', 1600, 800, 900 / 1600, 'An oscilloscope screen showing a steady carrier wave measured at 133.33 kHz'),
    },
  ],
};

// Each project sits on its own frequency. A visitor opens it by tuning the coil to that frequency.
// To add a project: add an entry here, give it a free frequency between 100 and 170 kHz, and add
// its page and route (see src/pages/Markwave.tsx and src/App.tsx).
export const projects = [
  {
    id: 'markwave',
    name: 'Markwave',
    what: 'Livestock health collar',
    khz: 133.33, // the carrier we measured on the bench for the collar's tag reader
    path: '/markwave',
  },
];

export const tuner = {
  heading: 'Tune in to open a project',
  text:
    'Every client project sits on its own frequency. Tune the coil to 133.33 kHz and the first one opens. Scroll over the dial, drag it, or turn the knob.',
  range: [100, 170] as [number, number], // kHz across the dial
  start: 112.6,
  knob: 'Tuning capacitor',
  auto: 'Auto-tune',
  unit: 'kHz',
  signal: 'Signal',
  states: {
    off: 'No carrier. Keep turning.',
    near: 'Getting warmer.',
    locked: 'Locked on. Hold it there.',
    opening: 'Carrier locked. Opening the project',
  },
  channel: 'Channel',
  hidden: 'Tune in to see it',
  channelsTitle: 'Channels',
  locked: 'Locked',
  open: 'Open',
  free: { name: 'Your idea', what: 'This channel is free', action: 'Claim it', href: '#brief' },
};

export const project = {
  back: 'All channels',
  status: 'Carrier locked',
  closing: 'Have a device like this in mind?',
  closingButton: 'Tell us your idea',
};

export const film = {
  heading: 'What the collar watches for',
  text:
    'A buffalo in heat moves more, ruminates less and runs slightly warmer. The collar watches all three and raises the flag only when they agree.',
  caption: 'Concept animation of the detection logic.',
  src: media('heat-detection.mp4'),
  poster: media('heat-detection-poster.webp'),
  width: 1280,
  height: 708,
  // Start time of each chapter, in seconds of the web file.
  chapters: [
    { label: 'A normal day', at: 0 },
    { label: 'Movement', at: 6.07 },
    { label: 'Temperature', at: 18.2 },
    { label: 'The decision', at: 24 },
  ],
  play: 'Play',
  pause: 'Pause',
};

export const process = {
  heading: 'How a project runs',
  intro:
    'You bring the idea. We say yes, no, or how, and we start. This is the usual path; the pace depends on the device.',
  sheet: 'Datasheet',
  columns: ['Step', 'Typical'] as [string, string],
  // Timings are typical, not promises. Confirm them before launch.
  stages: [
    { verb: 'Talk', sum: 'Week one', rows: [['We talk', 'a call'], ['We write the brief', 'a page'], ['We say yes, no, or how', 'a day']] },
    { verb: 'Design', sum: 'Schematic to layout', rows: [['Schematic and parts list', '1–2 weeks'], ['Board layout', '1 week'], ['Firmware', 'alongside']] },
    { verb: 'Prototype', sum: 'Bench to hand', rows: [['Breadboard proof', 'days'], ['First boards made and tested', '2–3 weeks'], ['Case printed to fit', 'days']] },
    { verb: 'Produce', sum: 'One to many', rows: [['Castings or moulds', 'by quantity'], ['Counterweights and fittings', 'by quantity'], ['Parts ordered from distributors', 'by lead time']] },
  ],
  result: 'You hold a working device, and the files to make more.',
};

export const about = {
  heading: 'What you bring, what we bring',
  // Drawn as a pinout: the studio is the chip, your side is the inputs, ours is the outputs.
  chip: { part: 'PJN-01', line: 'Product engineering studio' },
  you: {
    title: 'In: you bring',
    items: [
      ['Idea', 'even as a sketch'],
      ['Time', 'a few hours for our questions'],
      ['Budget', 'to build it'],
    ],
  },
  we: {
    title: 'Out: we bring',
    items: [
      ['Electronics', 'board and firmware'],
      ['3D design', 'parts modelled from scratch'],
      ['Printed parts', 'filament and resin'],
      ['Metal and rubber', 'fabricated to the design'],
      ['Production', 'parts sourced, batches made'],
    ],
  },
  // Words wrapped in [[ ]] are highlighted.
  story:
    'Panchajanyam is the conch Krishna sounds to begin the battle. We took the name because [[starting is the hard part]]: most ideas never reach a workbench, and most workbenches never see a finished product. Where a software team ships an app, we ship [[the thing you can hold]].',
};

export const brief = {
  heading: 'Tell us your idea',
  lead: 'Three taps and a line, and the page writes the brief for you. We reply with yes, no, or how.',
  haveQuestion: 'What do you have?',
  have: [
    ['An idea', 'an idea'],
    ['A sketch', 'a sketch'],
    ['A prototype', 'a working prototype'],
    ['A product to improve', 'a product to improve'],
  ],
  needQuestion: 'What do you need?',
  need: [
    ['Circuit board', 'a circuit board'],
    ['Firmware', 'firmware'],
    ['Wireless', 'wireless'],
    ['Enclosure', 'an enclosure'],
    ['3D design', 'a 3D model'],
    ['3D or resin printing', 'printed parts'],
    ['Metal or rubber parts', 'metal or rubber parts'],
    ['Production', 'a production run'],
  ],
  contactLabel: 'How do we reach you?',
  contactPlaceholder: 'Your phone number or email',
  lineLabel: 'In a line, what is it?',
  linePlaceholder: 'A handheld meter with a printed case',
  outLabel: 'Your brief',
  whatsapp: 'Send on WhatsApp',
  send: 'Send by email',
  save: 'Save our number to your contacts',
  hintMail: 'Either one opens with the brief already written. You press send.',
  hintSaved: 'Sent. We’ll write back within a few days.',
  subject: 'An idea for Panchajanyam',
  portal: 'Client sign-in',
};

export const footer = {
  invite: 'Start with one line.',
  button: 'Write to us',
  place: 'Product engineering studio, India',
  rev: 'Rev C',
  legal: '© 2026 Panchajanyam',
};
