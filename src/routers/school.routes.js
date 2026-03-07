import { addSchool , schoolList } from "../controllers/school.controller.js";
import { Router } from "express";

const router = Router();

router.post('/addschool' , addSchool)
router.get('/listschools' , schoolList)

export default router