import { describeRegion } from "../services/ec2Fetcher.js";
import { normalize, upsertInstance } from "../services/sync.js";

const regions = ["us-east-1", "us-west-2" , "ap-south-1","eu-north-1",];

export async function syncAllRegions() {
  console.log("🔄 Syncing EC2 instances...");
  for (const region of regions) {
    try {
      const res = await describeRegion(region);
      const reservations = res.Reservations || [];
      for (const reservation of reservations) {
        for (const inst of reservation.Instances || []) {
          const doc = normalize(inst, region);
          await upsertInstance(doc);
        }
      }
      console.log(`✅ Synced region ${region}`);
    } catch (err) {
      console.error(`❌ Error syncing region ${region}:`, err);
    }
  }
}

