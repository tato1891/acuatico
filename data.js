var APP_DATA = {
  "scenes": [
    {
      "id": "0-escena-exterior-del-cushicle--suitaloon",
      "name": "Escena exterior del Cushicle & Suitaloon",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "yaw": -0.1162779794629003,
        "pitch": 0.24007626348427458,
        "fov": 1.3504289820990516
      },
      "linkHotspots": [
        {
          "yaw": -0.12643192617173504,
          "pitch": 0.27258659083110715,
          "rotation": 0,
          "target": "1-vista-desde-el-interior-del-modelo"
        },
        {
          "yaw": 2.0398250426182747,
          "pitch": 0.3724858422879578,
          "rotation": 0,
          "target": "2-vista-desde-el-interior-del-submarino"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.11517203617275129,
          "pitch": -0.053655251964585204,
          "title": "Cushicle &amp; Suitaloon",
          "text": "Inspirado en los conceptos del Cushicle &amp; Suitaloon de Archigram, este proyecto traslada la idea de una arquitectura móvil y adaptable a un entorno submarino."
        }
      ]
    },
    {
      "id": "1-vista-desde-el-interior-del-modelo",
      "name": "Vista desde el interior del modelo",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.1721420632103996,
          "pitch": 0.23026366611735227,
          "rotation": 0,
          "target": "0-escena-exterior-del-cushicle--suitaloon"
        }
      ],
      "infoHotspots": [
        {
          "yaw": -0.3703921395859311,
          "pitch": -0.1579726210136876,
          "title": "Espacio Habitable",
          "text": "La propuesta combina la idea de un refugio compacto, y equipado con un espacio interior pensado para la permanencia humana. El mobiliario, los dispositivos de observación y los elementos de almacenamiento buscan integrar descanso, trabajo y exploración en un mismo ambiente."
        }
      ]
    },
    {
      "id": "2-vista-desde-el-interior-del-submarino",
      "name": "Vista desde el interior del submarino",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.2897647635673888,
          "pitch": 0.19829745670256393,
          "rotation": 0,
          "target": "0-escena-exterior-del-cushicle--suitaloon"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
