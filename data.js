var APP_DATA = {
  "scenes": [
    {
      "id": "0-basement",
      "name": "Basement",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.8517398774869562,
          "pitch": -0.24694897959860285,
          "rotation": 0,
          "target": "2-waiting-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-reception",
      "name": "Reception",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.5459106930239166,
        "pitch": -0.02662346797426096,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 0.741444921076253,
          "pitch": -0.1688268302482463,
          "rotation": 0,
          "target": "4-dental-op-"
        },
        {
          "yaw": 0.23142550278991791,
          "pitch": -0.13631732327226764,
          "rotation": 0,
          "target": "3-waiting-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-waiting-01",
      "name": "Waiting 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.3679544648259121,
        "pitch": -0.025157287439990128,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 0.31649616972477546,
          "pitch": -0.0028518100847314543,
          "rotation": 0,
          "target": "1-reception"
        },
        {
          "yaw": -1.400630265349239,
          "pitch": -0.04613979165715776,
          "rotation": 0,
          "target": "4-dental-op-"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-waiting-02",
      "name": "Waiting 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.38751106018496273,
        "pitch": -0.02286672886488894,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -1.1449840358898964,
          "pitch": 0.007949833150059149,
          "rotation": 0,
          "target": "4-dental-op-"
        },
        {
          "yaw": 1.0114983425901585,
          "pitch": -0.0012006679093108374,
          "rotation": 0,
          "target": "1-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-dental-op-",
      "name": "Dental op ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.530952188657932,
          "pitch": 0.19862676014280645,
          "rotation": 3.141592653589793,
          "target": "6-treatment-op-01"
        },
        {
          "yaw": 1.913103829727671,
          "pitch": 0.06851095205053426,
          "rotation": 10.995574287564278,
          "target": "9-second-floor-lobby"
        },
        {
          "yaw": 2.573846728549322,
          "pitch": -0.0008220973909338625,
          "rotation": 0,
          "target": "7-treatment-op-02"
        },
        {
          "yaw": 2.28163177302757,
          "pitch": 0.02072030657322088,
          "rotation": 0,
          "target": "8-treatment-op-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-treatment-op",
      "name": "Treatment op",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.614774932118948,
          "pitch": 0.07971042912511983,
          "rotation": 0,
          "target": "4-dental-op-"
        },
        {
          "yaw": 1.4294802168247047,
          "pitch": 0.07453703348068608,
          "rotation": 0,
          "target": "9-second-floor-lobby"
        },
        {
          "yaw": -3.0842250712416543,
          "pitch": 0.07963780520272401,
          "rotation": 0,
          "target": "8-treatment-op-03"
        },
        {
          "yaw": -2.274795828561585,
          "pitch": 0.10472658441948823,
          "rotation": 0,
          "target": "7-treatment-op-02"
        },
        {
          "yaw": 0.17401878146423755,
          "pitch": 0.20974645847262074,
          "rotation": 0,
          "target": "6-treatment-op-01"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-treatment-op-01",
      "name": "Treatment op 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.10119395228989703,
          "pitch": -0.009713278209627418,
          "rotation": 0,
          "target": "4-dental-op-"
        },
        {
          "yaw": 1.0178469182033858,
          "pitch": 0.04198662292879973,
          "rotation": 0,
          "target": "9-second-floor-lobby"
        },
        {
          "yaw": 2.301531545702889,
          "pitch": -0.03227913074058364,
          "rotation": 0,
          "target": "8-treatment-op-03"
        },
        {
          "yaw": 2.959346398731097,
          "pitch": -0.02626300728492481,
          "rotation": 0,
          "target": "7-treatment-op-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-treatment-op-02",
      "name": "Treatment op 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.1075295286297564,
        "pitch": 0.03886497089856711,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -0.7715119200046523,
          "pitch": 0.052161347878209696,
          "rotation": 0,
          "target": "8-treatment-op-03"
        },
        {
          "yaw": -2.554205876369794,
          "pitch": 0.020676389550040142,
          "rotation": 0,
          "target": "6-treatment-op-01"
        },
        {
          "yaw": -1.867161747711652,
          "pitch": 0.019364223825920845,
          "rotation": 0.7853981633974483,
          "target": "9-second-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-treatment-op-03",
      "name": "Treatment op 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.6395877428218615,
        "pitch": -0.0539294966922057,
        "fov": 1.350217644094091
      },
      "linkHotspots": [
        {
          "yaw": -2.4794266789044546,
          "pitch": 0.06290894095196187,
          "rotation": 0,
          "target": "4-dental-op-"
        },
        {
          "yaw": -2.7009660905670323,
          "pitch": 0.06617915366684457,
          "rotation": 0,
          "target": "6-treatment-op-01"
        },
        {
          "yaw": 2.3398739279811984,
          "pitch": -0.013383777865843882,
          "rotation": 0,
          "target": "7-treatment-op-02"
        },
        {
          "yaw": -2.337948702182789,
          "pitch": 0.00565519109400725,
          "rotation": 0.7853981633974483,
          "target": "9-second-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-second-floor-lobby",
      "name": "Second floor lobby",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "10-pediatric-op",
      "name": "Pediatric op",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.977808470546851,
          "pitch": 0.18231494350557398,
          "rotation": 5.497787143782138,
          "target": "9-second-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-family-room",
      "name": "Family room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.756340479902949,
          "pitch": 0.0037897814402700902,
          "rotation": 1.5707963267948966,
          "target": "12-third-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-third-floor-lobby",
      "name": "Third floor lobby",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -2.580169727440488,
        "pitch": -0.024382168553216843,
        "fov": 1.2050879995921375
      },
      "linkHotspots": [
        {
          "yaw": 0.3436336712183774,
          "pitch": 0.08132984587696868,
          "rotation": 0,
          "target": "13-autoclave"
        },
        {
          "yaw": -3.036254661109284,
          "pitch": 0.05183712113830552,
          "rotation": 0,
          "target": "14-md-room"
        },
        {
          "yaw": -1.8222414322373623,
          "pitch": 0.01987140590203751,
          "rotation": 3.141592653589793,
          "target": "3-waiting-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-autoclave",
      "name": "Autoclave",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 3.138968811442343,
        "pitch": -0.018554652836620278,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -0.16939575045803323,
          "pitch": 0.013914571570502687,
          "rotation": 0,
          "target": "14-md-room"
        },
        {
          "yaw": 0.3424402087963223,
          "pitch": 0.08114764541131159,
          "rotation": 0,
          "target": "12-third-floor-lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-md-room",
      "name": "MD Room",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5745914672747334,
          "pitch": 0.07973177103165341,
          "rotation": 6.283185307179586,
          "target": "13-autoclave"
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
