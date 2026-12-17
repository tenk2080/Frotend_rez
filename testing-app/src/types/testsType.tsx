type StatusType = 'retry' | 'completed' | 'to-begin' ;
type DirectionType = 'Backend' | 'Frontend';
export interface TestType {
  id: number;
  title: string;
  description: string;
  dayDeadline: string; 
  timeDeadline:number;       
  status:StatusType;
  score: number;
  maxScore: number;
  direction:DirectionType;
  course: number;                 
  typeTest: string;                 
  project: string;
 
}