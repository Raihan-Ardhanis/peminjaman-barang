import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const addInventory = async (req, res) => {
  try {
    const { name, code, description, totalStock, location } = req.body;
    const item = await prisma.inventory.create({
      data: {
        name,
        code,
        description,
        totalStock,
        available: totalStock,
        location,
      },
    });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const updated = await prisma.inventory.update({
      where: { id: Number(id) },
      data,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await prisma.inventory.findUnique({ where: { id: Number(id) } });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
