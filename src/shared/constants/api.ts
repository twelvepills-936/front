export enum ApiRoutes {
  GetProjects = '/projects',
  CheckUserRegistration = '/general/checkUserRegistration',
  GetUserInfo = '/general/user',
  Channels = '/channels',
  Wallet = '/wallet/',
  Proposals = '/proposals',
  ProposalAttachments = '/proposals/:id/attachments',
  ProposalPublish = '/proposals/:id/publish',
  ProposalCancelStep = '/proposals/:id/cancel-step',
  SaveProject = '/projects/:id/save',
  UnSaveProject = '/projects/:id/unsave',
}
