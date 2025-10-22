import { DescribeInstancesCommand, EC2Client } from "@aws-sdk/client-ec2";

export async function describeRegion(region) {
  const client = new EC2Client({ region });
  const cmd = new DescribeInstancesCommand({});
  const out = await client.send(cmd);
  return out;
}
