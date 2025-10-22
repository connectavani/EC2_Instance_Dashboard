import schoolModel from '../models/school.model.js';
import userModel from '../models/user.model.js';
import ErrorHandler from '../utils/ErrorHandler.js';

class UserService {
  async create(data) {
    try {
      const user = new userModel(data);
      return await user.save();
    } catch (error) {
      throw new ErrorHandler(error.message, 400);
    }
  }

  async findUser(email) {
    try {
      return await userModel.findOne({ email });
    } catch (error) {
      throw new ErrorHandler(error.message, 400);
    }
  }

  async getAll() {
    try {
      const users = await userModel
        .find({ isDeleted: false, roleName: { $ne: 'Admin' } })
        .select('-password -resetPasswordToken -resetPasswordExpire')
        .lean();

      const userIds = users.map((u) => u._id);
      const schools = await schoolModel
        .find({ userId: { $in: userIds } })
        .select(
          'schoolName address city state principalContactNumber principalName userId',
        )

        .lean();

      const result = users.map((user) => {
        const school = schools.find(
          (s) => s.userId?.toString() === user._id.toString(),
        );
        return {
          ...user,
          schoolName: school ? school.schoolName : null,
          schoolAddress: school ? school.address : null,
          schoolCity: school ? school.city : null,
          schoolState: school ? school.state : null,
          schoolPrincipalContactNumber: school
            ? school.principalContactNumber
            : null,
          schoolPrincipalName: school ? school.principalName : null,
        };
      });

      return result;
    } catch (error) {
      throw new ErrorHandler(error.message, 400);
    }
  }

  async getUserById(userId) {
    try {
      const user = await userModel
        .findOne({ _id: userId, isDeleted: false, roleName: { $ne: 'Admin' } })
        .select('-password -resetPasswordToken -resetPasswordExpire')
        .lean();

      if (!user) {
        throw new ErrorHandler('User not found', 404);
      }

      const school = await schoolModel
        .findOne({ userId: userId })
        .select('schoolName address city state principalContactNumber userId')
        .lean();

      const result = {
        ...user,
        schoolName: school ? school.schoolName : null,
        schoolAddress: school ? school.address : null,
        schoolCity: school ? school.city : null,
        schoolState: school ? school.state : null,
        schoolPrincipalContactNumber: school
          ? school.principalContactNumber
          : null,
        schoolPrincipalName: school ? school.principalName : null,
      };

      return result;
    } catch (error) {
      throw new ErrorHandler(error.message, 400);
    }
  }
}

export default new UserService();
