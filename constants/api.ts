export const API = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    register: "/auth/register",
    verifyEmailOtp: "/auth/verify-email",
    resendVerificationOtp: "/auth/resend-otp",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    session: "/auth/session",
  },
  users: {
    getAll: "/users",
    getOne: (id: string) => `/users/${id}`,
    update: (id: string) => `/users/${id}`,
    changePassword: (id: string) => `/users/${id}/password`,
    delete: (id: string) => `/users/${id}`,
  },
  company: {
    list: "/companies",
    create: "/companies",
    getOne: (id: string) => `/companies/${id}`,
    update: (id: string) => `/companies/${id}`,
    delete: (id: string) => `/companies/${id}`,
    verificationDocuments: (companyId: string) =>
      `/companies/${companyId}/verification-documents`,
    getStats: (companyId: string) => `/companies/${companyId}/stats`,
    getOnePublic: (slug: string) =>
      `/public/companies/${encodeURIComponent(slug)}`,
    listPublic: "/public/companies",
    listPublicJobs: (slug: string) =>
      `/public/companies/${encodeURIComponent(slug)}/jobs`,
  },
  dashboard: {
    recruiter: "/dashboard/recruiter",
  },
  jobs: {
    list: "/jobs",
    create: "/jobs",
    jobById: (id: string) => `/jobs/${id}`,
    jobTitles: "/jobs/titles",
    skills: "/skills",
    skillCategories: "/skills/categories",
    skillById: (id: string) => `/skills/${id}`,
    applicationsForJob: (jobId: string) => `/application/jobs/${jobId}`,
    bulkUploadApplicants: (jobId: string) => `/application/jobs/${jobId}/bulk`,
    applicationById: (applicationId: string) => `/application/${applicationId}`,
    candidateById: (candidateId: string) => `/candidate/${candidateId}`,
    publicJobs: "/public/jobs",
    publicFeaturedJobs: "/public/jobs/featured",
    publicJobBySlug: (slug: string) =>
      `/public/jobs/${encodeURIComponent(slug)}`,
    publicSimilarJobs: (slug: string) =>
      `/public/jobs/${encodeURIComponent(slug)}/similar`,
    publicJobApply: (slug: string) =>
      `/public/jobs/${encodeURIComponent(slug)}/apply`,
    resumeParse: "/resume/parse",
  },
  processing: {
    jobStatus: (jobId: string) => `/processing/jobs/${jobId}/status`,
    retryFailedForJob: (jobId: string) =>
      `/processing/jobs/${jobId}/retry-failed`,
    reprocessJob: (jobId: string) => `/processing/jobs/${jobId}/reprocess`,
  },
  application: {
    shortlistedForJob: (jobId: string) =>
      `/application/jobs/${jobId}/shortlisted`,
    rejectedForJob: (jobId: string) => `/application/jobs/${jobId}/rejected`,
    shortlistOne: (applicationId: string) =>
      `/application/${applicationId}/shortlist`,
    unshortlistOne: (applicationId: string) =>
      `/application/${applicationId}/unshortlist`,
    shortlistTop: (jobId: string) => `/application/jobs/${jobId}/shortlist-top`,
    bulkShortlist: (jobId: string) =>
      `/application/jobs/${jobId}/bulk-shortlist`,
    finalizeShortlist: (jobId: string) =>
      `/application/jobs/${jobId}/finalize-shortlist`,
    hireOne: (applicationId: string) => `/application/${applicationId}/hire`,
    hiredList: "/application/hired",
  },
  interviews: {
    applications: "/interviews/applications",
    results: "/interviews/results",
    applicationReport: (applicationId: string) =>
      `/interviews/applications/${applicationId}/report`,
    sendInvitation: (interviewId: string) =>
      `/interviews/${interviewId}/invitations/send`,
    listExtensionRequests: "/interviews/invitation-extension-requests",
    approveExtensionRequest: (interviewId: string, requestId: string) =>
      `/interviews/${interviewId}/invitation-extension-requests/${requestId}/approve`,
    rejectExtensionRequest: (interviewId: string, requestId: string) =>
      `/interviews/${interviewId}/invitation-extension-requests/${requestId}/reject`,
    publicPreview: (interviewId: string, token: string) =>
      `/public/interviews/${interviewId}/preview?token=${encodeURIComponent(token)}`,
    publicRequestOtp: (interviewId: string) =>
      `/public/interviews/${interviewId}/request-otp`,
    publicVerifyOtp: (interviewId: string) =>
      `/public/interviews/${interviewId}/verify-otp`,
    publicInvitationExtensionRequest: (interviewId: string) =>
      `/public/interviews/${interviewId}/invitation-extension-requests`,
    startInterview: (interviewId: string) => `/interviews/${interviewId}/start`,
    sessionInfo: (interviewId: string) => `/interviews/${interviewId}/session`,
    nextQuestion: (interviewId: string) =>
      `/interviews/${interviewId}/questions/next`,
    recordingUploadUrl: (interviewId: string, questionId: string) =>
      `/interviews/${interviewId}/questions/${questionId}/recording/upload-url`,
    submitAnswer: (interviewId: string, questionId: string) =>
      `/interviews/${interviewId}/questions/${questionId}/answer`,
  },
};
