const prisma = require('../../config/prisma');
const ApiError = require('../../utils/apiError');

function completionFromProducts(products) {
  const total = products.length;
  const done = products.filter((product) => product.isDone).length;
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return { done, total, percent, isCompleted: total > 0 && done === total };
}

function mapList(list) {
  const completion = completionFromProducts(list.products);

  return {
    ...list,
    isCompleted: completion.isCompleted,
    completion
  };
}

async function syncListCompletion(listId) {
  const products = await prisma.product.findMany({
    where: { listId },
    select: { isDone: true }
  });
  const completion = completionFromProducts(products);

  await prisma.list.update({
    where: { id: listId },
    data: { isCompleted: completion.isCompleted }
  });
}

exports.getLists = async () => {
  const lists = await prisma.list.findMany({
    orderBy: { createdAt: 'desc' },
    include: {
      createdBy: {
        select: { id: true, name: true, email: true, role: true }
      },
      products: {
        orderBy: { createdAt: 'asc' },
        include: {
          checkedBy: {
            select: { id: true, name: true, email: true, role: true }
          }
        }
      }
    }
  });

  const data = lists.map(mapList);
  const totalLists = data.length;
  const completedLists = data.filter((list) => list.isCompleted).length;
  const totalProducts = data.reduce((sum, list) => sum + list.completion.total, 0);
  const completedProducts = data.reduce((sum, list) => sum + list.completion.done, 0);

  return {
    data,
    summary: {
      totalLists,
      completedLists,
      pendingLists: totalLists - completedLists,
      totalProducts,
      completedProducts,
      pendingProducts: totalProducts - completedProducts
    }
  };
};

exports.createList = async (createdById, payload) => {
  const name = payload?.name?.trim();
  const description = payload?.description?.trim() || null;

  if (!name) {
    throw new ApiError(400, 'Liste adı zorunludur.');
  }

  const list = await prisma.list.create({
    data: {
      name,
      description,
      createdById
    },
    include: {
      createdBy: {
        select: { id: true, name: true, email: true, role: true }
      },
      products: {
        include: {
          checkedBy: {
            select: { id: true, name: true, email: true, role: true }
          }
        }
      }
    }
  });

  return mapList(list);
};

exports.addProduct = async (listId, payload) => {
  const name = payload?.name?.trim();
  if (!name) {
    throw new ApiError(400, 'Ürün adı zorunludur.');
  }

  const list = await prisma.list.findUnique({ where: { id: listId } });
  if (!list) {
    throw new ApiError(404, 'Liste bulunamadı.');
  }

  const product = await prisma.product.create({
    data: {
      name,
      listId
    },
    include: {
      checkedBy: {
        select: { id: true, name: true, email: true, role: true }
      }
    }
  });

  await syncListCompletion(listId);
  return product;
};

exports.toggleProduct = async (listId, productId, userId) => {
  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      listId
    }
  });

  if (!product) {
    throw new ApiError(404, 'Ürün bulunamadı.');
  }

  const updated = await prisma.product.update({
    where: { id: productId },
    data: {
      isDone: !product.isDone,
      checkedById: !product.isDone ? userId : null
    },
    include: {
      checkedBy: {
        select: { id: true, name: true, email: true, role: true }
      }
    }
  });

  await syncListCompletion(listId);
  return updated;
};
