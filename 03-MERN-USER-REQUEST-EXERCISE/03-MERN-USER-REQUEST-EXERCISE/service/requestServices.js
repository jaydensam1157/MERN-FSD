const mongoose = require("mongoose");
const Request = require("../model/requestSchema");
const AppError = require("../utils/AppError");

const EDITABLE_FIELDS = ["loanType", "amount", "tenureMonths", "purpose"];

const checkId = (id) => {
  if (!mongoose.isValidObjectId(id)) throw new AppError(400, "Invalid request id");
};

const findRequest = async (id) => {
  checkId(id);
  const request = await Request.findById(id);
  if (!request) throw new AppError(404, "Request not found");
  return request;
};

const ensureOwner = (request, user) => {
  if (request.user.toString() !== user._id.toString()) {
    throw new AppError(
      403,
      "Access denied: only the owner can edit or cancel this request"
    );
  }
};

const ensurePending = (request) => {
  if (request.status !== "PENDING") {
    throw new AppError(
      409,
      `Request is already ${request.status} and cannot be changed`
    );
  }
};

const createRequest = async (userId, body) => {
  const { loanType, amount, tenureMonths, purpose } = body;
  return Request.create({ user: userId, loanType, amount, tenureMonths, purpose });
};

const getMyRequests = async (userId) =>
  Request.find({ user: userId }).sort({ createdAt: -1 });

const getAllRequests = async () =>
  Request.find()
    .populate("user", "name email role")
    .populate("reviewedBy", "name email")
    .sort({ createdAt: -1 });

const getRequestById = async (id, user) => {
  checkId(id);
  const request = await Request.findById(id)
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");
  if (!request) throw new AppError(404, "Request not found");

  const ownerId = request.user ? request.user._id.toString() : null;
  if (user.role !== "ADMIN" && ownerId !== user._id.toString()) {
    throw new AppError(
      403,
      "Access denied: you can only access your own requests"
    );
  }
  return request;
};

const updateRequest = async (id, user, body) => {
  const request = await findRequest(id);
  ensureOwner(request, user);
  ensurePending(request);

  const keys = Object.keys(body);
  if (keys.length === 0) throw new AppError(400, "No fields provided to update");
  if (keys.some((key) => !EDITABLE_FIELDS.includes(key))) {
    throw new AppError(
      400,
      "Only loanType, amount, tenureMonths and purpose can be edited"
    );
  }

  keys.forEach((key) => {
    request[key] = body[key];
  });
  await request.save();
  return request;
};

const cancelRequest = async (id, user) => {
  const request = await findRequest(id);
  ensureOwner(request, user);
  ensurePending(request);

  request.status = "CANCELLED";
  await request.save();
  return request;
};

const decideRequest = async (id, admin, body) => {
  const request = await findRequest(id);
  ensurePending(request);

  const { status, remarks } = body;
  if (!["APPROVED", "REJECTED"].includes(status)) {
    throw new AppError(400, "Status must be APPROVED or REJECTED");
  }

  const cleanRemarks = typeof remarks === "string" ? remarks.trim() : "";
  if (status === "REJECTED" && !cleanRemarks) {
    throw new AppError(400, "Remarks are required when rejecting a request");
  }

  request.status = status;
  request.reviewedBy = admin._id;
  request.reviewedAt = new Date();
  if (cleanRemarks) request.remarks = cleanRemarks;
  await request.save();
  return request;
};

module.exports = {
  createRequest,
  getMyRequests,
  getAllRequests,
  getRequestById,
  updateRequest,
  cancelRequest,
  decideRequest,
};
