import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const usageReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;
    const report = await prisma.borrow.findMany({
      where: {
        borrowDate: { gte: new Date(startDate), lte: new Date(endDate) },
      },
      include: { user: true, inventory: true },
    });
    res.json(report);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const borrowAnalysis = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;

   
    const mostBorrowed = await prisma.borrow.groupBy({
      by: ["inventoryId"],
      _count: { inventoryId: true },
      where: {
        borrowDate: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      },
      orderBy: { _count: { inventoryId: "desc" } },
      take: 5,
    });

    const frequentlyBorrowedItems = await Promise.all(
      mostBorrowed.map(async (item) => {
        const inventory = await prisma.inventory.findUnique({
          where: { id: item.inventoryId },
          select: { id: true, name: true, category: true },
        });
        return {
          item_id: inventory.id,
          name: inventory.name,
          category: inventory.category || "Umum",
          total_borrowed: item._count.inventoryId,
        };
      })
    );


    const lateReturns = await prisma.borrow.findMany({
      where: {
        returnDate: { gt: prisma.borrow.fields.dueDate },
        borrowDate: {
          gte: new Date(startDate),
          lte: new Date(endDate),
        },
      },
      include: { inventory: true },
    });

    const lateGrouped = {};
    lateReturns.forEach((item) => {
      const name = item.inventory.name;
      if (!lateGrouped[name]) {
        lateGrouped[name] = {
          item_id: item.inventory.id,
          name: name,
          category: item.inventory.category || "Umum",
          total_borrowed: 0,
          total_late_returns: 0,
        };
      }
      lateGrouped[name].total_borrowed += 1;
      lateGrouped[name].total_late_returns += 1;
    });

    const inefficientItems = Object.values(lateGrouped);

    
    res.status(200).json({
      status: "success",
      data: {
        analysis_period: {
          start_date: startDate,
          end_date: endDate,
        },
        frequently_borrowed_items: frequentlyBorrowedItems,
        inefficient_items: inefficientItems,
      },
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: err.message,
    });
  }
};
