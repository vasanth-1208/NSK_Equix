import { getMongoDb } from "../../lib/mongodb";
import {
  exponentsAndRadicalsDetail,
  linearRelationshipsDetail,
  coordinateGeometryDetail,
  fractionsDetail,
  linearEquationsDetail,
  negativeNumbersDetail,
  solvingEquationsDetail,
  visualAlgebraDetail,
  type CourseDetail,
} from "./course-detail-data";

const COLLECTION_NAME = "course_details";
const courseDetailSeeds: Record<string, CourseDetail> = {
  [fractionsDetail.slug]: fractionsDetail,
  [linearEquationsDetail.slug]: linearEquationsDetail,
  [coordinateGeometryDetail.slug]: coordinateGeometryDetail,
  [negativeNumbersDetail.slug]: negativeNumbersDetail,
  [linearRelationshipsDetail.slug]: linearRelationshipsDetail,
  [solvingEquationsDetail.slug]: solvingEquationsDetail,
  [exponentsAndRadicalsDetail.slug]: exponentsAndRadicalsDetail,
  [visualAlgebraDetail.slug]: visualAlgebraDetail,
};

export async function getCourseDetailBySlug(slug: string): Promise<CourseDetail | null> {
  const db = await getMongoDb();
  const collection = db.collection<CourseDetail>(COLLECTION_NAME);

  const seed = courseDetailSeeds[slug];
  if (seed) {
    await collection.updateOne({ slug }, { $set: seed }, { upsert: true });
  }

  const detail = await collection.findOne({ slug });
  if (!detail) {
    return null;
  }

  const { _id, ...detailData } = detail as CourseDetail & { _id?: unknown };
  return detailData;
}
