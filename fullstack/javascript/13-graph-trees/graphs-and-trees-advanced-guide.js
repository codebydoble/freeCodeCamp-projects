/**
 * GUÍA AVANZADA: GRÁFICOS, ÁRBOLES Y BACKTRACKING
 * freeCodeCamp - Algorithms Certification
 * 
 * NUEVOS ÍNDICES INCLUIDOS:
 * 1. Breadth-First Search (BFS) - Mejorado
 * 2. Depth-First Search (DFS) - Mejorado
 * 3. Shortest Path Algorithm (Dijkstra)
 * 4. N-Queens Algorithm (Backtracking)
 */

// ==========================================================================
// 1. BREADTH-FIRST SEARCH (BFS) - Búsqueda en Amplitud
// ==========================================================================

const BFS = {
  concepto: `
    Explora el grafo capa por capa.
    - Usa una Estructura de Datos: COLA (Queue - FIFO).
    - Ideal para encontrar el CAMINO MÁS CORTO en grafos NO ponderados.
  `,
  complejidad: {
    tiempo: "O(V + E)", // V=Vértices, E=Aristas
    espacio: "O(V)"
  },
  casoUsoFrontend: `
    - Rutas más cortas en mapas sin tráfico (peso uniforme).
    - Redes Sociales: "Amigos de amigos" (grado 2).
    - Indexación de páginas web (crawlers).
    - Búsqueda en profundidad limitada en UIs complejas.
  `,
  solucion: function(graph, start) {
    const queue = [start];
    const visited = new Set([start]);
    const result = [];

    while (queue.length > 0) {
      // Sacar el primero (FIFO)
      const vertex = queue.shift();
      result.push(vertex);

      // Agregar vecinos no visitados
      for (let neighbor of graph[vertex]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return result;
  }
};

// ==========================================================================
// 2. DEPTH-FIRST SEARCH (DFS) - Búsqueda en Profundidad
// ==========================================================================

const DFS = {
  concepto: `
    Explora tan profundo como sea posible a lo largo de cada rama antes de retroceder.
    - Implementación 1: Recursiva (usa la Pila de llamadas del sistema).
    - Implementación 2: Iterativa (usa una Pila explícita LIFO).
    - No asegura el camino más corto.
  `,
  complejidad: {
    tiempo: "O(V + E)",
    espacio: "O(V)" para la recursión/pila.
  },
  casoUsoFrontend: `
    - Resolver laberintos.
    - Topological Sort (ordenar tareas con dependencias).
    - Detección de ciclos en grafos.
    - Exploración de estructuras de archivos o menúes jerárquicos.
  `,
  solucionRecursiva: function(graph, vertex, visited = new Set()) {
    visited.add(vertex);
    console.log(vertex); // Visitar

    for (let neighbor of graph[vertex]) {
      if (!visited.has(neighbor)) {
        DFS.solucionRecursiva(graph, neighbor, visited);
      }
    }
  },

  solucionIterativa: function(graph, start) {
    const stack = [start];
    const visited = new Set();
    const result = [];

    while (stack.length > 0) {
      const vertex = stack.pop(); // Sacar el último (LIFO)
      
      if (!visited.has(vertex)) {
        visited.add(vertex);
        result.push(vertex);

        // Agregar vecinos en orden inverso para mantener el orden de exploración
        for (let neighbor of graph[vertex]) {
          if (!visited.has(neighbor)) {
            stack.push(neighbor);
          }
        }
      }
    }
    return result;
  }
};

// ==========================================================================
// 3. SHORTEST PATH ALGORITHM - Dijkstra
// ==========================================================================

const Dijkstra = {
  concepto: `
    Encuentra el camino de menor costo entre dos nodos en un grafo PONDERADO.
    - Usa una Cola de Prioridad (Priority Queue) para siempre visitar el nodo más cercano no procesado.
    - NO funciona con pesos negativos.
  `,
  complejidad: {
    tiempo: "O((V + E) log V)",
    espacio: "O(V)"
  },
  casoUsoFrontend: `
    - Navegación GPS (Google Maps, Waze).
    - Enrutamiento de paquetes en redes (TCP/IP).
    - Optimización de rutas de entrega.
    - Análisis de redes sociales para distancia social mínima.
  `,
  solucion: function(graph, start, end) {
    // graph: { A: { B: 1, C: 4 }, B: { C: 2, D: 5 }, ... }
    
    const distances = {};
    const previous = {};
    const nodes = new Set();

    // Inicializar distancias a infinito
    for (let vertex in graph) {
      if (vertex === start) {
        distances[vertex] = 0;
        queue.push([vertex, 0]);
      } else {
        distances[vertex] = Infinity;
        queue.push([vertex, Infinity]);
      }
      nodes.add(vertex);
    }

    const queue = [[start, 0]];

    while (queue.length) {
      // Sacar nodo con menor distancia (simulación de Priority Queue)
      queue.sort((a, b) => a[1] - b[1]);
      const [smallestVertex, smallestDist] = queue.shift();
      
      if (smallestVertex === end) return distances[end];

      nodes.delete(smallestVertex);
      
      for (let neighbor in graph[smallestVertex]) {
        const nextNode = neighbor;
        const candidateDist = smallestDist + graph[smallestVertex][neighbor];

        if (candidateDist < distances[nextNode]) {
          distances[nextNode] = candidateDist;
          previous[nextNode] = smallestVertex;
          queue.push([nextNode, candidateDist]);
        }
      }
    }
    return distances[end];
  }
};

// ==========================================================================
// 4. N-QUEENS ALGORITHM (Backtracking)
// ==========================================================================

const NQueens = {
  concepto: `
    Es un problema de Backtracking (Retroceso).
    - Se coloca una reina por fila.
    - Si una posición es inválida (atacada), se retrocede al paso anterior y se prueba otra opción.
    - Se explora un Árbol de decisiones hasta encontrar la solución o agotar las ramas.
  `,
  complejidad: {
    tiempo: "O(N!)", // Factorial, muy lento para N grande.
    espacio: "O(N)"
  },
  casoUsoFrontend: `
    - NO se usa en producción web diaria.
    - Es un ejercicio clásico de entrevistas técnicas para evaluar:
      1. Pensamiento recursivo.
      2. Manejo de estado complejo.
      3. Capacidad de "volver atrás" (rollback) cuando algo falla.
  `,
  solucion: function(n) {
    const results = [];
    
    // Función auxiliar para verificar si es seguro colocar una reina
    const isSafe = (board, row, col) => {
      // Verificar columna
      for (let i = 0; i < row; i++) {
        if (board[i] === col) return false;
      }
      // Verificar diagonal principal
      for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
        if (board[i] === j) return false;
      }
      // Verificar diagonal secundaria
      for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
        if (board[i] === j) return false;
      }
      return true;
    };

    const solveNQueens = (board, row) => {
      // Caso base: Si colocamos todas las reinas, tenemos una solución
      if (row === n) {
        // Convertir el array de columnas a formato visual (opcional)
        results.push([...board]);
        return;
      }

      for (let col = 0; col < n; col++) {
        if (isSafe(board, row, col)) {
          board[row] = col; // Colocar reina
          solveNQueens(board, row + 1); // Pasar a la siguiente fila
          // Backtracking: Se sobreescrive en la siguiente iteración del loop
        }
      }
    };

    solveNQueens(new Array(n).fill(-1), 0);
    return results;
  }
};

// ==========================================================================
// MÓDULO DE AUTO-EVALUACIÓN (Active Recall)
// ==========================================================================

const Quiz = {
  preguntas: [
    {
      pregunta: "¿Qué estructura de datos utiliza BFS?",
      respuesta: "Cola (Queue)"
    },
    {
      pregunta: "¿Qué estructura de datos utiliza DFS iterativo?",
      respuesta: "Pila (Stack)"
    },
    {
      pregunta: "¿Algoritmo BFS o DFS encuentra el camino más corto en un grafo no ponderado?",
      respuesta: "BFS"
    },
    {
      pregunta: "¿Cuál es la limitación principal de Dijkstra?",
      respuesta: "Pesos negativos"
    },
    {
      pregunta: "¿Qué técnica usa el algoritmo N-Queens?",
      respuesta: "Backtracking"
    }
  ],
  
  iniciar: function() {
    console.log("--- INICIANDO AUTO-EVALUACIÓN AVANZADA ---");
    let puntaje = 0;

    this.preguntas.forEach((item, index) => {
      console.log(`\nPregunta ${index + 1}: ${item.pregunta}`);
      const respuestaUsuario = prompt("(Escribe tu respuesta mentalmente o aquí):");
      
      if (respuestaUsuario && respuestaUsuario.toLowerCase().includes(item.respuesta.toLowerCase().slice(0, 5))) {
        console.log("✅ Correcto.");
        puntaje++;
      } else {
        console.log(`❌ Incorrecto. La respuesta era: ${item.respuesta}`);
      }
    });

    console.log(`\n--- RESULTADO FINAL: ${puntaje}/${this.preguntas.length} ---`);
  }
};

// Para usar:
// 1. Pegar en consola.
// 2. Ejecutar BFS.solucion(graph, 'A')
// 3. Ejecutar Dijkstra.solucion(graph, 'A', 'Z')
// 4. Ejecutar NQueens.solucion(4) para ver 2 soluciones para tablero 4x4
// 5. Ejecutar Quiz.iniciar()