# ATHENA Toolkit 2.3 Intelligent Technician Edition

[Português (Brasil)](README.md) · [English](README.EN.md) · **Español**

**Centro técnico portátil para diagnóstico, mantenimiento y recuperación.**
[Abrir la documentación del proyecto](https://lorderon34.github.io/athena-toolkit/es.html)

![Captura real de la interfaz ATHENA Toolkit 2.3 con datos completamente ficticios](assets/painel-23-demo.png)

**Disponibilidad de idiomas:** esta documentación y la web están localizadas; la interfaz de la aplicación y el paquete ZIP siguen en portugués de Brasil.

## Qué es

ATHENA Toolkit 2.3 es una adaptación independiente de un kit de arranque múltiple para uso técnico, con un panel WPF y recursos de diagnóstico, copias de seguridad verificadas, informes, orientación por síntomas y recuperación.

**El repositorio contiene documentación, capturas y enlaces a las versiones publicadas del proyecto.** El paquete ampliado reúne código y componentes redistribuibles, sin imágenes ISO, datos personales, controladores privados ni software sujeto a restricciones de redistribución.

## Descarga

**[Descargar ATHENA Toolkit 2.3 (ZIP)](https://github.com/lorderon34/athena-toolkit/releases/download/v2.3.0-kit/ATHENA-Toolkit-2.3-preparador.zip)** · [Notas de la versión y SHA-256](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.3.0-kit)

Incluye el panel, scripts, guía, herramienta de preparación de componentes y archivos de terceros cuya redistribución se ha verificado, con los avisos y licencias correspondientes. Para los demás componentes, la herramienta orienta al operador hacia las descargas oficiales del proveedor. El catálogo tiene 43 entradas: tres incluidas, once descargas de versiones fijadas mediante WinGet y 29 enlaces oficiales para obtención manual. Extraiga el ZIP y abra PREPARAR-ATHENA.cmd. El menú permite verificar el paquete, abrir fuentes oficiales y descargar o importar versiones fijadas de componentes adicionales cuando estén disponibles. La instalación, el formateo, la aceptación de los términos y el uso de las herramientas permanecen bajo el control del operador. No es una ISO ni una memoria USB lista para arrancar. La edición pública es un paquete de preparación con código y componentes redistribuibles, no el medio de referencia completo.

- [Paquete de preparación 2.1.0](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.1.0-kit).
- [Paquete de preparación 2.0.1](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.0.1-kit).
- [Edición anterior: solo código fuente y guía](https://github.com/lorderon34/athena-toolkit/releases/tag/v2.0.0-source).
- [Contador real de descargas](https://lorderon34.github.io/athena-toolkit/es.html#download): suma de los recuentos oficiales de los cuatro archivos ZIP, no personas únicas.

El paquete contiene **Core** (panel 2.3), **Builder** (simulación de capacidad y catálogo) y **Rescue** (código fuente C++ propio; no es una ISO). La captura inicial corresponde a la interfaz 2.3 con datos ficticios; las demás capturas históricas están identificadas en la web.

### Funciones documentadas

- 88 acciones del catálogo en el medio de referencia completo; los componentes restringidos se obtienen de los proveedores.
- ATHENA Local: 50 síntomas específicos y diagnóstico general, contexto temporal de la sesión y sugerencias por similitud, conservando las 20 rutas anteriores. Reglas locales, sin IA generativa ni reparación automática.
- Cuatro modos visuales independientes de los permisos: Esencial, Asistido, Profesional y Rescate. Búsqueda de herramientas, favoritos y acceso rápido mediante Ctrl+J.
- AutoCheck rápido, completo o personalizado; Hardware Center y diagnósticos con cobertura explícita. Comparación por componente cuando se dispone de identificadores.
- Smart Repair: planes, evidencias, riesgos, verificación de copias de seguridad, reevaluación y exportación. Las intervenciones no son automáticas y no siempre pueden revertirse.
- Gaming Lab: importación CSV de PresentMon, escala compartida, diferencias de métricas e histograma de tiempo por fotograma.
- USB Health: verificación incremental y completa, con distinción entre metadatos y hashes revalidados. La prueba temporal de escritura es opcional y requiere confirmación.
- Service Desk: órdenes de trabajo e informes locales, sin datos personales de forma predeterminada.
- Rescue 2.3: selección de archivos por intervalo, copia verificada y reanudación mediante SHA-256. Las nueve imágenes de referencia no se incluyen en el ZIP.

## Guía de uso

1. [Preparación segura y verificación de los archivos](https://lorderon34.github.io/athena-toolkit/es.html#primeiros-passos): conserve el contenido de la memoria USB, seleccione la unidad correcta y confirme su capacidad y compatibilidad.
2. Para un medio de arranque múltiple independiente, obtenga [Ventoy](https://www.ventoy.net/en/download.html), verifique el hash y siga el [manual oficial](https://www.ventoy.net/en/doc_start.html). La instalación inicial borra el dispositivo USB seleccionado. No ejecute otra herramienta de grabación sobre un medio de arranque múltiple existente.
3. Descargue las imágenes compatibles de los [proveedores oficiales](https://lorderon34.github.io/athena-toolkit/es.html#links), valide su origen y compare los hashes. En PowerShell, desde la carpeta del archivo descargado, ejecute Get-FileHash -LiteralPath ".\arquivo.iso" -Algorithm SHA256 (sustituya el nombre y compare con el SHA-256 oficial de esa misma versión).
4. Si ya dispone de un medio ATHENA preparado e íntegro, abra **INICIAR-ATHENA.cmd** en Windows o seleccione la opción de recuperación del [menú de arranque](https://lorderon34.github.io/athena-toolkit/es.html#boot). Consulte al [asistente](https://lorderon34.github.io/athena-toolkit/es.html#assistente) antes de reparar.
5. En una recuperación de datos, guarde siempre los resultados en otro dispositivo que esté en buen estado. No formatee ni ejecute pruebas de rendimiento en un disco sospechoso, y conserve el origen hasta comprobar la integridad de la copia.

## Enlaces oficiales

**Preparación del medio:** [Ventoy](https://www.ventoy.net/en/download.html) · [Windows 11 ISO](https://www.microsoft.com/pt-br/software-download/windows11) · [AtlasOS](https://atlasos.net/docs/install/) · [Windows ADK / WinPE](https://learn.microsoft.com/pt-br/windows-hardware/get-started/adk-install).

**Recuperación y arranque:** [Hiren's BootCD PE](https://www.hirensbootcd.org/download/) · [SystemRescue](https://www.system-rescue.org/download/) · [Rescuezilla](https://rescuezilla.com/download.html) · [GParted Live](https://gparted.org/download.php) · [Linux Mint](https://www.linuxmint.com/download.php) · [Memtest86+](https://memtest.org/) · [PassMark MemTest86](https://www.memtest86.com/download.htm).

**Utilidades y dependencias:** consulte la [lista agrupada de descargas oficiales](https://lorderon34.github.io/athena-toolkit/es.html#links). Cada componente se rige por sus propios términos. El catálogo de preparación distingue los elementos incluidos de los que se obtienen en la web oficial.

## Validación y límites

- Las nueve entradas de arranque de referencia se verificaron en un entorno virtual aislado en la edición 2.0; en la 2.3 se probaron de forma incremental los cambios de Rescue.
- El panel WPF, las 88 acciones, la navegación, la búsqueda, los cuatro modos y los controladores de eventos del asistente se comprobaron en una copia aislada. No se ejecutaron intervenciones destructivas.
- La copia y la reanudación de archivos sintéticos entre discos virtuales se verificaron mediante SHA-256. Las pruebas de integridad, comparación, contexto e histograma utilizaron datos de ejemplo.
- No se ha validado la aplicación completa de AtlasOS. Preparar el instalador de Windows no significa que AtlasOS ya esté aplicado.
- No existe certificación de estabilidad, cobertura universal de hardware ni validación individual de todas las utilidades. Compare informes del mismo equipo. N/D indica que la lectura no está disponible, no que no exista un fallo.

## Origen y atribución

El proyecto deriva de [Pendrive Kit Técnico, de Felipe Saliba](https://github.com/felipevieiraSR/pendrive-kit-tecnico), cuyo repositorio indica una licencia MIT. La adaptación ATHENA es independiente y no está afiliada oficialmente a Microsoft, AtlasOS, Ventoy ni a otros proveedores. Las licencias y marcas de los componentes de terceros siguen siendo aplicables; no se concede una licencia única sobre la colección completa.

## Sitio estático

Los archivos index.html, en.html, es.html y assets/ forman la web de documentación en portugués de Brasil, inglés y español. Es adaptable y no utiliza frameworks, scripts de seguimiento ni autenticación. La sección de descargas consulta la API pública de GitHub. Los archivos están preparados para su publicación mediante GitHub Pages en la raíz de este repositorio (.nojekyll).
