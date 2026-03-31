import { PrismaClient } from '../src/generated/prisma/index.js';
import { PrismaPg } from '@prisma/adapter-pg'; // Example for PostgreSQL
import pg from 'pg';
import "dotenv/config"

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

/**
  * @param {School} school 
  * **/
export async function addSchoolRepo(school) {

  try {

    const createSchool = prisma.school.create({
      data: {
        name: school.name,
        address: school.address,
        latitude: school.lat,
        longitude: school.long
      }
    })

    return createSchool

  } catch (err) {
    throw new Error(err.message)
  }

}

export async function listSchoolsRepo() {
  try {

    return await prisma.school.findMany({})

  } catch (err) {
    throw new Error(err.message)
  }
}
