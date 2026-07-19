/**
 * Rep Counter - Counts exercise repetitions using pose detection
 */

export interface Keypoint {
  y: number;
  x: number;
  score: number;
}

export interface Pose {
  keypoints: Keypoint[];
  score: number;
}

export class RepCounter {
  private exerciseType: string;
  private repCount: number = 0;
  private isMoving: boolean = false;
  private previousState: string = 'down';
  private minConfidence: number = 0.5;

  constructor(exerciseType: string = 'pushups') {
    this.exerciseType = exerciseType;
  }

  /**
   * Count reps based on pose data
   */
  public countRep(pose: Pose): number {
    if (!pose || !pose.keypoints) {
      return this.repCount;
    }

    switch (this.exerciseType.toLowerCase()) {
      case 'pushups':
        this.countPushups(pose);
        break;
      case 'pullups':
        this.countPullups(pose);
        break;
      case 'squats':
        this.countSquats(pose);
        break;
      case 'situps':
        this.countSitups(pose);
        break;
      default:
        break;
    }

    return this.repCount;
  }

  /**
   * Count pushups based on elbow angle
   */
  private countPushups(pose: Pose): void {
    const leftElbow = pose.keypoints[7];
    const rightElbow = pose.keypoints[8];
    const leftShoulder = pose.keypoints[5];
    const rightShoulder = pose.keypoints[6];

    if (
      leftElbow.score > this.minConfidence &&
      leftShoulder.score > this.minConfidence
    ) {
      const angle = this.calculateElbowAngle(
        leftShoulder,
        leftElbow,
        pose.keypoints[9]
      );

      const state = angle < 90 ? 'up' : 'down';
      if (this.previousState === 'down' && state === 'up') {
        this.repCount++;
      }
      this.previousState = state;
    }
  }

  /**
   * Count pullups based on elbow angle
   */
  private countPullups(pose: Pose): void {
    const leftElbow = pose.keypoints[7];
    const leftShoulder = pose.keypoints[5];

    if (
      leftElbow.score > this.minConfidence &&
      leftShoulder.score > this.minConfidence
    ) {
      const angle = this.calculateElbowAngle(
        leftShoulder,
        leftElbow,
        pose.keypoints[9]
      );

      const state = angle < 90 ? 'up' : 'down';
      if (this.previousState === 'down' && state === 'up') {
        this.repCount++;
      }
      this.previousState = state;
    }
  }

  /**
   * Count squats based on knee angle
   */
  private countSquats(pose: Pose): void {
    const leftKnee = pose.keypoints[13];
    const leftHip = pose.keypoints[11];
    const leftAnkle = pose.keypoints[15];

    if (
      leftKnee.score > this.minConfidence &&
      leftHip.score > this.minConfidence &&
      leftAnkle.score > this.minConfidence
    ) {
      const angle = this.calculateAngle(leftHip, leftKnee, leftAnkle);
      const state = angle < 90 ? 'up' : 'down';
      if (this.previousState === 'down' && state === 'up') {
        this.repCount++;
      }
      this.previousState = state;
    }
  }

  /**
   * Count sit-ups based on torso angle
   */
  private countSitups(pose: Pose): void {
    const nose = pose.keypoints[0];
    const leftHip = pose.keypoints[11];
    const rightHip = pose.keypoints[12];

    if (
      nose.score > this.minConfidence &&
      leftHip.score > this.minConfidence
    ) {
      const hipMidpoint = {
        x: (leftHip.x + rightHip.x) / 2,
        y: (leftHip.y + rightHip.y) / 2,
        score: Math.min(leftHip.score, rightHip.score),
      };

      const verticalDistance = Math.abs(nose.y - hipMidpoint.y);
      const state = verticalDistance > 50 ? 'up' : 'down';
      if (this.previousState === 'down' && state === 'up') {
        this.repCount++;
      }
      this.previousState = state;
    }
  }

  /**
   * Calculate angle between three points
   */
  private calculateAngle(a: Keypoint, b: Keypoint, c: Keypoint): number {
    const AB = Math.sqrt(
      Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2)
    );
    const BC = Math.sqrt(
      Math.pow(c.x - b.x, 2) + Math.pow(c.y - b.y, 2)
    );
    const AC = Math.sqrt(
      Math.pow(c.x - a.x, 2) + Math.pow(c.y - a.y, 2)
    );

    const cosAngle = (Math.pow(AB, 2) + Math.pow(BC, 2) - Math.pow(AC, 2)) / (2 * AB * BC);
    const angle = Math.acos(Math.max(-1, Math.min(1, cosAngle)));
    return (angle * 180) / Math.PI;
  }

  /**
   * Calculate elbow angle (simplified)
   */
  private calculateElbowAngle(
    shoulder: Keypoint,
    elbow: Keypoint,
    wrist: Keypoint
  ): number {
    return this.calculateAngle(shoulder, elbow, wrist);
  }

  /**
   * Reset counter
   */
  public reset(): void {
    this.repCount = 0;
    this.previousState = 'down';
  }

  /**
   * Get current rep count
   */
  public getCount(): number {
    return this.repCount;
  }
}
