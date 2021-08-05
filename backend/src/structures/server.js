const {
    readdir
} = require('fs');
const fastify = require('fastify');

module.exports = class Server {
    constructor(config, data) {
        this.server = fastify({
            ignoreTrailingSlash: true
        });
        this.config = config;
        this.data = data;
    }

    addMiddleware() {
        this.server.register(require('fastify-cors'));
    }

    addRoutes() {
        readdir('./routes', (error, files) => {
            files.forEach(file => {
                require(`../routes/${file}`)(this);
            });
        });
    }

    async run() {
        this.addMiddleware();
        this.addRoutes();

        await new Promise(resolve => setTimeout(resolve, 1000));
        this.server.listen(80);
    }
};