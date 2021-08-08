const fs = require('fs');
const fastify = require('fastify');

module.exports = class Server {
    constructor(config, data, log) {
        this.server = fastify({
            ignoreTrailingSlash: true,
            logger: log
        });
        this.log = log;
        this.config = config;
        this.data = data;
    }

    addMiddleware() {
        this.server.register(require('fastify-cors'));
        this.log.info('Middleware fastify-cors registered');
        this.server.register(require('fastify-rate-limit'), {
            max: 500,
            timeWindow: '1 minute'
        });
        this.log.info('Middleware fastify-rate-limit registered');
        this.server.register(require('fastify-405'), {
            regexp: /\/.*/,
            allow: ['GET']
        });
        this.log.info('Middleware fastify-405 registered');
    }

    addRoutes() {
        fs.readdir('./routes', (error, files) => {
            if (error) {
                this.log.error(`Route loading failed: ` + error); 
            }

            files.forEach(file => {
                require(`../routes/${file}`)(this);
                this.log.info('Route ' + file + ' registered');
            });
        });
    }

    async run() {
        this.log.info('Starting up...');
        this.addMiddleware();
        this.addRoutes();

        await new Promise(resolve => setTimeout(resolve, 1000));
        this.server.listen(80);
    }
};
