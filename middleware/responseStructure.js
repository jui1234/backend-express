const ResponseStructure = (title, message, err,stack) => ({
  title,
  message,
//   data,
err,
  stack: process.env.NODE_ENV === "production" ? null : stack,
});

module.exports = ResponseStructure;
