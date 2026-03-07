import { pool } from "../db/index.js";
import { validateAddSchool, validateListSchools } from "../utilis/school.validation.js";

export const addSchool = async (req, res) => {
    try {
        const { valid, message } = validateAddSchool(req.body)
        if (!valid) return res.status(400).json({ message: message })
            
        const { name, address, latitude, longitude } = req.body

        const lat = parseFloat(latitude)
        const lon = parseFloat(longitude)

        const [existing] = await pool.execute(
            "select id from schools WHERE name = ? AND address = ?",
            [name.trim(), address.trim()]
        )

        if (existing.length > 0) {
            return res.status(409).json({
                message: "A school with the same name and address already exists",
            })
        }

        const [result] = await pool.execute(
            "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
            [name.trim(), address.trim(), lat, lon]
        )

        return res.status(201).json({
            message: "School Added Successfully",
            data: {
                id: result.insertId,
                name: name.trim(),
                address: address.trim(),
                latitude: lat,
                longitude: lon
            }
        })

    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message })
    }
}

// calculate the distance between two points at sphere 
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371
    const dLat = ((lat2 - lat1) * Math.PI) / 180
    const dLon = ((lon2 - lon1) * Math.PI) / 180
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return parseFloat((R * c).toFixed(2))
}

export const schoolList = async (req, res) => {
    try {

        const { valid, message } = validateListSchools(req.query)
        if (!valid) return res.status(400).json({ message: message })

        const userLatitude = parseFloat(req.query.latitude)
        const userLongitude = parseFloat(req.query.longitude)

        const [schools] = await pool.execute(
            "SELECT id, name, address, latitude, longitude, created_at FROM schools"
        )

        const sortedSchoolList = schools
            .map((school) => ({
                ...school,
                distance: calculateDistance(userLatitude,
                    userLongitude,
                    school.latitude,
                    school.longitude
                )
            }))
            .sort((a, b) => a.distance - b.distance)

        return res.status(200).json({
            message: "Schools Fetch SuccessFully",
            data: sortedSchoolList
        })



    } catch (error) {
        return res.status(500).json({ message: "Internal server error", error: error.message })
    }
}