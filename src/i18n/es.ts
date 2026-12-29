import type { BaseDictionary } from "./types";

export const es: BaseDictionary = {
  meta: {
    title: "Kumbi – Gastos y presupuesto para iPhone y Apple Watch",
    description:
      "Escribe «café 1,80», pega un SMS del banco o importa un extracto: Kumbi lo registra todo en tu iPhone. Presupuestos, límites, informes y suscripciones. Sin acceso al banco, sin anuncios.",
  },
  nav: {
    features: "Funciones",
    automation: "Automatización",
    privacy: "Privacidad",
    pro: "Pro",
    faq: "Preguntas",
    download: "Descargar",
    language: "Idioma",
    menu: "Menú",
    skip: "Ir al contenido",
  },
  appStore: { small: "Descárgalo en el", large: "App Store" },
  footer: {
    tagline: "El control de presupuesto sencillo y privado para iPhone y Apple Watch.",
    product: "Producto",
    legal: "Legal",
    privacy: "Política de privacidad",
    terms: "Condiciones de uso",
    support: "Soporte",
    rights: "Todos los derechos reservados.",
  },
  legal: {
    updated: "Última actualización: 29 de diciembre de 2026",
    back: "Volver al inicio",
    privacyTitle: "Política de privacidad",
    privacyIntro:
      "Esta política explica cómo la app Kumbi (antes Finly) para iPhone y Apple Watch (“Kumbi”, “la app”), desarrollada por Arda Sentürk, trata tu información. En resumen: Kumbi no recopila tus datos personales.",
    privacySections: [
      { title: "1. Datos que recopilamos", paragraphs: ["No recopilamos tus datos personales. No hay cuentas de usuario, publicidad ni seguimiento, y nunca recibimos tus movimientos, presupuestos, metas, categorías, notas, mensajes del banco, extractos ni ningún otro contenido que crees en la app.", "Para saber qué funciones se usan, Kumbi envía estadísticas de uso anónimas a Mixpanel, almacenadas en la UE: el nombre de una acción (por ejemplo, «extracto importado» o «pantalla Pro mostrada»), etiquetas generales como «gasto» o «PDF», recuentos, la versión de la app y si Pro está activo. Están ligadas a un identificador aleatorio creado al instalar la app; no es tu Apple Account ni un identificador del dispositivo o publicitario, y se restablece si reinstalas la app. No se envían importes, títulos, comercios, mensajes, archivos, modelo del dispositivo, sistema operativo ni ubicación, y se indica a Mixpanel que no deduzca la ubicación de tu dirección IP. Las estadísticas no se vinculan a tu identidad ni se usan para publicidad o seguimiento.", "Puedes desactivarlo cuando quieras en Ajustes › Seguridad › Compartir uso anónimo. Al desactivarlo también se borran el identificador y las estadísticas aún no enviadas."] },
      { title: "2. Datos en tu dispositivo", paragraphs: ["Todo lo que introduces se guarda localmente en tu iPhone y, si usas la app del Apple Watch, se transfiere directamente entre tu iPhone y tu reloj. Puedes borrar todos los datos cuando quieras desde la app o eliminando la app."] },
      { title: "3. Sincronización con iCloud y compartir en familia (opcional)", paragraphs: ["Si activas la sincronización con iCloud, tus datos se guardan en tu base de datos privada de iCloud proporcionada por Apple. Solo los dispositivos con tu Cuenta de Apple pueden leerlos; el desarrollador no tiene acceso.", "Si usas compartir en familia, los movimientos y metas que decidas compartir se guardan en tu iCloud y son visibles para las personas que invites. Puedes dejar de compartir en cualquier momento. A iCloud se aplica la política de privacidad de Apple."] },
      { title: "4. Tipos de cambio", paragraphs: ["Para convertir monedas, Kumbi descarga una tabla pública de tipos diarios del servicio Frankfurter (api.frankfurter.dev), que publica los tipos del Banco Central Europeo. La solicitud no contiene información sobre ti ni sobre tus movimientos. Como en cualquier solicitud por internet, el proveedor ve tu dirección IP. Puedes desactivarlo usando tipos manuales.", "Desde la versión 3.1, si usas las inversiones, Kumbi también descarga precios de oro, plata, platino y criptomonedas de Gold-API (api.gold-api.com) y Frankfurter. Los precios actuales se piden siempre todos juntos, tengas lo que tengas. Para un gráfico de precios o el simulador, la solicitud a Frankfurter contiene el activo mostrado o el día elegido y tu moneda principal. Nunca se envían importes ni lo que posees. Estos proveedores ven tu dirección IP; los tipos manuales también desactivan estas solicitudes."] },
      { title: "5. Logotipos de bancos (desde la versión 3.1)", paragraphs: ["Para mostrar el logotipo de un banco que añades, Kumbi carga la imagen desde el servicio Logo.dev (img.logo.dev). La solicitud contiene la dirección web pública del banco, por ejemplo «santander.com». Tu IBAN, los datos de tu cuenta, los importes y los nombres que escribes nunca se envían. Logo.dev también recibe tu dirección IP y la hora de la solicitud, por lo que puede ver que desde esa dirección IP se pidió el logotipo de ese banco.", "Desde la versión 3.2, Kumbi carga del mismo modo los logotipos de suscripciones conocidas, como Netflix. El nombre que escribes se compara en tu dispositivo con una lista incluida en la app; solo si el servicio figura en ella se envía su dirección web pública, por ejemplo «netflix.com». Logo.dev puede ver entonces que desde esa dirección IP se pidió el logotipo de ese servicio. El mismo ajuste desactiva ambos tipos de logotipos.", "Según su política de privacidad, Logo.dev elimina los registros de solicitudes en un plazo de 120 días, conserva los registros de seguridad hasta 400 días, los usa para prestar, proteger y mejorar su servicio, no vende datos personales y puede tratar datos en EE. UU.: https://www.logo.dev/privacy. Puedes desactivar los logotipos cuando quieras en Ajustes › Apariencia › Logotipos de bancos; Kumbi mostrará entonces las iniciales y no enviará estas solicitudes."] },
      { title: "6. Cámara, Face ID y notificaciones", paragraphs: ["La cámara solo se usa al escanear un ticket; la imagen se procesa en el dispositivo y no se guarda ni se sube. Face ID lo gestiona iOS: Kumbi solo sabe si la autenticación fue correcta. Los recordatorios son notificaciones locales programadas en tu dispositivo."] },
      { title: "7. Inteligencia en el dispositivo", paragraphs: ["El reconocimiento de tickets, el asistente y las sugerencias de categoría usan los frameworks de Apple en el dispositivo. Tus datos no se envían ni a nosotros ni a servicios de IA de terceros.", "Los mensajes del banco que pegas, compartes o envías desde una automatización de Atajos, y los extractos que importas (PDF, CSV, capturas), se leen en tu dispositivo. Su contenido nunca se sube."] },
      { title: "8. Compras", paragraphs: ["Apple procesa las suscripciones y compras. No recibimos tu nombre, datos de pago ni información de tu Cuenta de Apple; solo sabemos lo que se describe a continuación.", "Para activar Pro y restaurar compras, Kumbi usa RevenueCat, que recibe tu historial de compras en Kumbi, un identificador aleatorio y el país obtenido de tu dirección IP y, cuando está permitido, un token de Apple que indica si la instalación procede de una campaña de Apple Ads. No recibe nombres, datos de pago ni tus registros. Lo usamos para gestionar las suscripciones y saber cuántas se venden."] },
      { title: "9. Copias de seguridad y exportación", paragraphs: ["Los archivos de copia y exportación se crean en tu dispositivo y solo se guardan o comparten donde tú elijas. Las copias protegidas con contraseña se cifran con AES-256-GCM; no podemos recuperar una contraseña olvidada."] },
      { title: "10. Menores", paragraphs: ["Kumbi no está dirigida a menores de 13 años y no recopila datos de ellos a sabiendas, ni de nadie más.", "Desde la versión 3.2: cuando una ley lo exige, Kumbi pide a Apple tu grupo de edad (menos de 13, 13–15, 16–17 o 18 y más), nunca tu fecha de nacimiento. Se guarda solo en tu dispositivo, no en iCloud ni en copias de seguridad, y no se comparte con nadie. Hasta que llega la respuesta, las estadísticas de uso y la atribución de compras a Apple Ads permanecen desactivadas; con menos de 18 años siguen siempre desactivadas y con menos de 13 tampoco se piden logotipos de bancos."] },
      { title: "11. Cambios y contacto", paragraphs: ["Si esta política cambia, actualizaremos esta página y la fecha indicada arriba. ¿Preguntas? Escribe a support@ardasnturk.com."] },
    ],
    termsTitle: "Condiciones de uso",
    termsIntro:
      "Kumbi se te concede bajo el Contrato de licencia de usuario final estándar de Apple (EULA) y las siguientes condiciones.",
    termsSections: [
      { title: "1. Licencia", paragraphs: ["El uso de Kumbi se rige por el EULA estándar de Apple: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Suscripciones a Kumbi Pro", paragraphs: ["Kumbi Pro está disponible como suscripción de renovación automática (mensual, trimestral o anual) o como compra única de por vida. El pago se carga a tu Cuenta de Apple al confirmar la compra o cuando termina la prueba gratuita.", "Las suscripciones se renuevan automáticamente salvo que se cancelen al menos 24 horas antes del final del periodo actual. Puedes gestionarlas o cancelarlas en los ajustes de tu Cuenta de Apple. La parte no usada de una prueba gratuita se pierde al comprar una suscripción. Apple gestiona los reembolsos."] },
      { title: "3. Sin asesoramiento financiero", paragraphs: ["Kumbi te ayuda a registrar y entender tus propios gastos. No ofrece asesoramiento financiero, fiscal ni de inversión. Los tipos de cambio son orientativos y pueden diferir de los de tu banco."] },
      { title: "4. Tus datos", paragraphs: ["Tus datos te pertenecen. Eres responsable de hacer copias de seguridad, por ejemplo con la sincronización con iCloud o las funciones de exportación y copia."] },
      { title: "5. Contacto", paragraphs: ["Preguntas sobre estas condiciones: support@ardasnturk.com."] },
    ],
  },
  support: {
    title: "Soporte",
    intro: "¿Algo no funciona o tienes una idea para mejorar Kumbi? Nos encantará leerte.",
    emailLabel: "Escríbenos",
    emailHint: "Si informas de un problema, indica el modelo de iPhone y la versión de iOS. Nunca envíes contraseñas ni datos bancarios.",
    topics: [
      { title: "Restaurar compras", text: "Abre Ajustes › Kumbi Pro en la app y toca “Restaurar compras”. Usa la misma Cuenta de Apple con la que compraste Pro." },
      { title: "Sincronización con iCloud", text: "Asegúrate de haber iniciado sesión en iCloud en cada dispositivo. Activa Kumbi › Ajustes › Sincronización con iCloud en cada uno." },
      { title: "Apple Watch", text: "Tras instalar, abre Kumbi una vez en el iPhone para que el reloj reciba tu moneda y tus categorías." },
      { title: "Cambiar a un iPhone nuevo", text: "Usa la sincronización con iCloud o crea una copia en Ajustes › Copia de seguridad y abre el archivo en el iPhone nuevo." },
    ],
  },
};
