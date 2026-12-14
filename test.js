const test = require('node:test');
const assert = require('node:assert/strict');
const createApp = require('./server');

test('page, health, vote counts, validation and database failures', async () => {
  const counts = {cats:0,dogs:0};
  const db = {
    findOne: async () => counts,
    updateOne: async (query, change, opts) => {
      assert.equal(query._id, 'poll');
      assert.equal(opts.upsert, true);
      for (const [key,n] of Object.entries(change.$inc)) counts[key] += n;
    }
  };
  const app = createApp(db);
  const request = (url, method='GET') => new Promise(resolve => {
    app.emit('request', {method,url}, {
      writeHead(status){this.status=status;},
      end(body){resolve({status:this.status,body:String(body)});}
    });
  });
  assert.match((await request('/')).body, /Cats vs Dogs/);
  assert.equal((await request('/health')).status,200);
  assert.equal((await request('/api/vote/fish','POST')).status,400);
  for (const team of ['cats','dogs','cats']) {
    assert.equal((await request('/api/vote/'+team,'POST')).status,200);
  }
  assert.deepEqual(JSON.parse((await request('/api/results')).body),{cats:2,dogs:1});
  db.findOne = async () => {throw Error('disconnected')};
  assert.equal((await request('/health')).status,503);
});
