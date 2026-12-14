import { z } from "zod"

import { trainingInput } from "./validation/input.ts"

interface TrainingReview {
  mentalGoalRespected: number
  feeling: number
  notes: string
}

interface TrainingArrows {
  planned: number
  shot: number
}

export interface Training {
  title: string
  goal: string
  date: Date
  arrows: TrainingArrows
  focus: string[]
  review?: TrainingReview
}

export type TrainingInput = z.input<typeof trainingInput>
