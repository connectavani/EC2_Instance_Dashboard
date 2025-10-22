import mongoose from "mongoose";

const ec2InstanceSchema = new mongoose.Schema({
  instanceId: { type: String, index: true, unique: true },
  accountId: String,
  region: String,
  az: String,
  instanceType: String,
  state: String,
  launchTime: Date,
  privateIp: String,
  publicIp: String,
  tags: mongoose.Schema.Types.Mixed,
  platform: String,
  raw: mongoose.Schema.Types.Mixed,
  lastSeen: Date
}, { timestamps: true });

const ec2InstanceModel = mongoose.model('ec2Instance', ec2InstanceSchema);

export default ec2InstanceModel;