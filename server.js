// server.js (CommonJS version)
const jsonServer = require('json-server');
const path = require('path');
const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

server.use(middlewares);

// Custom route for filtering (?include=... or ?exclude=...)
server.get('/recipes', (req, res) => {
  let recipes = router.db.get('recipes').value();

  if (req.query.include) {
    const includeList = req.query.include.split(',');
    recipes = recipes.filter(r => includeList.includes(r.cuisine));
  }

  if (req.query.exclude) {
    const excludeList = req.query.exclude.split(',');
    recipes = recipes.filter(r => !excludeList.includes(r.cuisine));
  }

  res.json(recipes);
});

server.use(router);
server.listen(3000, () => {
  console.log('JSON Server with custom filters running at http://localhost:3000');
});