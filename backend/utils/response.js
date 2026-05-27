const sendSuccess = (res, data, message = 'Success') => {
  return res.status(200).json({ success: true, message, ...data });
};

const sendError = (res, status = 500, error = 'Server error', details = null) => {
  const response = {
    success: false,
    message: error,
  };
  if (details) response.details = details;
  return res.status(status).json(response);
};

module.exports = {
  sendSuccess,
  sendError,
};
