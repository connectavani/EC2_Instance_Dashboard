import ec2InstanceModel from "../models/ec2Instance.model.js";

export function normalize(instance, region) {
  const tags = (instance.Tags || []).reduce((acc, t) => {
    acc[t.Key] = t.Value;
    return acc;
  }, {});
  
  return {
    instanceId: instance.InstanceId,
    region,
    az: instance.Placement?.AvailabilityZone,
    instanceType: instance.InstanceType,
    state: instance.State?.Name,
    launchTime: instance.LaunchTime,
    privateIp: instance.PrivateIpAddress,
    publicIp: instance.PublicIpAddress,
    tags,
    platform: instance.Platform || "Linux/UNIX",
    raw: instance,
    lastSeen: new Date()
  };
}

export async function upsertInstance(doc) {
  await ec2InstanceModel.findOneAndUpdate(
    { instanceId: doc.instanceId },
    { $set: doc },
    { upsert: true, new: true }
  );
}
