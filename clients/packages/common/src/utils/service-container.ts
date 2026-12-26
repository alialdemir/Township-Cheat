'use client'

import {
  GenreService,
  MoodService,
  type HttpClientProvider,
  type ITokenProvider,
  ServiceBase,
  UserService,
  OAuthService,
  SearchService,
  RankingService,
  type IContainerService,
  TrackService,
  DuelService,
  MatchmakingService,
  LanguageService,
  AlbumService,
  ArtistService,
  BranchService,
  OrganizationService,
  OrganizationUserService,
  OrganizationSubscriptionService,
  OrganizationInvitationService,
  ClassroomService,
  AssignmentService,
  StatisticsService,
  AdminDuelService,
  StudentService,
  TeacherDashboardService,
  OrganizationDashboardService,
  ClassroomUserService,
  SystemInfoService,
  ContactService,
  LyricsService,
  PaymentService,
} from '@my/core'

export default class ServiceContainer implements IContainerService {
  private serviceBase: HttpClientProvider
  httpClient: HttpClientProvider

  realtimeService
  genreService: GenreService
  moodService: MoodService
  userService: UserService
  oauthService: OAuthService
  duelRealtimeService
  rankingService: RankingService
  searchService: SearchService
  trackService: TrackService
  duelService: DuelService
  matchmakingService: MatchmakingService
  languageService: LanguageService
  albumService: AlbumService
  artistService: ArtistService
  branchService: BranchService
  organizationService: OrganizationService
  organizationUserService: OrganizationUserService
  organizationSubscriptionService: OrganizationSubscriptionService
  organizationInvitationService: OrganizationInvitationService
  classroomService: ClassroomService
  assignmentService: AssignmentService
  statisticsService: StatisticsService
  adminDuelService: AdminDuelService
  studentService: StudentService
  teacherDashboardService: TeacherDashboardService
  organizationDashboardService: OrganizationDashboardService
  classroomUserService: ClassroomUserService
  systemInfoService: SystemInfoService
  contactService: ContactService
  lyricsService: LyricsService
  paymentService: PaymentService

  constructor(
    httpClientProvider: HttpClientProvider,
    private tokenProvider: ITokenProvider
  ) {
    this.httpClient = httpClientProvider
    this.serviceBase = new ServiceBase(httpClientProvider, this.tokenProvider)
    this.genreService = new GenreService(this.serviceBase)
    this.moodService = new MoodService(this.serviceBase)
    this.userService = new UserService(this.serviceBase)
    this.oauthService = new OAuthService(this.serviceBase)
    this.rankingService = new RankingService(this.serviceBase)
    this.searchService = new SearchService(this.serviceBase)
    this.trackService = new TrackService(this.serviceBase)
    this.duelService = new DuelService(this.serviceBase)
    this.matchmakingService = new MatchmakingService(this.serviceBase)
    this.languageService = new LanguageService(this.serviceBase)
    this.albumService = new AlbumService(this.serviceBase)
    this.artistService = new ArtistService(this.serviceBase)
    this.branchService = new BranchService(this.serviceBase)
    this.organizationService = new OrganizationService(this.serviceBase)
    this.organizationUserService = new OrganizationUserService(this.serviceBase)
    this.organizationSubscriptionService = new OrganizationSubscriptionService(this.serviceBase)
    this.organizationInvitationService = new OrganizationInvitationService(this.serviceBase)
    this.classroomService = new ClassroomService(this.serviceBase)
    this.assignmentService = new AssignmentService(this.serviceBase)
    this.statisticsService = new StatisticsService(this.serviceBase)
    this.adminDuelService = new AdminDuelService(this.serviceBase)
    this.studentService = new StudentService(this.serviceBase)
    this.teacherDashboardService = new TeacherDashboardService(this.serviceBase)
    this.organizationDashboardService = new OrganizationDashboardService(
      this.serviceBase,
      this.tokenProvider
    )
    this.classroomUserService = new ClassroomUserService(this.serviceBase)
    this.systemInfoService = new SystemInfoService(this.serviceBase)
    this.contactService = new ContactService(this.serviceBase)
    this.lyricsService = new LyricsService(this.serviceBase)
    this.paymentService = new PaymentService(this.serviceBase)
  }
}

let instance: ServiceContainer | null = null

export function getServiceContainer(
  httpClientProvider: HttpClientProvider,
  tokenProvider: ITokenProvider
): ServiceContainer {
  if (!instance) {
    instance = new ServiceContainer(httpClientProvider, tokenProvider)
  }
  return instance
}
