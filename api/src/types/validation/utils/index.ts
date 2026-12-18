import { z } from "zod"
import { type SomeType } from "zod/v4/core"

const requiredMessage = "This field is required"

export function requiredString(message = requiredMessage) {
  return z.string().trim().min(1, { error: message })
}

export function requiredDate(message = requiredMessage) {
  return z.date({ error: message })
}

export function requiredObject(obj: object) {
  return z.object(obj, { error: requiredMessage })
}

export function requiredInt(min = 0, max = 1000) {
  return z.int({ error: requiredMessage }).min(min).max(max)
}

export function requiredArray<T extends SomeType>(elements: T) {
  return z.array(elements, { error: requiredMessage })
}
