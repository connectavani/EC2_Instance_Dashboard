import { CatchAsyncError } from '../middleware/catchAsyncError.js';
import ec2InstanceModel from '../models/ec2Instance.model.js';

export const getInstances = CatchAsyncError(async(req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page || "1"));
    const size = Math.max(1, Math.min(200, parseInt(req.query.size || "5")));
    const skip = (page - 1) * size;

    const filter = {};
    if (req.query.state) filter["State.Name"] = req.query.state;
    if (req.query.region) filter.Region = req.query.region;
    if (req.query.search) {
      const q = req.query.search;
      filter.$or = [
        { InstanceId: { $regex: q, $options: "i" } },
        { InstanceType: { $regex: q, $options: "i" } },
        { PublicIpAddress: { $regex: q, $options: "i" } },
        { PrivateIpAddress: { $regex: q, $options: "i" } },
      ];
    }

    const total = await ec2InstanceModel.countDocuments(filter);

    const docs = await ec2InstanceModel.find(filter)
      .sort({ LaunchTime: -1 })
      .skip(skip)
      .limit(size)
      .lean()
      .exec();

    res.json({ page, size, total, items: docs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
