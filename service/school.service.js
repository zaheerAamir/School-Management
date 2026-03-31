import { addSchoolRepo, listSchoolsRepo } from "../repository/school.repo.js"

/**
  * @param {School} school 
  * **/
export async function addSchoolService(school) {
  try {

    return await addSchoolRepo(school)

  } catch (err) {
    throw new Error(err.message)
  }
}

/**
  * @param {number} latitude 
  * @param {number} longitude 
  * **/
export async function listSchoolsService(latitude, longitude) {
  try {

    const schools = await listSchoolsRepo()

    const schoolsWithDistance = schools.map((school) => {
      const distance = getDistance(
        latitude,
        longitude,
        school.latitude,
        school.longitude
      );

      return {
        ...school,
        distance,
      };
    });

    // Sort by nearest
    schoolsWithDistance.sort((a, b) => a.distance - b.distance);

    return schoolsWithDistance;

  } catch { err } {
    throw new Error(err.message)
  }
}

function getDistance(lat1, lon1, lat2, lon2) {
  const toRad = (val) => (val * Math.PI) / 180;

  const R = 6371; // Earth radius in km

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // distance in km
}
