const WashService = require('../../services/washService')
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, '/lavados/'); // Ruta personalizada
  },
  filename: (req, file, cb) => {
    const filename = req.body.name || 'evidence';
    cb(null, `${filename}.webm`);
  }
});

/* const upload = multer({ storage }); */
const upload = multer({ limits: { fileSize: 1024 * 1024 * 500 } ,  dest: 'uploads/' });

router.post('/', upload.fields([
    { name: 'factura', maxCount: 1 },
    { name: 'evidence', maxCount: 1 }
  ]), (req, res) => {
  console.log('entro a la ruta');
  const id = req.body.id;

  console.log(`id: ${id}`);

  const facturaFile = req.files?.factura?.[0];
  const evidenceFile = req.files?.evidence?.[0];

  if (!facturaFile || !evidenceFile) {
    return res.status(400).send('Faltan archivos (factura o evidence)');
  }

  const ruta = `/lavados`

  const outputFactura = path.join(ruta, `bill_${id}.jpg`);
  const outputEvidence = path.join(ruta, `evidence_${id}.webm`);
  /* const outputPath = inputPath.replace('.webm', '.mp4'); */

  try {
    //crear el directorio si no esta o utilizar el que ya esta
    if (!fs.existsSync(ruta)) {
        console.log('se crea la carpeta');
        fs.mkdirSync(ruta, { recursive: true });
    }

    console.log('la carpeta ya esta creada');

    // Mover ambos archivos
    fs.renameSync(facturaFile.path, outputFactura);
    fs.renameSync(evidenceFile.path, outputEvidence);
  
    //fs.unlinkSync(inputPath); // Elimina el archivo .webm temporal
    console.log('archivo guardado');
    const change = {
      bill: 1,
      evidence: 1,
    }
    WashService.update(id, change)
    .then(()=>{
        res.status(200).send('Video subido y guardado como .webm correctamente');
    })
    .catch(()=>{
        res.status(500)
    })
  } catch (err) {
    console.error('Error general:', err);
    // Limpieza de emergencia
    if (facturaFile?.path) fs.unlink(facturaFile.path, () => {});
    if (evidenceFile?.path) fs.unlink(evidenceFile.path, () => {});
    console.log(err)
    res.status(500).send('Error al procesar el video');
  }
});

// GET único video
router.get('/file', (req, res) => {
  const { folder, filename } = req.query;

  console.log(`si llegaron los parametros`)

  if (!folder || !filename) {
    return res.status(400).send('Faltan parámetros');
  }

  const safeFolder = path.basename(folder); // evita rutas maliciosas
  const safeFilename = path.basename(filename);
  const videoPath = path.join('/evidencias', folder, filename);

  fs.access(videoPath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send('Video no encontrado');
    }
    res.sendFile(videoPath);
  });
});

router.get('/obtener-archivo/:archivo', (req, res) => {
  const { archivo } = req.params;

  if (!archivo) {
    console.log('faltan archivos')
    return res.status(400).send('Faltan parámetros');
  }

  const videoPath = path.join('C:/lavados', archivo);

  /* fs.access(videoPath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send('Video no encontrado');
    }
    res.sendFile(videoPath);
  }); */
  fs.stat(videoPath, (err, stats) => {
    if (err || !stats.isFile()) {
      return res.sendStatus(404);
      /* return res.status(500).json({ ok: false, mensaje: 'Archivo no encontrado' }); */
    }else{
      res.sendFile(videoPath);
    }

  });
});

const FILES_DIR = '/lavados'

router.get('/consult/evidence/:archivo', (req, res) => {
  const { archivo } = req.params;

  if (!archivo) {
    console.log('faltan archivos')
    return res.status(400).send('Faltan parámetros');
  }

  const videoPath = path.join('C:/lavados', `${archivo}.jpg`);
  const videoPath2 = path.join('C:/lavados', `${archivo}.webm`);

  fs.access(videoPath, fs.constants.F_OK, (err) => {
    if (err) {
      fs.access(videoPath2, fs.constants.F_OK, (err) => {
        if(err){
          return res.status(404).send('Video no encontrado');
        }
        res.sendFile(videoPath2);
      })
    }
    res.sendFile(videoPath);
  });
});

router.use('/videos', express.static('/lavados'));

module.exports=router
