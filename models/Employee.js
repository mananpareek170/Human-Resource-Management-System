const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    employeeCode: { type: String, required: true, unique: true, trim: true },
    department: { type: String, required: true, trim: true },
    designation: { type: String, required: true, trim: true },
    dateOfJoining: { type: Date, required: true },
    dateOfExit: { type: Date },
    employmentStatus: {
      type: String,
      enum: ['active', 'on_leave', 'terminated', 'resigned'],
      default: 'active',
    },
    contact: {
      phone: { type: String, trim: true },
      address: { type: String, trim: true },
      emergencyContact: { type: String, trim: true },
    },
    statutory: {
      panNumber: { type: String, trim: true, uppercase: true },
      aadhaarNumber: { type: String, trim: true, select: false },
      uanNumber: { type: String, trim: true }, // PF Universal Account Number
      esiNumber: { type: String, trim: true },
    },
    bankDetails: {
      accountHolderName: { type: String, trim: true },
      accountNumber: { type: String, trim: true, select: false },
      ifscCode: { type: String, trim: true, uppercase: true },
      bankName: { type: String, trim: true },
    },
    reportingManager: { type: mongoose.Schema.Types.ObjectId, ref: 'Employee' },
  },
  { timestamps: true }
);

employeeSchema.index({ department: 1 });
employeeSchema.index({ employmentStatus: 1 });

module.exports = mongoose.model('Employee', employeeSchema);
