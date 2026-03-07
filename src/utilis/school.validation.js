
export const validateAddSchool = ({ name, address, latitude, longitude }) => {
  if (!name || !address || latitude === undefined || longitude === undefined) {
    return { valid: false, message: "All fields are required: name, address, latitude, longitude" }
  }

  if (typeof name !== "string" || name.trim().length < 3) {
    return { valid: false, message: "Name must be a string with at least 3 characters" }
  }

  if (typeof address !== "string" || address.trim().length < 10) {
    return { valid: false, message: "Address must be a string with at least 10 characters" }
  }

  const lat = parseFloat(latitude)
  const lon = parseFloat(longitude)

  if (isNaN(lat) || lat < -90 || lat > 90) {
    return { valid: false, message: "Latitude must be a number between -90 and 90" }
  }

  if (isNaN(lon) || lon < -180 || lon > 180) {
    return { valid: false, message: "Longitude must be a number between -180 and 180" }
  }

  return { valid: true, message: null }
}

export const validateListSchools = ({ latitude, longitude }) => {
  const lat = parseFloat(latitude)
  const lon = parseFloat(longitude)

  if (isNaN(lat) || isNaN(lon)) {
    return { valid: false, message: "latitude and longitude query parameters are required" }
  }

  if (lat < -90 || lat > 90) {
    return { valid: false, message: "Latitude must be between -90 and 90" }
  }

  if (lon < -180 || lon > 180) {
    return { valid: false, message: "Longitude must be between -180 and 180" }
  }

  return { valid: true, message: null }
}