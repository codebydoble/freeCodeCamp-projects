/**
 * GUÍA DE ALGORITMOS - freeCodeCamp Certification
 * Enfoque: Aprendizaje Activo, Casos de Uso Frontend y Complejidad.
 *
 * INSTRUCCIONES DE ESTUDIO:
 * 1. Lee la teoría de cada algoritmo.
 * 2. Intenta escribir el código de memoria antes de mirar el bloque "Solución".
 * 3. Analiza el "Por qué en Frontend" para entender la utilidad práctica.
 */

// ==========================================================================
// 1. INTRODUCCIÓN A BÚSQUEDA Y ORDENAMIENTO
// ==========================================================================

const Theory = {
  BigO: {
    "O(1)": "Acceso constante. El tiempo no depende del tamaño de los datos.",
    "O(log n)": "Búsqueda binaria. Reduce el problema a la mitad en cada paso.",
    "O(n)": "Linear. Recorres todos los datos una vez (ej: búsqueda simple).",
    "O(n log n)": "Eficiente. Merge Sort, Quick Sort. Estándar para grandes datasets.",
    "O(n²)": "Ineficiente. Bubble, Selection, Insertion. Malos para grandes datasets.",
  },
  ConceptosClave: `
    - Estabilidad: Un algoritmo es estable si mantiene el orden relativo de elementos iguales.
    - In-place: Algoritmo que no usa memoria extra significativa (O(1) space).
    - Frontend: La UI es interactiva. Algoritmos lentos bloquean el hilo principal.
  `,
}

// ==========================================================================
// 2. ALGORITMO DE BÚSQUEDA BINARIA (Binary Search)
// ==========================================================================

const BinarySearch = {
  concepto: `
    Busca un elemento en un array ORDENADO dividiendo repetidamente el intervalo de búsqueda a la mitad.
    Solo funciona si los datos están ordenados.
  `,
  complejidad: {
    tiempo: "O(log n)",
    espacio: "O(1)",
  },
  casoUsoFrontend: `
    - Autocompletado de búsqueda en grandes listas (ej: lista de contactos de 10k usuarios).
    - Búsqueda en bases de datos locales indexadas (IndexedDB) para claves específicas.
    - Navegación en árboles de componentes o menús jerárquicos.
  `,
  ejemplo: `
    Array: [1, 3, 5, 7, 9, 11]
    Objetivo: 7
    
    1. Centro: 5. 7 > 5 -> Buscar a la derecha [7, 9, 11]
    2. Centro: 9. 7 < 9 -> Buscar a la izquierda [7]
    3. Centro: 7. ¡Encontrado!
  `,
  solucion: function (arr, target) {
    let left = 0
    let right = arr.length - 1

    while (left <= right) {
      // Math.floor asegura un índice entero
      const mid = Math.floor((left + right) / 2)
      const guess = arr[mid]

      if (guess === target) {
        return mid // Índice encontrado
      }
      if (guess > target) {
        right = mid - 1 // El target es menor, buscamos en la izquierda
      } else {
        left = mid + 1 // El target es mayor, buscamos en la derecha
      }
    }
    return -1 // No encontrado
  },
}

// ==========================================================================
// 3. ALGORITMO DE ORDENAMIENTO POR FUSIÓN (Merge Sort)
// ==========================================================================

const MergeSort = {
  concepto: `
    Algoritmo Divide y Vencerás.
    1. Divide el array en mitades hasta tener elementos individuales.
    2. Fusiona (merge) las sublistas ordenándolas.
  `,
  complejidad: {
    tiempo: "O(n log n) en todos los casos (mejor, promedio, peor).",
    espacio: "O(n) - No es in-place, necesita memoria extra.",
  },
  casoUsoFrontend: `
    - Ordenar grandes listas de datos en tablas (DataGrids) de manera estable.
    - Cuando el orden de elementos iguales debe preservarse (estabilidad).
    - Streams de datos que llegan ordenados y necesitan fusionarse.
  `,
  solucion: function (arr) {
    if (arr.length <= 1) return arr

    const mid = Math.floor(arr.length / 2)
    const left = MergeSort.solucion(arr.slice(0, mid))
    const right = MergeSort.solucion(arr.slice(mid))

    return MergeSort.merge(left, right)
  },

  merge: function (left, right) {
    let result = []
    let leftIndex = 0
    let rightIndex = 0

    while (leftIndex < left.length && rightIndex < right.length) {
      if (left[leftIndex] < right[rightIndex]) {
        result.push(left[leftIndex])
        leftIndex++
      } else {
        result.push(right[rightIndex])
        rightIndex++
      }
    }
    return result.concat(left.slice(leftIndex)).concat(right.slice(rightIndex))
  },
}

// ==========================================================================
// 4. ALGORITMO DE ORDENAMIENTO DE BURBUJA (Bubble Sort)
// ==========================================================================

const BubbleSort = {
  concepto: `
    Repite repetidamente el intercambio de elementos adyacentes si están en el orden incorrecto.
    Los elementos más grandes "burbujean" hacia el final del array.
  `,
  complejidad: {
    tiempo: "O(n²) - Muy lento para grandes datasets.",
    espacio: "O(1)",
  },
  casoUsoFrontend: `
    - ¡Casi nunca en producción!
    - Útil para arrays muy pequeños (n < 10) donde la sobrecarga de otros algoritmos no vale la pena.
    - Educativo para entender la lógica básica de intercambio.
  `,
  solucion: function (arr) {
    let n = arr.length
    let swapped

    do {
      swapped = false
      for (let i = 0; i < n - 1; i++) {
        if (arr[i] > arr[i + 1]) {
          // Intercambio
          let temp = arr[i]
          arr[i] = arr[i + 1]
          arr[i + 1] = temp
          swapped = true
        }
      }
      n-- // El último elemento ya está en su lugar
    } while (swapped)

    return arr
  },
}

// ==========================================================================
// 5. ALGORITMO DE ORDENAMIENTO POR SELECCIÓN (Selection Sort)
// ==========================================================================

const SelectionSort = {
  concepto: `
    Divide el array en dos partes: ordenada (izquierda) y sin ordenar (derecha).
    Encuentra el elemento mínimo de la parte sin ordenar y lo intercambia con el primer elemento de esa parte.
  `,
  complejidad: {
    tiempo: "O(n²) - Siempre, no depende de si el array ya está ordenado.",
    espacio: "O(1)",
  },
  casoUsoFrontend: `
    - Arrays pequeños donde la simplicidad es clave.
    - Cuando el costo de escritura en memoria es alto (pocos intercambios, máxima O(n)).
  `,
  solucion: function (arr) {
    for (let i = 0; i < arr.length; i++) {
      let minIndex = i

      for (let j = i + 1; j < arr.length; j++) {
        if (arr[j] < arr[minIndex]) {
          minIndex = j
        }
      }

      if (minIndex !== i) {
        let temp = arr[i]
        arr[i] = arr[minIndex]
        arr[minIndex] = temp
      }
    }
    return arr
  },
}

// ==========================================================================
// 6. ALGORITMO DE ORDENAMIENTO POR INSERCIÓN (Insertion Sort)
// ==========================================================================

const InsertionSort = {
  concepto: `
    Construye el array ordenado uno a la vez. Toma un elemento y lo inserta en su posición correcta
    dentro de la parte ya ordenada (desplazando elementos si es necesario).
    Similar a cómo ordenas cartas en la mano.
  `,
  complejidad: {
    tiempo: "O(n²) peor/caso promedio. Pero O(n) si el array ya está ordenado.",
    espacio: "O(1)",
  },
  casoUsoFrontend: `
    - Listas casi ordenadas (ej: actualizar una lista pequeña en tiempo real).
    - Insertar nuevos elementos en una lista ordenada existente.
    - Librerías de JavaScript como V8 (Chrome) lo usan internamente para pequeños arrays en Array.prototype.sort().
  `,
  solucion: function (arr) {
    for (let i = 1; i < arr.length; i++) {
      let currentVal = arr[i]
      let j = i - 1

      // Desplazar elementos mayores que currentVal
      while (j >= 0 && arr[j] > currentVal) {
        arr[j + 1] = arr[j]
        j--
      }

      // Insertar en la posición correcta
      arr[j + 1] = currentVal
    }
    return arr
  },
}

// ==========================================================================
// MÓDULO DE AUTO-EVALUACIÓN (Active Recall)
// ==========================================================================

const Quiz = {
  preguntas: [
    {
      pregunta: "¿Cuál es la complejidad temporal de la Búsqueda Binaria?",
      respuesta: "O(log n)",
    },
    {
      pregunta: "¿Qué algoritmo de ordenamiento es estable y tiene O(n log n)?",
      respuesta: "Merge Sort",
    },
    {
      pregunta: "¿Cuándo es eficiente Insertion Sort?",
      respuesta: "Cuando los datos están casi ordenados o son pocos.",
    },
    {
      pregunta: "¿Por qué Bubble Sort se usa poco en producción?",
      respuesta: "Por su ineficiencia O(n²) en el peor y promedio de los casos.",
    },
    {
      pregunta: "¿La Búsqueda Binaria requiere un array ordenado?",
      respuesta: "Sí, es un requisito indispensable.",
    },
  ],

  iniciar: function () {
    console.log("--- INICIANDO AUTO-EVALUACIÓN ---")
    let puntaje = 0

    this.preguntas.forEach((item, index) => {
      console.log(`\nPregunta ${index + 1}: ${item.pregunta}`)
      // En un entorno real, aquí usaríamos prompt() o una interfaz HTML
      // Para esta guía, asumimos que el usuario piensa la respuesta
      const respuestaUsuario = prompt("(Escribe tu respuesta mentalmente o aquí):")

      if (respuestaUsuario && respuestaUsuario.toLowerCase().includes(item.respuesta.toLowerCase().slice(0, 5))) {
        console.log("✅ Correcto.")
        puntaje++
      } else {
        console.log(`❌ Incorrecto. La respuesta era: ${item.respuesta}`)
      }
    })

    console.log(`\n--- RESULTADO FINAL: ${puntaje}/${this.preguntas.length} ---`)
  },
}
