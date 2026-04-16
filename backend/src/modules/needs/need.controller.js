const needService = require('./need.service');

exports.createNeed = async (req, res, next) => {
  try {
    const result = await needService.createNeed(req.user.id, req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

exports.approveNeed = async (req, res, next) => {
  try {
    const result = await needService.approveNeed(Number(req.params.id), req.user);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

exports.rejectNeed = async (req, res, next) => {
  try {
    const result = await needService.rejectNeed(Number(req.params.id));
    res.json(result);
  } catch (error) {
    next(error);
  }
};

exports.listNeeds = async (req, res, next) => {
  try {
    const result = await needService.listNeeds(req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

exports.getNeedById = async (req, res, next) => {
  try {
    const result = await needService.getNeedById(Number(req.params.id));
    res.json(result);
  } catch (error) {
    next(error);
  }
};
