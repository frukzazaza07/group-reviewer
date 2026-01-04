export default () => ({
    jwt: {
        secret: process.env.JWT_SECRET,
        expireSec: process.env.JWT_EXPIRE_SEC || 3600,
    },
});