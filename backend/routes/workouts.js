import Router from "express"
import {createWorkout, delWorkout, getAllWorkouts, getWorkout, updateWorkout} from "../controllers/workoutControllers.js"

const router=Router()


//get all workouts
router.get("/",getAllWorkouts)

//get single workouts
router.get("/:id",getWorkout)
//create a new workout
router.post("/",createWorkout)
    
//Delete a single workouts
router.delete("/:id",delWorkout)


router.patch("/:id",updateWorkout)

export default router;