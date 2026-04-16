const prisma = require('../../config/prisma');
const ApiError = require('../../utils/apiError');
const { createNeedSchema } = require('./need.validation');

exports.createNeed = async (userId, payload) => {
  const parsed = createNeedSchema.safeParse(payload);

  if (!parsed.success) {
    throw new ApiError(400, parsed.error.issues[0].message);
  }

  return prisma.need.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      createdById: userId
    },
    include: {
      createdBy: {
        select: { id: true, name: true, email: true, role: true }
      },
      approvedBy: {
        select: { id: true, name: true, email: true, role: true }
      }
    }
  });
};

exports.approveNeed = async (needId, currentUser) => {
  const need = await prisma.need.findUnique({
    where: { id: needId }
  });

  if (!need) {
    throw new ApiError(404, 'İhtiyaç bulunamadı.');
  }

  if (need.status !== 'PENDING') {
    throw new ApiError(400, 'Sadece bekleyen kayıtlar onaylanabilir.');
  }

  if (need.createdById === currentUser.id) {
    throw new ApiError(403, 'Kendi oluşturduğun kaydı onaylayamazsın.');
  }

  return prisma.need.update({
    where: { id: needId },
    data: {
      status: 'APPROVED',
      approvedById: currentUser.id,
      approvedAt: new Date()
    },
    include: {
      createdBy: {
        select: { id: true, name: true, email: true, role: true }
      },
      approvedBy: {
        select: { id: true, name: true, email: true, role: true }
      }
    }
  });
};

exports.rejectNeed = async (needId) => {
  const need = await prisma.need.findUnique({
    where: { id: needId }
  });

  if (!need) {
    throw new ApiError(404, 'İhtiyaç bulunamadı.');
  }

  if (need.status !== 'PENDING') {
    throw new ApiError(400, 'Sadece bekleyen kayıtlar reddedilebilir.');
  }

  return prisma.need.update({
    where: { id: needId },
    data: {
      status: 'REJECTED'
    }
  });
};

exports.listNeeds = async (query) => {
  const page = Number(query.page || 1);
  const limit = Number(query.limit || 10);
  const skip = (page - 1) * limit;

  const where = {};

  if (query.status) {
    where.status = query.status;
  }

  if (query.createdById) {
    where.createdById = Number(query.createdById);
  }

  const [data, total] = await Promise.all([
    prisma.need.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: {
        createdBy: {
          select: { id: true, name: true, email: true }
        },
        approvedBy: {
          select: { id: true, name: true, email: true }
        }
      }
    }),
    prisma.need.count({ where })
  ]);

  return {
    data,
    meta: {
      page,
      limit,
      total
    }
  };
};

exports.getNeedById = async (id) => {
  const need = await prisma.need.findUnique({
    where: { id },
    include: {
      createdBy: {
        select: { id: true, name: true, email: true }
      },
      approvedBy: {
        select: { id: true, name: true, email: true }
      }
    }
  });

  if (!need) {
    throw new ApiError(404, 'İhtiyaç bulunamadı.');
  }

  return need;
};
