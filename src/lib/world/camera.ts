export type CameraState = "EXPLORE" | "FOCUS" | "PREVIEW" | "ENTER";

export interface CameraPosition {
  x: number;
  y: number;
  z: number;
  targetX: number;
  targetY: number;
  targetZ: number;
}

export const DEFAULT_CAMERA: CameraPosition = {
  x: 0,
  y: 0,
  z: 20,
  targetX: 0,
  targetY: 0,
  targetZ: 0,
};

export function getCameraForState(
  state: CameraState,
  targetPosition?: [number, number, number]
): CameraPosition {
  switch (state) {
    case "EXPLORE":
      return DEFAULT_CAMERA;
    case "FOCUS":
      if (!targetPosition) return DEFAULT_CAMERA;
      return {
        x: targetPosition[0] + 5,
        y: targetPosition[1] + 2,
        z: targetPosition[2] + 10,
        targetX: targetPosition[0],
        targetY: targetPosition[1],
        targetZ: targetPosition[2],
      };
    case "PREVIEW":
      if (!targetPosition) return DEFAULT_CAMERA;
      return {
        x: targetPosition[0] + 3,
        y: targetPosition[1] + 1,
        z: targetPosition[2] + 6,
        targetX: targetPosition[0],
        targetY: targetPosition[1],
        targetZ: targetPosition[2],
      };
    case "ENTER":
      if (!targetPosition) return DEFAULT_CAMERA;
      return {
        x: targetPosition[0],
        y: targetPosition[1],
        z: targetPosition[2] + 2,
        targetX: targetPosition[0],
        targetY: targetPosition[1],
        targetZ: targetPosition[2],
      };
    default:
      return DEFAULT_CAMERA;
  }
}
