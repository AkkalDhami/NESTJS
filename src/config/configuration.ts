export default () => ({
  PORT: parseInt(process.env.PORT!, 10) || 1111,
  DATABASE_URL: process.env.DATABASE_URL,
});
