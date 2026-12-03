/* ============================================================
   DATOS EDITABLES DEL SITIO — Inti Kunak Cabañas
   Todo el contenido variable vive acá. No hace falta tocar el HTML.
   ------------------------------------------------------------
   CÓMO AGREGAR UNA CABAÑA NUEVA
   1. Creá la carpeta  img/cabanas/<id>/  y poné sus fotos (.webp o .jpg).
   2. Copiá un bloque de CABANAS, cambiá "id" (= nombre de la carpeta),
      "nombre", "portada" (foto principal) y la lista "fotos".
   3. Completá capacidad, habitaciones, banos, descripcion y servicios.
   Para ocultar una cabaña sin borrarla: "activa": false.
   ------------------------------------------------------------
   Los campos en null / [] son DATOS FALTANTES. Mientras
   SITE.modoRevision sea true se ven resaltados en amarillo.
   ANTES DE PUBLICAR: poné modoRevision en false.
   ============================================================ */
window.INTI = {
  SITE: {
    nombre: "Inti Kunak Cabañas",
    modoRevision: true,
    checkIn: "14:00",
    checkOut: "10:00"
  },

  /* Los id de las primeras ocho unidades conservan los nombres de carpeta
     originales para no romper las rutas de fotos. Las capacidades y los nombres
     visibles fueron confirmados después. */
  CABANAS: [
    {
        "id": "cabana-1-de-4-personas",
        "nombre": "Cabaña 1",
        "capacidad": 5,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "gx84-Cabana-22KLO241.webp",
        "fotos": [
            "gx84-Cabana-22KLO241.webp",
            "gx84-Cabana-JOCXBIPA.webp",
            "gx84-Cabana-M1W41ES9.webp",
            "gx84-Cabana-U19AQ9MJ.webp"
        ],
        "activa": true
    },
    {
        "id": "cabana-2-de-4-personas",
        "nombre": "Cabaña 2",
        "capacidad": 4,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "gx84-Cabana-L2QVXRHY.webp",
        "fotos": [
            "gx84-Cabana-L2QVXRHY.webp",
            "gx84-Cabana-4VINB7KE.webp",
            "gx84-Cabana-9OAWAAFG.webp",
            "gx84-Cabana-I8GJEIXD.webp",
            "gx84-Cabana-JX39A7IB.webp",
            "gx84-Cabana-Q8MZ2XYK.webp",
            "gx84-Cabana-QGJPNQ52.webp",
            "gx84-Cabana-WPBD7F27.webp",
            "o_gx84_unidad_16TPO4MA.webp",
            "o_gx84_unidad_LCMFRBLA.webp",
            "o_gx84_unidad_ZGOX72A4.webp"
        ],
        "activa": true
    },
    {
        "id": "cabana-3-de-4-personas",
        "nombre": "Cabaña 3",
        "capacidad": 6,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "o_gx84_unidad_8IA6TFAG.webp",
        "fotos": [
            "o_gx84_unidad_8IA6TFAG.webp",
            "gx84-Cabana-38T7RSJA.webp",
            "gx84-Cabana-CZSNJ152.webp",
            "gx84-Cabana-HULQC2NR.webp",
            "gx84-Cabana-S17ZONGP.webp",
            "o_gx84_unidad_AGEX4WLL.webp",
            "o_gx84_unidad_P7LEP8MM.webp",
            "o_gx84_unidad_TKMLHN7Y.webp"
        ],
        "activa": true
    },
    {
        "id": "cabana-4-de-2-personas",
        "nombre": "Suite 4",
        "capacidad": 2,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "gx84-Cabana-3K9YHD1V.webp",
        "fotos": [
            "gx84-Cabana-3K9YHD1V.webp",
            "gx84-Cabana-7OVODYE3.webp",
            "gx84-Cabana-9IY7W6EP.webp",
            "gx84-Cabana-APH9NW5T.webp",
            "gx84-Cabana-B43PPK3G.webp",
            "gx84-Cabana-CDI9Y1XB.webp",
            "gx84-Cabana-GXCZGCBA.webp",
            "gx84-Cabana-HUJV12LW.webp",
            "gx84-Cabana-SO5GCZNN.webp",
            "gx84-Cabana-VDF3Q5KB.webp",
            "o_gx84_unidad_9OYWFH4Q.webp",
            "o_gx84_unidad_I56ZXQK7.webp"
        ],
        "activa": false
    },
    {
        "id": "cabana-5-de-4-personas",
        "nombre": "Suite 5",
        "capacidad": 2,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "gx84-Cabana-JNOIFLGC.webp",
        "fotos": [
            "gx84-Cabana-JNOIFLGC.webp",
            "gx84-Cabana-4A81P7KF.webp",
            "gx84-Cabana-6PTPTL38.webp",
            "gx84-Cabana-CVE9QFW3.webp",
            "gx84-Cabana-FDXUBXIC.webp",
            "gx84-Cabana-GJD46F71.webp",
            "gx84-Cabana-QOMAU5W7.webp",
            "gx84-Cabana-SKJLHAT9.webp",
            "gx84-Cabana-UH8HLA8I.webp",
            "gx84-Cabana-W2JITPXO.webp",
            "gx84-Cabana-WAO2YU9W.webp",
            "gx84-Cabana-ZR8T477S.webp",
            "o_gx84_unidad_1YLWO575.webp",
            "o_gx84_unidad_4KGCPH78.webp",
            "o_gx84_unidad_6Z3FWJC8.webp",
            "o_gx84_unidad_7O9WP1AN.webp",
            "o_gx84_unidad_9FDF6V4E.webp",
            "o_gx84_unidad_CYCNYDZ4.webp",
            "o_gx84_unidad_D2JHH4IK.webp",
            "o_gx84_unidad_ZGWKJ3AC.webp"
        ],
        "activa": false
    },
    {
        "id": "cabana-6-de-4-personas",
        "nombre": "Cabaña 6",
        "capacidad": 6,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "gx84-Cabana-MXSLKN3X.webp",
        "fotos": [
            "gx84-Cabana-MXSLKN3X.webp",
            "gx84-Cabana-16W7U7E9.webp",
            "gx84-Cabana-5TJWLWBS.webp",
            "gx84-Cabana-HWZ67D3Y.webp",
            "gx84-Cabana-N8G5E1C2.webp",
            "gx84-Cabana-T35P4QHI.webp",
            "gx84-Cabana-YPFRHM73.webp",
            "o_gx84_unidad_L8AZNMH7.webp",
            "o_gx84_unidad_PF5QTDEC.webp",
            "o_gx84_unidad_PO1UJVH6.webp",
            "o_gx84_unidad_TUISHMXX.webp"
        ],
        "activa": true
    },
    {
        "id": "cabana-8-de-3-personas",
        "nombre": "Cabaña 8",
        "capacidad": 3,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "gx84-Cabana-DWDKPVDF.webp",
        "fotos": [
            "gx84-Cabana-DWDKPVDF.webp",
            "gx84-Cabana-4JQ9J4W3.webp",
            "gx84-Cabana-4KYPW5V3.webp",
            "gx84-Cabana-DXYME18W.webp",
            "gx84-Cabana-FANW8EWT.webp",
            "gx84-Cabana-GUPHJ6JC.webp",
            "gx84-Cabana-I3FB27HX.webp",
            "gx84-Cabana-LZF7V63J.webp",
            "gx84-Cabana-MTNFGPMV.webp",
            "gx84-Cabana-MYKCTA12.webp",
            "gx84-Cabana-PPSL3IAY.webp",
            "gx84-Cabana-PUYZH3Z5.webp",
            "gx84-Cabana-W2R2GX5K.webp",
            "gx84-Cabana-WY8J5C13.webp",
            "gx84-Cabana-WYNG6HLY.webp"
        ],
        "activa": true
    },
    {
        "id": "cabana-9-de-3-personas",
        "nombre": "Cabaña 9",
        "capacidad": 3,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": ["Hidromasaje"],
        "portada": "gx84-Cabana-PD8CNPAE.webp",
        "fotos": [
            "gx84-Cabana-PD8CNPAE.webp",
            "gx84-Cabana-19L5TV55.webp",
            "gx84-Cabana-5CDKDAM5.webp",
            "gx84-Cabana-E3BBG9EJ.webp",
            "gx84-Cabana-NBDRFDMS.webp",
            "gx84-Cabana-NQ96QURG.webp",
            "gx84-Cabana-O257BU5M.webp",
            "gx84-Cabana-OVHPB66X.webp",
            "gx84-Cabana-QFPPZ3A7.webp",
            "gx84-Cabana-SGTUUXA9.webp",
            "gx84-Cabana-UHMPKZXE.webp",
            "gx84-Cabana-VN7PQVEH.webp",
            "gx84-Cabana-YBS1AV9D.webp",
            "gx84-Cabana-Z7PZCLAS.webp"
        ],
        "activa": true
    },
    {
        "id": "cabana-10-de-2-persona",
        "nombre": "Suite 10",
        "capacidad": 2,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": "WhatsApp Image 2026-12-03 at 6.01.20 PM (4).jpeg",
        "fotos": [
            "WhatsApp Image 2026-12-03 at 6.01.20 PM (4).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.20 PM (3).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.22 PM (1).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.22 PM (2).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.22 PM.jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.21 PM (1).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.21 PM (2).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.21 PM (3).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.21 PM.jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.20 PM.jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.20 PM (1).jpeg",
            "WhatsApp Image 2026-12-03 at 6.01.20 PM (2).jpeg"
        ],
        "activa": true
    },
    {
        "id": "suite-11",
        "nombre": "Suite 11",
        "capacidad": 2,
        "capacidadConfirmada": true,
        "habitaciones": null,
        "banos": null,
        "descripcion": null,
        "servicios": [],
        "portada": null,
        "fotos": [],
        "activa": false
    }
],

  /* Fotos de img/espacios-comunes/ (piscina, parque, estacionamiento). Independientes de las cabañas. */
  ESPACIOS_COMUNES: [
    {
        "file": "complejo-dron.webp",
        "alt": "Vista aérea del complejo con cabañas, parque y piscina"
    },
    {
        "file": "pileta-desde-arriba.webp",
        "alt": "Piscina exterior vista desde arriba"
    },
    {
        "file": "foto-desde-arriba-intikunak.webp",
        "alt": "Piscina y cabaña vistas desde arriba"
    },
    {
        "file": "complejo-centro.webp",
        "alt": "Parque central del complejo con sombrillas de paja"
    },
    {
        "file": "sombra-con-mesitas.webp",
        "alt": "Zona de sombra con mesas bajo los árboles"
    },
    {
        "file": "cabana-desde-frente.webp",
        "alt": "Frente de una cabaña de ladrillo con galería"
    },
    {
        "file": "cabana-con-estacionamiento.webp",
        "alt": "Cabaña con estacionamiento cubierto y parque"
    }
]
};
