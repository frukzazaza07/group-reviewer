export default () => ({
  jwt: {
    secret: process.env.JWT_SECRET,
    expireSec: process.env.JWT_EXPIRE_SEC || '900s',
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpireSec: process.env.JWT_REFRESH_EXPIRE_SEC || '900s',
  },
});
