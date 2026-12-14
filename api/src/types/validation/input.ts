import {
  requiredDate,
  requiredObject,
  requiredString,
  requiredInt,
  requiredArray,
} from "./utils/index.ts"

export const trainingInput = requiredObject({
  title: requiredString(),
  goal: requiredString(),
  date: requiredDate(),
  arrows: requiredObject({
    planned: requiredInt(1),
  }),
  focus: requiredArray(requiredString()),
})
