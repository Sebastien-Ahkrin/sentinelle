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
