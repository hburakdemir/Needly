const listService = require('./list.service');

exports.getLists = async (req, res, next) => {
  try {
    const result = await listService.getLists();
    res.json(result);
  } catch (error) {
    next(error);
  }
};

exports.createList = async (req, res, next) => {
  try {
    const result = await listService.createList(req.user.id, req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

exports.addProduct = async (req, res, next) => {
  try {
    const result = await listService.addProduct(Number(req.params.listId), req.body);
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

exports.toggleProduct = async (req, res, next) => {
  try {
    const result = await listService.toggleProduct(
      Number(req.params.listId),
      Number(req.params.productId),
      req.user.id
    );
    res.json(result);
  } catch (error) {
    next(error);
  }
};
