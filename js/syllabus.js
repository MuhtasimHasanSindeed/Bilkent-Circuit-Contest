/* The rounds and sessions of the contest syllabus. */
(function (root) {
  const BCC = (root.BCC = root.BCC || {});
  BCC.SESSIONS = [
    { id: 's1', round: 1, n: 1, title: 'The language of circuits', line: 'Charge, current, voltage, power, Ohm’s law, resistivity, sign convention' },
    { id: 's2', round: 1, n: 2, title: 'Kirchhoff’s laws and equivalent resistance', line: 'KCL, KVL, dividers, bridges, symmetry, Y–Δ, cubes, ladders and grids' },
    { id: 's3', round: 1, n: 3, title: 'Systematic analysis', line: 'Node voltages, mesh currents, superposition, Millman, dependent sources' },
    { id: 's4', round: 1, n: 4, title: 'Equivalent circuits and measurement', line: 'Thévenin, Norton, maximum power, real batteries, ammeters and voltmeters' },
    { id: 's5', round: 1, n: 5, title: 'Capacitors', line: 'Q = CV, stored energy, dielectrics, charge sharing and the energy lost' },
    { id: 's6', round: 1, n: 6, title: 'RC transients', line: 'Time constant, initial value, final value, several switching events' },
    { id: 's7', round: 1, n: 7, title: 'Nonlinear elements', line: 'Ideal diodes, lamps, load lines, and how to attack mixed problems' },
    { id: 't1', round: 2, n: 1, title: 'Inductors and RL circuits', line: 'v = L di/dt, magnetic energy, what cannot jump and why, RL transients' },
    { id: 't2', round: 2, n: 2, title: 'First-order circuits in depth', line: 'First-order differential equations from scratch, switching sequences, pulses, several switches' },
    { id: 't3', round: 2, n: 3, title: 'RLC natural response', line: 'LC oscillation, series and parallel RLC, over-, critically and underdamped' },
    { id: 't4', round: 2, n: 4, title: 'RLC step response', line: 'Initial conditions, step response, overshoot, reading the damping off the circuit' },
    { id: 't5', round: 2, n: 5, title: 'AC steady state', line: 'Complex numbers, phasors, impedance, RMS values, average power, power factor' },
    { id: 't6', round: 2, n: 6, title: 'Resonance and filters', line: 'Resonance, quality factor, bandwidth, first-order RC and RL filters' },
  ];
  BCC.ROUNDS = [
    { n: 1, name: 'Pre-Selection', sub: 'DC circuits, measurement and the capacitor', mock: 'r1' },
    { n: 2, name: 'Selection', sub: 'RL, RLC and AC circuits', mock: 'r2' },
  ];
  BCC.inRound = n => BCC.SESSIONS.filter(s => s.round === n);
  BCC.lessons = {}; BCC.books = {}; BCC.mocks = {}; BCC.games = BCC.games || {};
  BCC.lesson = l => { BCC.lessons[l.id] = l; };
  BCC.book = (id, list) => { BCC.books[id] = list; };
  BCC.mock = m => { BCC.mocks[m.id] = m; };
  /* resistor colour code, digit 0 to 9 */
  BCC.BAND = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'grey', 'white'];
})(typeof window !== 'undefined' ? window : globalThis);
