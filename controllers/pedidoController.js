const { Pedido, Usuario, sequelize } = require('../models');

module.exports = {
  async create(req, res) {
    const t = await sequelize.transaction();

    try {
      const { usuarioId, producto, cantidad, fecha_pedido } = req.body;

       const usuario = await Usuario.findByPk(usuarioId, { transaction: t });
      
      if (!usuario) {
        throw new Error('Usuario no encontrado. No se puede crear el pedido.');
      }

      const pedido = await Pedido.create(
        { usuarioId, producto, cantidad, fecha_pedido: fecha_pedido || new Date() },
        { transaction: t }
      );

      await t.commit();
      res.status(201).json(pedido);

    } catch (error) {
      await t.rollback();
      res.status(400).json({ error: error.message });
    }
  },

  async listPorUsuario(req, res) {
    try {
      const { id } = req.params;
      const pedidos = await Pedido.findAll({
        where: { usuarioId: id },
        include: [{ model: Usuario, as: 'usuario', attributes: ['nombre', 'email'] }]
      });
      res.status(200).json(pedidos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};