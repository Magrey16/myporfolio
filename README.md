# El escritorio de Osca · Portafolio UX/UI (`myporfolio`)

Portafolio personal de diseño UX/UI e ilustración desarrollado con **HTML5 semántico**, **CSS3 modular (metodología BEM y Custom Properties)** y **JavaScript vanilla no intrusivo**.

## Enlaces del proyecto

* **Diseño en Figma:** [Ver prototipo en Figma](https://www.figma.com/design/C6e2QHKmGlzFIQc9iF00kH/Myporfolio?node-id=0-1&t=1ypDAo0nV6HsxGbf-0)
* **Repositorio en GitHub:** [github.com/Magrey16/myporfolio](https://github.com/Magrey16/myporfolio)

---

## Arquitectura del proyecto

```mermaid
flowchart LR
    Diseno[Diseño Figma] --> HTML[Páginas HTML5 semánticas · raíz]
    HTML --> GlobalCSS[CSS Global · css/global.css]
    HTML --> PageCSS[CSS Específico · css/index.css]
    HTML --> Assets[Recursos · assets/fonts y images]
    HTML --> JS[Interactividad no intrusiva · js/main.js]
```

GitHub renderiza este bloque `mermaid` automáticamente como un diagrama de flujo.

## Estructura

myporfolio/
├── assets/
│   ├── fonts/
│   │   ├── Questrial/
│   │   └── source_code_pro/
│   └── images/
├── css/
│   ├── global.css        # Variables (:root), reset, cabecera responsive, footer y animaciones globales
│   └── index.css         # Estilos específicos de vistas, carrusel, lightbox y tarjetas
├── js/
│   └── main.js           # Lógica interactiva modular y delegación de eventos
├── contacto.html
├── index.html
├── proyecto.html
├── sobremi.html
├── tecnologia.html
├── LICENSE
└── README.md

## Interacciones con JavaScript (`js/main.js`)

La interactividad del portafolio está desarrollada en **JavaScript vanilla no intrusivo** (sin atributos `onclick` en el HTML), vinculado con `defer` y organizado en funciones independientes dentro de `DOMContentLoaded`.

| Interacción | Función | Página(s) | Descripción breve |
| :--- | :--- | :--- | :--- |
| **Menú hamburguesa** | `initMobileMenu()` | Todas | Despliega y oculta la navegación en pantallas `< 600px` alternando la clase `.is-open` y actualiza `aria-expanded`. |
| **Lightbox de imágenes** | `initLightbox()` | `proyecto.html` | Amplía las imágenes del proyecto en un modal al hacer clic y permite cerrarlo con `×`, clic fuera o tecla `Esc`. |
| **Carrusel de proyecto** | `initProjectCarousel()` | `proyecto.html` | Desliza horizontalmente las vistas de *TraumApp* mediante `scrollTo` y sincroniza los puntos indicadores (`.carrusel__dot`). |
| **Máquina de escribir** | `initTypewriter()` | `index.html` | Escribe el título principal letra por letra usando `setTimeout` recursivo junto a un cursor parpadeante en CSS. |
| **Flotación de fondo** | `initFloatingFlowers()` | `index.html` | Asigna valores dinámicos (`--duracion` y `--retraso`) a cada flor SVG para desfasar su animación flotante. |
| **Chispas al clic** | `initClickSparkles()` | Todas | Crea partículas (`span`) alrededor del cursor al clicar en zonas libres y las elimina al terminar (`animationend`). |

### Flujo de eventos

```mermaid
flowchart TD
    A([DOMContentLoaded]) --> B[initMobileMenu: toggle menú móvil]
    A --> C[initLightbox: delegación de clic en galería]
    A --> D[initProjectCarousel: scroll horizontal y dots]
    A --> E[initTypewriter: animación de título]
    A --> F[initFloatingFlowers: variables CSS de animación]
    A --> G[initClickSparkles: partículas y cleanup]
```

# Variables (:root), reset y componentes globales (BEM)
# Estilos específicos de la página principal

## Cómo trabajar

1. **Previsualización:** Abre `html/index.html` con la extensión **Live Server** de VS Code para ver los cambios en tiempo real al guardar.
2. **Design Tokens:** Define y reutiliza toda la paleta de colores y tipografías (`--font-primaria`, `--font-secundaria`) desde el selector `:root` en `css/global.css`.
3. **Metodología BEM:** Nombra las clases siguiendo la convención `.bloque__elemento--modificador` (por ejemplo, `.nav`, `.nav__menu`, `.nav__link`) para mantener baja la especificidad y facilitar el mantenimiento.
4. **HTML semántico:** Estructura las vistas con etiquetas semánticas (`header`, `nav`, `main`, `section`, `footer`) y mantén los nombres de archivos y carpetas en minúsculas y sin espacios.
5. **Interactividad:** Añade la lógica dinámica de la interfaz en `js/main.js`.