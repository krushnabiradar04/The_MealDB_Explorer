const NodeCache = require("node-cache");
const cache = new NodeCache({ stdTTL: 300, maxKeys: 100 });
module.exports = cache;
