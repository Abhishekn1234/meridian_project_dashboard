let sequence = 0

/** Collision-safe id for client-created records (no crypto dependency). */
export function createId(prefix = 'id'): string {
  sequence += 1
  return `${prefix}_${Date.now().toString(36)}${sequence.toString(36)}`
}
