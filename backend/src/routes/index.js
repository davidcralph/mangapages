module.exports = ({
    server,
    data
}) => {
    server.get('/', () => {
        return {
            message: 'hello world'
        }
    });
}