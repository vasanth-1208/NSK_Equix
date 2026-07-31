import { getMongoDb } from "../../lib/mongodb";
import { courseCatalogSeed, type CourseCatalogDocument } from "./catalog-data";

const COLLECTION_NAME = "course_catalog";

export async function getCourseCatalog(): Promise<CourseCatalogDocument> {
  const db = await getMongoDb();
  const collection = db.collection<CourseCatalogDocument>(COLLECTION_NAME);

  await collection.updateOne(
    { slug: courseCatalogSeed.slug },
    { $set: courseCatalogSeed },
    { upsert: true }
  );

  const catalog = await collection.findOne({ slug: courseCatalogSeed.slug });
  if (!catalog) {
    return courseCatalogSeed;
  }

  const { _id, ...catalogData } = catalog as CourseCatalogDocument & { _id?: unknown };
  return catalogData;
}
