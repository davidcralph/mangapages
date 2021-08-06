module.exports = ({
    server
}) => {
    server.get('/', () => {
        return {
            message: 'hello world'
        }
    });
};
