export interface ITaskStep {
  step_number: number
  title: string
  description: string
  type: 'form' | 'file_upload' | 'link' | 'report'
  required: boolean
  fields?: {
    name: string
    type: string
    label: string
    required: boolean
    options?: string[]
  }[]
}

export interface ITask {
  _id: string
  brand: string
  title: string
  description: string
  briefing?: string
  subscribers: number
  reward: number
  deadline: string
  rules: { text: string }[]
  steps: ITaskStep[]
  status: string
  createdAt: string
  updatedAt: string
}

export interface IStepData {
  step_number: number
  status: 'pending' | 'in_review' | 'completed' | 'rejected'
  data: any
  submitted_at?: string
  reviewed_at?: string
  rejection_reason?: string
}

export interface ITaskSubmission {
  _id: string
  task: string
  profile: string
  status: 'in_progress' | 'pending_review' | 'completed' | 'rejected'
  steps_data: IStepData[]
  started_at: string
  completed_at?: string
  createdAt: string
  updatedAt: string
}
