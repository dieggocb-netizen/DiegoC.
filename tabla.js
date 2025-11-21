document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('periodicGrid');
    const infoPanel = document.getElementById('infoPanel');
    
    // Base de datos completa con 118 elementos
    // z=Número Atómico, s=Símbolo, n=Nombre, m=Masa Atómica, c=Columna, r=Fila, t=Tipo (para color/estilo), d=Descripción
    const elements = [
        // Fila 1
        { z: 1, s: 'H', n: 'Hidrógeno', m: '1.008', c: 1, r: 1, t: 'no-metal', d: "El elemento más ligero y abundante del universo." },
        { z: 2, s: 'He', n: 'Helio', m: '4.0026', c: 18, r: 1, t: 'noble', d: "Gas noble inerte, usado en globos y criogenia." },
        
        // Fila 2
        { z: 3, s: 'Li', n: 'Litio', m: '6.94', c: 1, r: 2, t: 'alcalino', d: "Metal blando, usado en baterías." },
        { z: 4, s: 'Be', n: 'Berilio', m: '9.0122', c: 2, r: 2, t: 'alcalino-terreo', d: "Metal ligero y duro, transparente a los rayos X." },
        { z: 5, s: 'B', n: 'Boro', m: '10.81', c: 13, r: 2, t: 'metaloide', d: "Usado en vidrios resistentes al calor." },
        { z: 6, s: 'C', n: 'Carbono', m: '12.011', c: 14, r: 2, t: 'no-metal', d: "La base de la química orgánica y la vida." },
        { z: 7, s: 'N', n: 'Nitrógeno', m: '14.007', c: 15, r: 2, t: 'no-metal', d: "Compone el 78% de la atmósfera." },
        { z: 8, s: 'O', n: 'Oxígeno', m: '15.999', c: 16, r: 2, t: 'no-metal', d: "Esencial para la respiración y la combustión." },
        { z: 9, s: 'F', n: 'Flúor', m: '18.998', c: 17, r: 2, t: 'halogeno', d: "El elemento más electronegativo y reactivo." },
        { z: 10, s: 'Ne', n: 'Neón', m: '20.180', c: 18, r: 2, t: 'noble', d: "Gas noble para letreros luminosos." },

        // Fila 3
        { z: 11, s: 'Na', n: 'Sodio', m: '22.990', c: 1, r: 3, t: 'alcalino', d: "Componente principal de la sal de mesa." },
        { z: 12, s: 'Mg', n: 'Magnesio', m: '24.305', c: 2, r: 3, t: 'alcalino-terreo', d: "Esencial para la clorofila en las plantas." },
        { z: 13, s: 'Al', n: 'Aluminio', m: '26.982', c: 13, r: 3, t: 'metal-post', d: "Metal ligero, resistente y muy reciclable." },
        { z: 14, s: 'Si', n: 'Silicio', m: '28.085', c: 14, r: 3, t: 'metaloide', d: "Fundamental para la electrónica y chips." },
        { z: 15, s: 'P', n: 'Fósforo', m: '30.974', c: 15, r: 3, t: 'no-metal', d: "Parte vital del ADN y moléculas de energía." },
        { z: 16, s: 'S', n: 'Azufre', m: '32.06', c: 16, r: 3, t: 'no-metal', d: "Sólido amarillo, conocido por su olor característico." },
        { z: 17, s: 'Cl', n: 'Cloro', m: '35.45', c: 17, r: 3, t: 'halogeno', d: "Usado para desinfectar agua." },
        { z: 18, s: 'Ar', n: 'Argón', m: '39.948', c: 18, r: 3, t: 'noble', d: "Gas inerte usado en soldaduras y bombillas." },
        
        // Fila 4 (Incluye la primera fila de metales de transición)
        { z: 19, s: 'K', n: 'Potasio', m: '39.098', c: 1, r: 4, t: 'alcalino', d: "Esencial para la función nerviosa y muscular." },
        { z: 20, s: 'Ca', n: 'Calcio', m: '40.078', c: 2, r: 4, t: 'alcalino-terreo', d: "Necesario para huesos y dientes fuertes." },
        { z: 21, s: 'Sc', n: 'Escandio', m: '44.956', c: 3, r: 4, t: 'transicion', d: "Se usa en aleaciones aeroespaciales ligeras." },
        { z: 22, s: 'Ti', n: 'Titanio', m: '47.867', c: 4, r: 4, t: 'transicion', d: "Fuerte y resistente a la corrosión, usado en implantes." },
        { z: 23, s: 'V', n: 'Vanadio', m: '50.942', c: 5, r: 4, t: 'transicion', d: "Usado en aleaciones de acero." },
        { z: 24, s: 'Cr', n: 'Cromo', m: '51.996', c: 6, r: 4, t: 'transicion', d: "Da un acabado brillante a los metales (cromado)." },
        { z: 25, s: 'Mn', n: 'Manganeso', m: '54.938', c: 7, r: 4, t: 'transicion', d: "Importante en la producción de acero." },
        { z: 26, s: 'Fe', n: 'Hierro', m: '55.845', c: 8, r: 4, t: 'transicion', d: "Metal fundamental para la industria y la sangre." },
        { z: 27, s: 'Co', n: 'Cobalto', m: '58.933', c: 9, r: 4, t: 'transicion', d: "Usado en pigmentos azules y superaleaciones." },
        { z: 28, s: 'Ni', n: 'Níquel', m: '58.693', c: 10, r: 4, t: 'transicion', d: "Resistente a la corrosión, usado en monedas." },
        { z: 29, s: 'Cu', n: 'Cobre', m: '63.546', c: 11, r: 4, t: 'transicion', d: "Excelente conductor de electricidad." },
        { z: 30, s: 'Zn', n: 'Zinc', m: '65.38', c: 12, r: 4, t: 'transicion', d: "Usado para galvanizar acero y protegerlo." },
        { z: 31, s: 'Ga', n: 'Galio', m: '69.723', c: 13, r: 4, t: 'metal-post', d: "Se derrite en la mano." },
        { z: 32, s: 'Ge', n: 'Germanio', m: '72.63', c: 14, r: 4, t: 'metaloide', d: "Usado en fibra óptica." },
        { z: 33, s: 'As', n: 'Arsénico', m: '74.922', c: 15, r: 4, t: 'metaloide', d: "Conocido veneno; también usado en semiconductores." },
        { z: 34, s: 'Se', n: 'Selenio', m: '78.971', c: 16, r: 4, t: 'no-metal', d: "Fotoconductor, usado en fotocopiadoras." },
        { z: 35, s: 'Br', n: 'Bromo', m: '79.904', c: 17, r: 4, t: 'halogeno', d: "Único no-metal líquido a temperatura ambiente." },
        { z: 36, s: 'Kr', n: 'Kriptón', m: '83.798', c: 18, r: 4, t: 'noble', d: "Gas inerte usado en flashes fotográficos." },

        // Fila 5
        { z: 37, s: 'Rb', n: 'Rubidio', m: '85.468', c: 1, r: 5, t: 'alcalino', d: "Metal muy reactivo, usado en celdas fotoeléctricas." },
        { z: 38, s: 'Sr', n: 'Estroncio', m: '87.62', c: 2, r: 5, t: 'alcalino-terreo', d: "Da el color rojo brillante a los fuegos artificiales." },
        { z: 39, s: 'Y', n: 'Itrio', m: '88.906', c: 3, r: 5, t: 'transicion', d: "Usado en fósforos de color rojo en pantallas." },
        { z: 40, s: 'Zr', n: 'Circonio', m: '91.224', c: 4, r: 5, t: 'transicion', d: "Resistente a la corrosión, usado en reactores nucleares." },
        { z: 41, s: 'Nb', n: 'Niobio', m: '92.906', c: 5, r: 5, t: 'transicion', d: "Usado en superaleaciones y electroimanes superconductores." },
        { z: 42, s: 'Mo', n: 'Molibdeno', m: '95.96', c: 6, r: 5, t: 'transicion', d: "Se añade al acero para hacerlo más fuerte." },
        { z: 43, s: 'Tc', n: 'Tecnecio', m: '(98)', c: 7, r: 5, t: 'transicion', d: "El elemento más ligero sin isótopos estables (radioactivo)." },
        { z: 44, s: 'Ru', n: 'Rutenio', m: '101.07', c: 8, r: 5, t: 'transicion', d: "Usado para endurecer aleaciones de platino y paladio." },
        { z: 45, s: 'Rh', n: 'Rodio', m: '102.91', c: 9, r: 5, t: 'transicion', d: "Metal raro y resistente a la corrosión." },
        { z: 46, s: 'Pd', n: 'Paladio', m: '106.42', c: 10, r: 5, t: 'transicion', d: "Metal usado en convertidores catalíticos." },
        { z: 47, s: 'Ag', n: 'Plata', m: '107.87', c: 11, r: 5, t: 'transicion', d: "El mejor conductor eléctrico y térmico." },
        { z: 48, s: 'Cd', n: 'Cadmio', m: '112.41', c: 12, r: 5, t: 'transicion', d: "Usado en baterías recargables y pigmentos." },
        { z: 49, s: 'In', n: 'Indio', m: '114.82', c: 13, r: 5, t: 'metal-post', d: "Usado para hacer pantallas táctiles (ITO)." },
        { z: 50, s: 'Sn', n: 'Estaño', m: '118.71', c: 14, r: 5, t: 'metal-post', d: "Se usa para recubrir latas y hacer soldadura." },
        { z: 51, s: 'Sb', n: 'Antimonio', m: '121.76', c: 15, r: 5, t: 'metaloide', d: "Usado para endurecer aleaciones de plomo." },
        { z: 52, s: 'Te', n: 'Telurio', m: '127.60', c: 16, r: 5, t: 'metaloide', d: "Usado en semiconductores y cerámica." },
        { z: 53, s: 'I', n: 'Yodo', m: '126.90', c: 17, r: 5, t: 'halogeno', d: "Esencial para la tiroides; usado como antiséptico." },
        { z: 54, s: 'Xe', n: 'Xenón', m: '131.29', c: 18, r: 5, t: 'noble', d: "Gas inerte usado en faros de alta intensidad." },

        // Fila 6
        { z: 55, s: 'Cs', n: 'Cesio', m: '132.91', c: 1, r: 6, t: 'alcalino', d: "El metal alcalino más reactivo." },
        { z: 56, s: 'Ba', n: 'Bario', m: '137.33', c: 2, r: 6, t: 'alcalino-terreo', d: "Usado en exámenes de rayos X del tracto digestivo." },
        { z: 57, s: 'La-Lu', n: 'Lantánidos', m: '---', c: 3, r: 6, t: 'lantanido-placeholder', d: "Bloque de elementos raros. Ver serie inferior." },
        { z: 72, s: 'Hf', n: 'Hafnio', m: '178.49', c: 4, r: 6, t: 'transicion', d: "Usado en microchips y barras de control nuclear." },
        { z: 73, s: 'Ta', n: 'Tántalo', m: '180.95', c: 5, r: 6, t: 'transicion', d: "Usado en condensadores de alta capacidad." },
        { z: 74, s: 'W', n: 'Wolframio', m: '183.84', c: 6, r: 6, t: 'transicion', d: "Tiene el punto de fusión más alto de todos los metales." },
        { z: 75, s: 'Re', n: 'Renio', m: '186.21', c: 7, r: 6, t: 'transicion', d: "Usado en aleaciones para turbinas de avión." },
        { z: 76, s: 'Os', n: 'Osmio', m: '190.23', c: 8, r: 6, t: 'transicion', d: "El elemento más denso conocido." },
        { z: 77, s: 'Ir', n: 'Iridio', m: '192.22', c: 9, r: 6, t: 'transicion', d: "Muy resistente a la corrosión, usado en joyerías y bujías." },
        { z: 78, s: 'Pt', n: 'Platino', m: '195.08', c: 10, r: 6, t: 'transicion', d: "Metal precioso usado en joyería y catalizadores." },
        { z: 79, s: 'Au', n: 'Oro', m: '196.97', c: 11, r: 6, t: 'transicion', d: "Metal precioso, denso y muy maleable." },
        { z: 80, s: 'Hg', n: 'Mercurio', m: '200.59', c: 12, r: 6, t: 'transicion', d: "El único metal líquido a temperatura ambiente." },
        { z: 81, s: 'Tl', n: 'Talio', m: '204.38', c: 13, r: 6, t: 'metal-post', d: "Metal blando y muy tóxico." },
        { z: 82, s: 'Pb', n: 'Plomo', m: '207.2', c: 14, r: 6, t: 'metal-post', d: "Metal pesado, usado para blindar la radiación." },
        { z: 83, s: 'Bi', n: 'Bismuto', m: '208.98', c: 15, r: 6, t: 'metal-post', d: "El elemento estable más pesado, usado en cosméticos." },
        { z: 84, s: 'Po', n: 'Polonio', m: '(209)', c: 16, r: 6, t: 'metal-post', d: "Altamente radioactivo, se usa en fuentes de calor atómico." },
        { z: 85, s: 'At', n: 'Astato', m: '(210)', c: 17, r: 6, t: 'halogeno', d: "Halógeno radioactivo, poco conocido." },
        { z: 86, s: 'Rn', n: 'Radón', m: '(222)', c: 18, r: 6, t: 'noble', d: "Gas noble radioactivo que puede acumularse en sótanos." },
        
        // Fila 7
        { z: 87, s: 'Fr', n: 'Francio', m: '(223)', c: 1, r: 7, t: 'alcalino', d: "El elemento más radioactivo y menos estable." },
        { z: 88, s: 'Ra', n: 'Radio', m: '(226)', c: 2, r: 7, t: 'alcalino-terreo', d: "Radioactivo, brilla en la oscuridad (históricamente en relojes)." },
        { z: 89, s: 'Ac-Lr', n: 'Actínidos', m: '---', c: 3, r: 7, t: 'actinido-placeholder', d: "Bloque de elementos radioactivos. Ver serie inferior." },
        { z: 104, s: 'Rf', n: 'Rutherfordio', m: '(267)', c: 4, r: 7, t: 'transicion', d: "Elemento sintético muy radioactivo." },
        { z: 105, s: 'Db', n: 'Dubnio', m: '(268)', c: 5, r: 7, t: 'transicion', d: "Elemento sintético, poco estudiado." },
        { z: 106, s: 'Sg', n: 'Seaborgio', m: '(271)', c: 6, r: 7, t: 'transicion', d: "Elemento sintético, nombrado en honor a Glenn T. Seaborg." },
        { z: 107, s: 'Bh', n: 'Bohrio', m: '(272)', c: 7, r: 7, t: 'transicion', d: "Elemento sintético, nombrado en honor a Niels Bohr." },
        { z: 108, s: 'Hs', n: 'Hasio', m: '(270)', c: 8, r: 7, t: 'transicion', d: "Elemento sintético, muy inestable." },
        { z: 109, s: 'Mt', n: 'Meitnerio', m: '(276)', c: 9, r: 7, t: 'transicion', d: "Elemento sintético, nombrado en honor a Lise Meitner." },
        { z: 110, s: 'Ds', n: 'Darmstadtio', m: '(281)', c: 10, r: 7, t: 'transicion', d: "Elemento sintético, nombrado por la ciudad alemana de Darmstadt." },
        { z: 111, s: 'Rg', n: 'Roentgenio', m: '(280)', c: 11, r: 7, t: 'transicion', d: "Elemento sintético, nombrado en honor a Wilhelm Röntgen." },
        { z: 112, s: 'Cn', n: 'Copernicio', m: '(285)', c: 12, r: 7, t: 'transicion', d: "Elemento sintético, nombrado en honor a Copérnico." },
        { z: 113, s: 'Nh', n: 'Nihonio', m: '(286)', c: 13, r: 7, t: 'desconocido', d: "Elemento sintético, nombrado por el nombre japonés de Japón (Nihon)." },
        { z: 114, s: 'Fl', n: 'Flerovio', m: '(289)', c: 14, r: 7, t: 'desconocido', d: "Elemento sintético, nombrado en honor al Laboratorio Flerov." },
        { z: 115, s: 'Mc', n: 'Moscovio', m: '(290)', c: 15, r: 7, t: 'desconocido', d: "Elemento sintético, nombrado por la región de Moscú." },
        { z: 116, s: 'Lv', n: 'Livermorio', m: '(293)', c: 16, r: 7, t: 'desconocido', d: "Elemento sintético, nombrado por el Laboratorio Lawrence Livermore." },
        { z: 117, s: 'Ts', n: 'Teneso', m: '(294)', c: 17, r: 7, t: 'desconocido', d: "Elemento sintético, nombrado por el estado de Tennessee, EEUU." },
        { z: 118, s: 'Og', n: 'Oganesón', m: '(294)', c: 18, r: 7, t: 'desconocido', d: "Elemento sintético, el gas noble más pesado." },

        // Bloque Lantánidos (Columna/Fila especial: 4, 8)
        { z: 57, s: 'La', n: 'Lantano', m: '138.91', c: 4, r: 8, t: 'lantanido', d: "Usado en lentes de cámaras de alta calidad." },
        { z: 58, s: 'Ce', n: 'Cerio', m: '140.12', c: 5, r: 8, t: 'lantanido', d: "Usado en piedras de encendedores." },
        { z: 59, s: 'Pr', n: 'Praseodimio', m: '140.91', c: 6, r: 8, t: 'lantanido', d: "Usado en vidrios de soldadura." },
        { z: 60, s: 'Nd', n: 'Neodimio', m: '144.24', c: 7, r: 8, t: 'lantanido', d: "Usado en imanes permanentes muy potentes." },
        { z: 61, s: 'Pm', n: 'Prometio', m: '(145)', c: 8, r: 8, t: 'lantanido', d: "El único lantánido radioactivo." },
        { z: 62, s: 'Sm', n: 'Samario', m: '150.36', c: 9, r: 8, t: 'lantanido', d: "Usado en imanes especiales y barras de control nuclear." },
        { z: 63, s: 'Eu', n: 'Europio', m: '151.96', c: 10, r: 8, t: 'lantanido', d: "Da el color rojo en los televisores a color." },
        { z: 64, s: 'Gd', n: 'Gadolinio', m: '157.25', c: 11, r: 8, t: 'lantanido', d: "Usado en resonancia magnética (MRI)." },
        { z: 65, s: 'Tb', n: 'Terbio', m: '158.93', c: 12, r: 8, t: 'lantanido', d: "Da el color verde en las pantallas." },
        { z: 66, s: 'Dy', n: 'Disprosio', m: '162.50', c: 13, r: 8, t: 'lantanido', d: "Usado en vehículos eléctricos." },
        { z: 67, s: 'Ho', n: 'Holmio', m: '164.93', c: 14, r: 8, t: 'lantanido', d: "Posee propiedades magnéticas inusuales." },
        { z: 68, s: 'Er', n: 'Erbio', m: '167.26', c: 15, r: 8, t: 'lantanido', d: "Usado en amplificadores de fibra óptica." },
        { z: 69, s: 'Tm', n: 'Tulio', m: '168.93', c: 16, r: 8, t: 'lantanido', d: "El más raro de los lantánidos estables." },
        { z: 70, s: 'Yb', n: 'Iterbio', m: '173.05', c: 17, r: 8, t: 'lantanido', d: "Usado en láseres de alta potencia." },
        { z: 71, s: 'Lu', n: 'Lutecio', m: '174.97', c: 18, r: 8, t: 'lantanido', d: "Usado en tomografía por emisión de positrones (PET)." },
        
        // Bloque Actínidos (Columna/Fila especial: 4, 9)
        { z: 89, s: 'Ac', n: 'Actinio', m: '(227)', c: 4, r: 9, t: 'actinido', d: "Radioactivo, usado en generadores termoeléctricos." },
        { z: 90, s: 'Th', n: 'Torio', m: '232.04', c: 5, r: 9, t: 'actinido', d: "Potencial combustible nuclear." },
        { z: 91, s: 'Pa', n: 'Protactinio', m: '231.04', c: 6, r: 9, t: 'actinido', d: "Metal radioactivo muy raro." },
        { z: 92, s: 'U', n: 'Uranio', m: '238.03', c: 7, r: 9, t: 'actinido', d: "El elemento natural más pesado, combustible nuclear." },
        { z: 93, s: 'Np', n: 'Neptunio', m: '(237)', c: 8, r: 9, t: 'actinido', d: "Elemento sintético radioactivo." },
        { z: 94, s: 'Pu', n: 'Plutonio', m: '(244)', c: 9, r: 9, t: 'actinido', d: "Usado en bombas atómicas y energía nuclear." },
        { z: 95, s: 'Am', n: 'Americio', m: '(243)', c: 10, r: 9, t: 'actinido', d: "Usado en detectores de humo." },
        { z: 96, s: 'Cm', n: 'Curio', m: '(247)', c: 11, r: 9, t: 'actinido', d: "Usado en la generación de energía espacial." },
        { z: 97, s: 'Bk', n: 'Berkelio', m: '(247)', c: 12, r: 9, t: 'actinido', d: "Elemento sintético." },
        { z: 98, s: 'Cf', n: 'Californio', m: '(251)', c: 13, r: 9, t: 'actinido', d: "Fuerte fuente de neutrones." },
        { z: 99, s: 'Es', n: 'Einstenio', m: '(252)', c: 14, r: 9, t: 'actinido', d: "Elemento sintético." },
        { z: 100, s: 'Fm', n: 'Fermio', m: '(257)', c: 15, r: 9, t: 'actinido', d: "Elemento sintético." },
        { z: 101, s: 'Md', n: 'Mendelevio', m: '(258)', c: 16, r: 9, t: 'actinido', d: "Elemento sintético, nombrado por Dmitri Mendeléyev." },
        { z: 102, s: 'No', n: 'Nobelio', m: '(259)', c: 17, r: 9, t: 'actinido', d: "Elemento sintético, nombrado por Alfred Nobel." },
        { z: 103, s: 'Lr', n: 'Laurencio', m: '(262)', c: 18, r: 9, t: 'actinido', d: "Elemento sintético." }
    ];

    // Función para renderizar la tabla
    elements.forEach(el => {
        const div = document.createElement('div');
        div.classList.add('element-cell', el.t);
        
        // Posicionamiento CSS Grid: Ajusta Fila/Columna según los datos
        div.style.gridColumn = el.c;
        div.style.gridRow = el.r;

        div.innerHTML = `
            <span class="atomic-number">${el.z}</span>
            <span class="symbol">${el.s}</span>
        `;

        // Evento Click
        div.addEventListener('click', () => {
            showDetails(el);
        });

        grid.appendChild(div);
    });

    // Función para mostrar detalles
    function showDetails(el) {
        infoPanel.style.display = 'flex';
        infoPanel.classList.remove('fade-in'); // Reiniciar animación
        void infoPanel.offsetWidth; 
        infoPanel.classList.add('fade-in');
        
        document.getElementById('elName').innerText = el.n;
        document.getElementById('elSymbol').innerText = el.s;
        document.getElementById('elNumber').innerText = el.z;
        document.getElementById('elMass').innerText = el.m;
        document.getElementById('elType').innerText = el.t.replace(/-/g, ' ').toUpperCase();
        document.getElementById('elDesc').innerText = el.d;
    }
});