module.exports = {
    apps: [
        {
            name: 'flyker-next-app',
            script: 'npm',
            args: 'start',
            env: {
                NODE_ENV: 'production',
                PORT: 3000,
            },
        },
    ],
};
