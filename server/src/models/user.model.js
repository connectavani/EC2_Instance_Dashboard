import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const emailRegexPattern = /^[^\s@]+@[^\@]+\.[^\s@]+$/;

const DEFAULT_ROLE_ID = new mongoose.Types.ObjectId('64f53a3bfec13c001d9bfa02');

const userSchema = new mongoose.Schema(
  {
    contactNo: {
      type: String,
    },
    email: {
      type: String,
      required: [true, 'Please enter your email'],
      validate: {
        validator: function (value) {
          return emailRegexPattern.test(value);
        },
        message: 'Please enter a valid email',
      },
      unique: true,
    },
    password: {
      type: String,
      minlength: [6, 'Password must be at least 6 characters'],
      // select: false,
    },
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Role',
      default: DEFAULT_ROLE_ID,
    },
    roleName: {
      type: String,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isAuthenticated: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    resetPasswordToken: {
      type: String,
    },
    resetPasswordExpire: {
      type: Date,
    },
    school: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'School',
    },
  },
  { timestamps: true },
);

// Hash Password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    next();
  }
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// sign access token
userSchema.methods.SignAccessToken = function () {
  return jwt.sign({ id: this.id }, process.env.ACCESS_TOKEN || '', {
    expiresIn: '5m',
  });
};

// sign refreshToken
userSchema.methods.SignRefreshToken = function () {
  return jwt.sign({ id: this.id }, process.env.REFRESH_TOKEN || '', {
    expiresIn: '3d',
  });
};

// compare password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const userModel = mongoose.model('User', userSchema);

export default userModel;
