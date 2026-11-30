// Arreglo Bidimensional (Matriz 2D): [ID, Nombre, Categoría, Precio, Stock]
const CATALOGO_MATRIZ = [
    // Página 05: Alfombras y Tapetes (12 productos sincronizados)
    ["A01", "Alfombra Azul Marino", "Alfombras y Tapetes", 220.00, 8],
    ["A02", "Alfombra Crema Nórdica", "Alfombras y Tapetes", 190.00, 10],
    ["A03", "Alfombra Verde Botánico", "Alfombras y Tapetes", 210.00, 6],
    ["A04", "Alfombra Coral Cálido", "Alfombras y Tapetes", 205.00, 7],
    ["A05", "Alfombra Roja Terracota", "Alfombras y Tapetes", 230.00, 5],
    ["A06", "Alfombra Vino Elegante", "Alfombras y Tapetes", 250.00, 4],
    ["A07", "Tapete Marrón Rústico", "Alfombras y Tapetes", 85.00, 15],
    ["A08", "Tapete Geométrico Negro", "Alfombras y Tapetes", 90.00, 12],
    ["A09", "Tapete Textura Piel", "Alfombras y Tapetes", 110.00, 10],
    ["A10", "Tapete Rosa Pastel", "Alfombras y Tapetes", 75.00, 14],
    ["A11", "Tapete Turquesa Moderno", "Alfombras y Tapetes", 95.00, 11],
    ["A12", "Tapete Verde Oliva", "Alfombras y Tapetes", 80.00, 13],

    // Página 06: Almohadas y Cojines (12 productos sincronizados)
    ["C01", "Cojín Antracita", "Almohadas y Cojines", 45.00, 20],
    ["C02", "Cojín Azul Real", "Almohadas y Cojines", 48.00, 18],
    ["C03", "Cojín Marrón Tierra", "Almohadas y Cojines", 50.00, 15],
    ["C04", "Cojín Verde Salvia", "Almohadas y Cojines", 45.00, 15],
    ["C05", "Cojín Celeste Pastel", "Almohadas y Cojines", 42.00, 14],
    ["C06", "Cojín Morado Vital", "Almohadas y Cojines", 48.00, 12],
    ["C07", "Cojín Mostaza Cálido", "Almohadas y Cojines", 50.00, 14],
    ["C08", "Cojín Rosa Romántico", "Almohadas y Cojines", 45.00, 16],
    ["C09", "Cojín Terracota Otoño", "Almohadas y Cojines", 49.00, 13],
    ["C10", "Almohada Blanca Confort", "Almohadas y Cojines", 65.00, 10],
    ["C11", "Almohada Cervical", "Almohadas y Cojines", 60.00, 10],
    ["C12", "Cojín Amarillo Sol", "Almohadas y Cojines", 46.00, 15],

    // Página 07: Cocina, Comedor y Bar
    // Página 07: Cocina, Comedor y Bar (12 productos sincronizados)
    ["M01", "Barra Auxiliar Antracita", "Cocina, Comedor y Bar", 420.00, 5],
    ["M02", "Mueble de Bar Minimalista", "Cocina, Comedor y Bar", 450.00, 4],
    ["M03", "Barra Estilo Contemporáneo", "Cocina, Comedor y Bar", 440.00, 4],
    ["M04", "Barra Auxiliar Versátil", "Cocina, Comedor y Bar", 390.00, 6],
    ["M05", "Organizador de Cocina Negro", "Cocina, Comedor y Bar", 180.00, 10],
    ["M06", "Repostero Modular Blanco", "Cocina, Comedor y Bar", 320.00, 7],
    ["M07", "Módulo Auxiliar Beige", "Cocina, Comedor y Bar", 290.00, 8],
    ["M08", "Estante de Cocina Azul", "Cocina, Comedor y Bar", 250.00, 9],
    ["M09", "Comedor Moderno Negro", "Cocina, Comedor y Bar", 980.00, 3],
    ["M10", "Comedor Clásico Blanco", "Cocina, Comedor y Bar", 950.00, 3],
    ["M11", "Comedor Estilo Rústico", "Cocina, Comedor y Bar", 920.00, 3],
    ["M12", "Comedor Diseño Botánico", "Cocina, Comedor y Bar", 960.00, 3],
    // Página 08: Cortinas
    // Página 08: Cortinas (12 productos sincronizados)
    ["T01", "Cortina Verde Botánico", "Cortinas", 110.00, 12],
    ["T02", "Cortina Blackout Total", "Cortinas", 145.00, 9],
    ["T03", "Cortina Azul Oceánico", "Cortinas", 125.00, 10],
    ["T04", "Cortina Estilo Rústico", "Cortinas", 135.00, 8],
    ["T05", "Cortina Clásica Estampada", "Cortinas", 115.00, 11],
    ["T06", "Visillo Tono Perla", "Cortinas", 85.00, 16],
    ["T07", "Cortina Rosa Pastel", "Cortinas", 95.00, 14],
    ["T08", "Cortina Blanca Clásica", "Cortinas", 90.00, 15],
    ["T09", "Cortina Doble Panel", "Cortinas", 160.00, 6],
    ["T10", "Cortina Gris Contemporánea", "Cortinas", 130.00, 10],
    ["T11", "Cortina Beige Minimalista", "Cortinas", 105.00, 12],
    ["T12", "Visillo con Ojales Metálicos", "Cortinas", 95.00, 13],
    // Página 09: Cuadros y Espejos
    ["E01", "Cuadro Arte Animal", "Cuadros y Espejos", 95.00, 11],
    ["E02", "Cuadro Cascada Natural", "Cuadros y Espejos", 115.00, 8],
    ["E03", "Espejo Marco Rústico", "Cuadros y Espejos", 160.00, 6],
    ["E04", "Espejo Geométrico Azul", "Cuadros y Espejos", 185.00, 5],

    // Página 10: Jardín y Terrazas
    ["J01", "Macetero Cerámica Nórdico", "Jardín y Terrazas", 55.00, 20],
    ["J02", "Set Muebles Terraza Ratán", "Jardín y Terrazas", 890.00, 4],
    ["J03", "Guirnalda Luces Solares", "Jardín y Terrazas", 75.00, 15]
];