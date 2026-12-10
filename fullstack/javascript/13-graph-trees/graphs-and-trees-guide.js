/**
 * GUÍA DE GRÁFOS Y ÁRBOLES - freeCodeCamp Certification
 * Enfoque: Aprendizaje Activo, Estructuras de Datos y Casos de Uso Frontend.
 *
 * INSTRUCCIONES DE ESTUDIO:
 * 1. Comprende la estructura de datos antes de la implementación.
 * 2. Practica la escritura de código manualmente (en papel o editor).
 * 3. Analiza la complejidad espacial y temporal.
 */

// ==========================================================================
// 1. INTRODUCCIÓN A ARBOLES Y GRAFOS
// ==========================================================================

const Theory = {
  DiferenciasClave: `
    - Árbol: Estructura jerárquica con un nodo raíz. No tiene ciclos. Cada nodo tiene un solo padre (excepto la raíz).
    - Grafo: Colección de nodos (vértices) y aristas (conexiones). Puede tener ciclos y múltiples caminos entre nodos.
  `,
  TerminologíaÁrbol: {
    Raíz: "Nodo superior sin padre.",
    Hoja: "Nodo sin hijos.",
    "Padre/Hijo": "Relación de conexión directa.",
    Profundidad: "Distancia desde la raíz.",
    Altura: "Longitud del camino más largo a una hoja.",
  },
  TerminologíaGrafo: {
    Vértice: "Nodo o entidad.",
    Arista: "Conexión entre vértices.",
    "Dirigido/NoDirigido": "Si la conexión tiene dirección (A->B) o es bidireccional (A<->B).",
    Peso: "Valor asociado a la arista.",
  },
}

// ==========================================================================
// 2. ESTRUCTURAS DE DATOS: ÁRBOL BINARIO DE BÚSQUEDA (BST)
// ==========================================================================

const BinarySearchTree = {
  concepto: `
    Árbol binario donde para cada nodo:
    - Todos los hijos izquierdos son menores.
    - Todos los hijos derechos son mayores.
  `,
  complejidad: {
    tiempoBusqueda: "O(log n) promedio, O(n) en el peor caso (árbol desbalanceado).",
    tiempoInsercion: "O(log n) promedio.",
    espacio: "O(n)",
  },
  casoUsoFrontend: `
    - Búsqueda rápida en bases de datos locales (índices).
    - Implementación de mapas y conjuntos (Set/Map) en JavaScript.
    - Compiladores y análisis de sintaxis (AST - Abstract Syntax Tree).
  `,
  solucion: function () {
    class Node {
      constructor(value) {
        this.value = value
        this.left = null
        this.right = null
      }
    }

    class BST {
      constructor() {
        this.root = null
      }

      insert(value) {
        const newNode = new Node(value)
        if (!this.root) {
          this.root = newNode
          return this
        }
        let current = this.root
        while (true) {
          if (value === current.value) return undefined // Duplicado
          if (value < current.value) {
            if (!current.left) {
              current.left = newNode
              return this
            }
            current = current.left
          } else {
            if (!current.right) {
              current.right = newNode
              return this
            }
            current = current.right
          }
        }
      }

      contains(value) {
        if (!this.root) return false
        let current = this.root
        let found = false
        while (current && !found) {
          if (value < current.value) {
            current = current.left
          } else if (value > current.value) {
            current = current.right
          } else {
            return true
          }
        }
        return false
      }
    }
    return BST
  },
}

// ==========================================================================
// 3. RECORRIDOS DE ÁRBOLES (Traversals)
// ==========================================================================

const TreeTraversals = {
  concepto: `
    Métodos para visitar todos los nodos de un árbol.
  `,
  tipos: {
    PreOrder: `Raíz -> Izquierda -> Derecha. Útil para copiar serializar árboles.`,
    InOrder: `Izquierda -> Raíz -> Derecha. En BST, esto devuelve los valores ordenados.`,
    PostOrder: `Izquierda -> Derecha -> Raíz. Útil para eliminar árboles o calcular tamaño.`,
    LevelOrder: `Nivel por nivel (BFS). Útil para encontrar el camino más corto o nivelar UI.`,
  },
  solucion: function (node) {
    // Recorrido In-Orden (Ejemplo)
    const result = []
    function traverse(currentNode) {
      if (currentNode.left) traverse(currentNode.left)
      result.push(currentNode.value)
      if (currentNode.right) traverse(currentNode.right)
    }
    traverse(node)
    return result
  },
}

// ==========================================================================
// 4. ALGORITMOS DE GRAFOS: BÚSQUEDA EN PROFUNDIDAD (DFS)
// ==========================================================================

const DFS = {
  concepto: `
    Explora tan lejos como sea posible a lo largo de cada rama antes de retroceder.
    Usa Pila (Stack) o Recursión.
  `,
  complejidad: {
    tiempo: "O(V + E)",
    espacio: "O(V)", // para la pila de recursión.
  },
  casoUsoFrontend: `
    - Resolver laberintos o juegos.
    - Exploración de rutas de navegación en SPA (Single Page Applications).
    - Detección de ciclos en dependencias de paquetes.
  `,
  solucion: function (graph, startNode, visited = new Set()) {
    console.log(startNode) // Visitar nodo
    visited.add(startNode)

    for (let neighbor of graph[startNode]) {
      if (!visited.has(neighbor)) {
        DFS.solucion(graph, neighbor, visited)
      }
    }
  },
}

// ==========================================================================
// 5. ALGORITMOS DE GRAFOS: BÚSQUEDA EN AMPLITUD (BFS)
// ==========================================================================

const BFS = {
  concepto: `
    Explora todos los vecinos de un nodo antes de pasar a los vecinos de esos vecinos.
    Usa Cola (Queue).
    Encuentra el camino más corto en grafos no ponderados.
  `,
  complejidad: {
    tiempo: "O(V + E)",
    espacio: "O(V)", // para la cola.
  },
  casoUsoFrontend: `
    - Encontrar la ruta más corta en mapas (Google Maps).
    - Red social: Mostrar amigos de amigos (grado 2 de separación).
    - Indexación de motores de búsqueda (crawling).
  `,
  solucion: function (graph, startNode) {
    const queue = [startNode]
    const visited = new Set([startNode])

    while (queue.length > 0) {
      const currentNode = queue.shift()
      console.log(currentNode) // Visitar nodo

      for (let neighbor of graph[currentNode]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor)
          queue.push(neighbor)
        }
      }
    }
  },
}

// ==========================================================================
// 6. ALGORITMO DE DIJKSTRA (Camino Más Corto Ponderado)
// ==========================================================================

const Dijkstra = {
  concepto: `
    Encuentra el camino más corto entre dos nodos en un grafo ponderado (con pesos positivos).
    Usa una Cola de Prioridad (Priority Queue).
  `,
  complejidad: {
    tiempo: "O((V + E) log V)",
    espacio: "O(V)",
  },
  casoUsoFrontend: `
    - Navegación GPS y rutas de transporte.
    - Router de redes (enrutamiento de paquetes en internet).
    - Optimización de recursos en sistemas distribuidos.
  `,
  solucion: function (graph, start, end) {
    // Simplificación para fines educativos
    // En producción usarías una cola de prioridad real
    const distances = { [start]: 0 }
    const visited = new Set()
    let current = start

    while (current && current !== end) {
      visited.add(current)
      const neighbors = graph[current]

      for (let neighbor in neighbors) {
        const weight = neighbors[neighbor]
        const newDistance = distances[current] + weight

        if (!distances[neighbor] || newDistance < distances[neighbor]) {
          distances[neighbor] = newDistance
        }
      }

      // Seleccionar el nodo no visitado con la distancia más corta
      let minDist = Infinity
      for (let node in distances) {
        if (!visited.has(node) && distances[node] < minDist) {
          minDist = distances[node]
          current = node
        }
      }
    }
    return distances[end] || Infinity
  },
}

// ==========================================================================
// MÓDULO DE AUTO-EVALUACIÓN (Active Recall)
// ==========================================================================

const Quiz = {
  preguntas: [
    {
      pregunta: "¿Cuál es la diferencia principal entre un Árbol y un Grafo?",
      respuesta: "Los árboles no tienen ciclos y tienen una jerarquía raíz-hijo, los grafos no.",
    },
    {
      pregunta: "¿Qué estructura de datos usa BFS?",
      respuesta: "Cola (Queue)",
    },
    {
      pregunta: "¿Qué estructura de datos usa DFS?",
      respuesta: "Pila (Stack) o Recursión",
    },
    {
      pregunta: "¿Cuál es la complejidad de búsqueda en un BST balanceado?",
      respuesta: "O(log n)",
    },
    {
      pregunta: "¿Para qué sirve el recorrido In-Order en un BST?",
      respuesta: "Obtener los valores ordenados.",
    },
  ],

  iniciar: function () {
    console.log("--- INICIANDO AUTO-EVALUACIÓN GRÁFICOS Y ÁRBOLES ---")
    let puntaje = 0

    this.preguntas.forEach((item, index) => {
      console.log(`\nPregunta ${index + 1}: ${item.pregunta}`)
      const respuestaUsuario = prompt("(Escribe tu respuesta mentalmente o aquí):")

      if (respuestaUsuario && respuestaUsuario.toLowerCase().includes(item.respuesta.toLowerCase().slice(0, 10))) {
        console.log("✅ Correcto.")
        puntaje++
      } else {
        console.log(`❌ Incorrecto. La respuesta era: ${item.respuesta}`)
      }
    })

    console.log(`\n--- RESULTADO FINAL: ${puntaje}/${this.preguntas.length} ---`)
  },
}
