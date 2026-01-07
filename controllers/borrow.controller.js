import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const borrowItem = async (req, res) => {
  try {
    const { inventoryId, quantity, dueDate } = req.body;

 
    const inventory = await prisma.inventory.findUnique({
      where: { id: Number(inventoryId) },
    });

    if (!inventory)
      return res.status(404).json({ message: "Barang tidak ditemukan" });


    if (inventory.available < quantity)
      return res.status(400).json({ message: "Stok tidak cukup" });


    const borrow = await prisma.borrow.create({
      data: {
        userId: req.user.id, // dari token JWT
        inventoryId: Number(inventoryId),
        quantity,
        dueDate: new Date(dueDate),
      },
      include: {
        inventory: true,
      },
    });

  
    await prisma.inventory.update({
      where: { id: inventory.id },
      data: { available: inventory.available - quantity },
    });

    res.status(201).json({
      message: "Peminjaman barang berhasil dicatat",
      borrow,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



export const returnItem = async (req, res) => {
  try {
    const { borrowId } = req.body;

    // Cari data peminjaman + relasi user & barang
    const borrow = await prisma.borrow.findUnique({
      where: { id: Number(borrowId) },
      include: {
        inventory: true,
        user: true,
      },
    });

    if (!borrow) {
      return res.status(404).json({ message: "Data peminjaman tidak ditemukan" });
    }

    // Update status jadi RETURNED
    const updated = await prisma.borrow.update({
      where: { id: borrow.id },
      data: {
        status: "RETURNED",
        returnDate: new Date(),
      },
      include: {
        inventory: true,
        user: true,
      },
    });

    // Tambahkan stok barang kembali
    await prisma.inventory.update({
      where: { id: borrow.inventoryId },
      data: {
        available: borrow.inventory.available + borrow.quantity,
      },
    });

    // Kirim respons berisi detail barang yang dikembalikan
    res.status(200).json({
      message: "Barang berhasil dikembalikan",
      data: {
        borrowId: updated.id,
        itemName: updated.inventory.name,
        quantity: updated.quantity,
        returnedBy: updated.user.username,
        returnDate: updated.returnDate,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};