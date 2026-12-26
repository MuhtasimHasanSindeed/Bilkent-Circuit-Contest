/* Round 1, Pre-Selection: the seven sessions of the contest syllabus. */
(function (root) {
  const BCC = (root.BCC = root.BCC || {});
  BCC.SESSIONS = [
    { id: 's1', n: 1, title: 'The language of circuits', line: 'Charge, current, voltage, power, Ohm’s law, resistivity, sign convention' },
    { id: 's2', n: 2, title: 'Kirchhoff’s laws and equivalent resistance', line: 'KCL, KVL, dividers, bridges, symmetry, Y–Δ, cubes, ladders and grids' },
    { id: 's3', n: 3, title: 'Systematic analysis', line: 'Node voltages, mesh currents, superposition, Millman, dependent sources' },
    { id: 's4', n: 4, title: 'Equivalent circuits and measurement', line: 'Thévenin, Norton, maximum power, real batteries, ammeters and voltmeters' },
    { id: 's5', n: 5, title: 'Capacitors', line: 'Q = CV, stored energy, dielectrics, charge sharing and the energy lost' },
    { id: 's6', n: 6, title: 'RC transients', line: 'Time constant, initial value, final value, several switching events' },
    { id: 's7', n: 7, title: 'Nonlinear elements', line: 'Ideal diodes, lamps, load lines, and how to attack mixed problems' },
  ];
  BCC.lessons = {}; BCC.books = {}; BCC.mocks = {}; BCC.games = BCC.games || {};
  BCC.lesson = l => { BCC.lessons[l.id] = l; };
  BCC.book = (id, list) => { BCC.books[id] = list; };
  BCC.mock = m => { BCC.mocks[m.id] = m; };
  /* resistor colour code, digit 0 to 9 */
  BCC.BAND = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
})(typeof window !== 'undefined' ? window : globalThis);
