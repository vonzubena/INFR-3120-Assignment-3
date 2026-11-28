let express = require('express');
let router = express.Router();


// Users route: created by express-generator, not used by this app yet
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

module.exports = router;
