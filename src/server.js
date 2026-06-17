import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
  console.log(` Swagger disponible en http://localhost:${PORT}/docs`);
  console.log(` Health check en http://localhost:${PORT}/health`);
});