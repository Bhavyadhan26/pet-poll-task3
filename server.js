const http = require('node:http');
const fs = require('node:fs');
const {MongoClient} = require('mongodb');

function createApp(votes) {
  const page = fs.readFileSync(__dirname + '/dist/index.html');
  return http.createServer(async (req, res) => {
    function json(status, data) {
      res.writeHead(status, {'Content-Type':'application/json', 'Cache-Control':'no-store'});
      res.end(JSON.stringify(data));
    }
    try {
      if (req.method === 'GET' && req.url === '/') {
        res.writeHead(200, {'Content-Type':'text/html; charset=utf-8'});
        return res.end(page);
      }
      if (req.method === 'GET' && req.url === '/health') {
        await votes.findOne({_id:'poll'});
        return json(200, {app:'ready', mongodb:'connected'});
      }
      if (req.method === 'GET' && req.url === '/api/results') {
        const poll = await votes.findOne({_id:'poll'});
        return json(200, {cats:poll?.cats ?? 0, dogs:poll?.dogs ?? 0});
      }
      if (req.method === 'POST' && req.url.startsWith('/api/vote/')) {
        const team = req.url.slice('/api/vote/'.length);
        if (!['cats','dogs'].includes(team)) return json(400, {error:'Invalid team'});
        await votes.updateOne({_id:'poll'}, {$inc:{[team]:1}}, {upsert:true});
        return json(200, {team});
      }
      json(404, {error:'Not found'});
    } catch {
      json(503, {error:'Database unavailable'});
    }
  });
}

if (require.main === module) {
  const db = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017', {serverSelectionTimeoutMS:3000});
  const app = createApp(db.db('petpoll').collection('votes'));
  app.listen(3000, '0.0.0.0', () => console.log('Pet Poll listening on 3000'));
  process.on('SIGTERM', () => app.close(() => db.close()));
}
module.exports = createApp;
