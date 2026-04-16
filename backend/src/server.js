const app = require('./app');
const env = require('./config/env');

app.listen(env.port, () => {
  console.log(`Server çalışıyor: http://localhost:${env.port}`);
});
