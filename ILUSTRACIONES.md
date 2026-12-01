# Primer lote gráfico · v0.2

Integradas tras revisión visual de la ejecución: prensa de piernas (`e0`), extensión de rodilla (`e2`), press de pecho en máquina (`e10`), press de hombros en máquina (`e13`) y remo en polea baja (`e23`). La revisión visual no certifica el diseño de una máquina comercial concreta; las figuras son ilustraciones de referencia y los colores no cuantifican activación muscular.

No se integran los originales de curl femoral sentado (`e3`): el rodillo aparece anterior a la pierna; debe contactar la cara posterior distal. Tampoco se integra jalón al pecho (`e15`): la vista posterior oculta parte de la barra tras la cabeza, haciendo ambigua su trayectoria. Se mantienen los mapas provisionales y se informa de la corrección pendiente en ambas fichas.

Se conserva `squat.jpg` sin cambios, el catálogo de 57 ejercicios, sus IDs, el formato de importación/exportación y la clave local `physical-training-v1`. No hay migración ni borrado de rutinas o historial.

Las cinco imágenes se ofrecen en WebP a 240, 672 y 1122 píxeles de ancho (752424 bytes en total). La ficha abre un visor con ajuste a pantalla y ampliación al 100 %. Se mantiene la imagen de sentadilla existente.

El service worker usa `physical-v02`, precarga las imágenes, elimina únicamente cachés anteriores con prefijo `physical-` y obtiene las navegaciones desde la red con respaldo sin conexión. Comprueba actualizaciones al abrir y volver a la aplicación. Tras una actualización en una página v0.2 abierta muestra el botón Actualizar; si hay una rutina en edición pide confirmar antes de recargar. Una instalación v0.1 debe reabrirse/recargarse para mostrar la interfaz nueva, sin reinstalar ni borrar datos.

No se utilizan servicios de pago.
