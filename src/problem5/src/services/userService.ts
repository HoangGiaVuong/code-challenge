import { User } from '../models/user.model';
import { Op } from 'sequelize';


const create = async (username: string, email: string, password: string) => {
  return await User.create({username, email, password});
};

const getAll = async (filters: any) => {
  const whereClause: any = {};
  if (filters.username) {
    whereClause.username = filters.username;
  }

  return await User.findAll({ where: whereClause });
};

const getById = async (id: number) => {
  return await User.findByPk(id);
};

const update = async (id: number, data: Partial<{ username: string; email: string; password: string }>) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error('Not found');
  return await user.update(data);
};

const remove = async (id: number) => {
  const user = await User.findByPk(id);
  if (!user) throw new Error('Not found');
  return await user.destroy();
};

async function getByFirstCharacter(char: string) {
  return await User.findAll({
    where: {
      username: {
        [Op.iLike]: `${char}%`, // case-insensitive starts with
      },
    },
    order: [['username', 'ASC']],
  });
}

export default {
  create,
  getAll,
  getById,
  update,
  remove,
  getByFirstCharacter
 };
